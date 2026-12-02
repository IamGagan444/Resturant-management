import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { unscopedDb } from "@rms/db";
import type { DemoRequestView, PlatformHotel, PlatformOverview, PlatformSession } from "@rms/contracts";
import { closeQueue } from "../src/jobs/queue";
import { rateLimitKey, signAccess } from "../src/lib/auth";
import { Client, createHotel, createPlatformAdmin, getApp, resetDb, signIn } from "./helpers";

/** Super admin: dashboard, restaurant CRUD, owners' sign-ins. */
describe("platform admin", () => {
  let app: FastifyInstance;
  let admin: Client;
  let owner: Client;
  let hotelId: string;

  beforeAll(async () => {
    await resetDb();
    app = await getApp();
    admin = await createPlatformAdmin(app);
    ({ owner, hotelId } = await createHotel(app, admin, "plat-one"));
  });

  afterAll(async () => {
    await app.close();
    await closeQueue();
  });

  it("lists restaurants with their owner, and the overview counts them", async () => {
    const list = await admin.ok<PlatformHotel[]>("GET", "/v1/platform/hotels");
    const h = list.find((x) => x.id === hotelId)!;
    expect(h.owner?.email).toBe("owner@plat-one.test");
    const o = await admin.ok<PlatformOverview>("GET", "/v1/platform/overview");
    expect(o.hotels.byStatus.ACTIVE).toBeGreaterThanOrEqual(1);
    expect(o.activity.staffSignedIn).toBeGreaterThanOrEqual(1);
  });

  it("phone numbers typed with spaces are accepted and stored as digits", async () => {
    const s = await owner.ok<{ id: string }>("POST", "/v1/admin/staff", { name: "Jeevan", role: "WAITER", pin: "3435", phone: "96926 25911" });
    expect((await unscopedDb.staff.findUniqueOrThrow({ where: { id: s.id } })).phone).toBe("9692625911");
    const bad = await owner.req("POST", "/v1/admin/staff", { name: "X", role: "WAITER", pin: "12", phone: "123" });
    expect(bad.statusCode).toBe(400);
    const details = bad.json().error.details as { fieldErrors: Record<string, string[]> };
    expect(details.fieldErrors.pin?.[0]).toMatch(/PIN/);
    expect(details.fieldErrors.phone?.[0]).toMatch(/mobile/);
  });

  it("shows an owner's sign-in and signing it out stops the owner at once", async () => {
    const sessions = await admin.ok<PlatformSession[]>("GET", `/v1/platform/sessions?hotelId=${hotelId}`);
    expect(sessions).toHaveLength(1);
    expect(sessions[0]!.person.role).toBe("OWNER");
    expect(sessions[0]!.device).toBeNull();

    expect((await owner.req("GET", "/v1/admin/staff")).statusCode).toBe(200);
    await admin.ok("DELETE", `/v1/platform/sessions/${sessions[0]!.id}`);
    // access token cut immediately, and the refresh token is revoked too
    expect((await owner.req("GET", "/v1/admin/staff")).statusCode).toBe(401);
    expect((await owner.req("POST", "/v1/auth/refresh")).statusCode).toBe(401);
    expect(await admin.ok<PlatformSession[]>("GET", `/v1/platform/sessions?hotelId=${hotelId}`)).toHaveLength(0);
  });

  it("resets an owner's password, edits and suspends the restaurant, then deletes it", async () => {
    const ownerId = (await unscopedDb.staff.findFirstOrThrow({ where: { hotelId, role: "OWNER" } })).id;
    await admin.ok("POST", `/v1/platform/staff/${ownerId}/password`, { password: "brand-new-pass" });
    const fresh = new Client(app);
    expect((await fresh.req("POST", "/v1/auth/login", { email: "owner@plat-one.test", password: "ownerpass123" })).statusCode).toBe(401);
    await signIn(fresh, "owner@plat-one.test", "brand-new-pass");

    await admin.ok("PATCH", `/v1/platform/hotels/${hotelId}`, { phone: "98765 43210", gstin: "21ABCDE1234F1Z5" });
    expect((await admin.req("PATCH", `/v1/platform/hotels/${hotelId}`, { gstin: "nope" })).statusCode).toBe(400);
    await admin.ok("PATCH", `/v1/platform/hotels/${hotelId}`, { status: "SUSPENDED" });
    expect((await fresh.req("GET", "/v1/admin/staff")).json().error.code).toBe("HOTEL_SUSPENDED");

    await admin.ok("DELETE", `/v1/platform/hotels/${hotelId}`);
    expect(await unscopedDb.hotel.findUnique({ where: { id: hotelId } })).toBeNull();
    expect((await admin.req("DELETE", `/v1/platform/hotels/${hotelId}`)).statusCode).toBe(404);
  });

  it("rate limits count per signed-in person, and per IP only when anonymous", async () => {
    const req = (cookies: Record<string, string>) => ({ headers: {}, cookies, ip: "203.0.113.7" }) as unknown as Parameters<typeof rateLimitKey>[0];
    const a = await signAccess({ typ: "staff", sub: "staff-a", hid: "h", role: "WAITER", did: null, sid: null });
    const b = await signAccess({ typ: "staff", sub: "staff-b", hid: "h", role: "COOK", did: null, sid: null });
    expect(await rateLimitKey(req({ rms_at: a }))).toBe("user:staff-a");
    expect(await rateLimitKey(req({ rms_at: b }))).toBe("user:staff-b");
    // a forged token doesn't buy a separate budget
    expect(await rateLimitKey(req({ rms_at: `${a.slice(0, -4)}AAAA` }))).toBe("ip:203.0.113.7");
    expect(await rateLimitKey(req({}))).toBe("ip:203.0.113.7");
  });

  it("a demo request from the site reaches the super admin, who tracks it", async () => {
    const site = new Client(app);
    const form = {
      restaurantName: "Spice Route",
      outletType: "Cafe",
      tables: "12",
      outlets: "",
      contactName: "Asha",
      phone: "98765 43210",
      email: "",
      address: "MG Road",
      city: "Bhubaneswar",
      state: "Odisha",
      pincode: "751001",
      latitude: 20.29,
      longitude: 85.82,
      preferredTime: "Weekday evenings",
      message: "We have two floors",
      website: "",
    };
    expect((await site.req("POST", "/v1/demo-requests", { ...form, pincode: "12" })).json().error.details.fieldErrors.pincode).toBeTruthy();
    expect((await site.req("POST", "/v1/demo-requests", form)).statusCode).toBe(201);
    // honeypot filled: looks fine to the bot, nothing stored
    expect((await site.req("POST", "/v1/demo-requests", { ...form, restaurantName: "Bot", website: "http://spam" })).statusCode).toBe(201);

    const list = await admin.ok<DemoRequestView[]>("GET", "/v1/platform/demo-requests");
    expect(list.map((d) => d.restaurantName)).toEqual(["Spice Route"]);
    const d = list[0]!;
    expect(d).toMatchObject({ phone: "9876543210", tables: 12, outlets: null, email: null, status: "NEW", latitude: 20.29 });
    expect(d).not.toHaveProperty("ip");
    expect(await admin.ok("GET", "/v1/platform/demo-requests/count")).toEqual({ new: 1 });

    await admin.ok("PATCH", `/v1/platform/demo-requests/${d.id}`, { status: "CONTACTED", notes: "Call back Monday" });
    expect(await admin.ok<DemoRequestView[]>("GET", "/v1/platform/demo-requests?status=NEW")).toHaveLength(0);
    expect((await admin.ok<DemoRequestView[]>("GET", "/v1/platform/demo-requests?status=CONTACTED"))[0]?.notes).toBe("Call back Monday");
    // the site's visitors and restaurant owners can't read the leads
    expect((await site.req("GET", "/v1/platform/demo-requests")).statusCode).toBe(401);
    expect((await admin.req("DELETE", `/v1/platform/demo-requests/${d.id}`)).statusCode).toBe(204);
    expect((await admin.req("DELETE", `/v1/platform/demo-requests/${d.id}`)).statusCode).toBe(404);
  });

  it("owners can't reach platform routes", async () => {
    const { owner: other } = await createHotel(app, admin, "plat-two");
    expect((await other.req("GET", "/v1/platform/sessions")).statusCode).toBe(403);
    expect((await other.req("GET", "/v1/platform/demo-requests")).statusCode).toBe(403);
  });
});
