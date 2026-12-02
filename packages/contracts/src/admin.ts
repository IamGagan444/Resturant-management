import { z } from "zod";
import { Bps, HHMM, Id, LeadPin, Phone, Pin, Slug, StaffPin, isLeadRole, patchOf } from "./common";
import { BillingCycle, DemoRequestStatus, DeviceKind, HotelStatus, Language, StaffRole, TableStatus } from "./enums";

// ── Auth ────────────────────────────────────────

export const LoginInput = z.object({ email: z.email(), password: z.string().min(1).max(200) });
export type LoginInput = z.infer<typeof LoginInput>;

/**
 * Password accepted. If `mfaRequired`, send the authenticator code to POST /v1/auth/login/mfa with `mfaToken`.
 * If `mfaSetupRequired` (platform admins), the account must set up an authenticator first: POST /v1/auth/mfa/enroll/start and /finish.
 */
export interface LoginResult {
  ok: boolean;
  typ: "platform" | "staff";
  mfaRequired?: boolean;
  mfaSetupRequired?: boolean;
  mfaToken?: string;
}

/** 6-digit authenticator code, or a recovery code (xxxx-xxxx-xxxx). */
export const MfaCode = z.string().trim().min(6, "Enter the 6-digit code").max(20);
export const TotpCode = z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit code");
const PendingToken = z.string().min(10).max(1000);
export const LoginMfaInput = z.object({ mfaToken: PendingToken, code: MfaCode });
export const MfaEnrollStartInput = z.object({ mfaToken: PendingToken });
export const MfaEnrollFinishInput = z.object({ mfaToken: PendingToken, code: TotpCode });
/** Signed in: new authenticator. Replacing an active one also needs a current code (or a recovery code). */
export const MfaSetupInput = z.object({ password: z.string().min(1).max(200), code: MfaCode.optional() });
export const MfaEnableInput = z.object({ code: TotpCode });
export const MfaDisableInput = z.object({ password: z.string().min(1).max(200), code: MfaCode });
export interface MfaStatus {
  enabled: boolean;
  required: boolean; // can't be turned off, only moved to a new phone
  available: boolean; // false for PIN-only staff (no password sign-in to protect)
  recoveryCodesLeft: number;
}
export interface MfaSetup {
  secret: string;
  otpauthUrl: string;
  qrDataUrl: string; // PNG of otpauthUrl to scan
}
export interface MfaEnabled {
  ok: true;
  recoveryCodes: string[];
}

export const PinLoginInput = z.object({ staffId: Id, pin: Pin });
export type PinLoginInput = z.infer<typeof PinLoginInput>;

export const DevicePairInput = z.object({
  name: z.string().trim().min(1).max(40),
  kind: DeviceKind.exclude(["HUB"]), // hubs pair via POST /v1/admin/hub
  stationId: Id.nullish(),
});
export type DevicePairInput = z.infer<typeof DevicePairInput>;

/** One-time code from the owner's phone that pairs another device. */
export const DeviceClaimInput = z.object({ code: z.string().regex(/^\d{6}$/, "Enter the 6-digit code") });

export const Me = z.discriminatedUnion("typ", [
  z.object({ typ: z.literal("platform"), id: Id, name: z.string(), email: z.string(), role: z.string() }),
  z.object({
    typ: z.literal("staff"),
    id: Id,
    name: z.string(),
    role: StaffRole,
    hotel: z.object({ id: Id, name: z.string(), slug: z.string() }),
    deviceId: Id.nullable(),
    stationId: Id.nullable(),
  }),
]);
export type Me = z.infer<typeof Me>;

// ── Hotel settings (manager) ───────────────────

/** Indian GST number, e.g. 21ABCDE1234F1Z5. */
export const Gstin = z.string().regex(/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/, "Enter a valid 15-character GSTIN, e.g. 21ABCDE1234F1Z5");

/**
 * Where the review card sends guests. Only Google's own review / maps / short-link hosts, so the restaurant's
 * redirect (/h/{slug}/review) can never be pointed at an arbitrary site.
 */
export const GOOGLE_REVIEW_HOSTS = ["g.page", "search.google.com", "www.google.com", "google.com", "maps.google.com", "www.google.co.in", "google.co.in", "maps.app.goo.gl", "g.co", "business.google.com"] as const;
export const GoogleReviewUrl = z
  .url({ protocol: /^https$/, message: "Paste the full link starting with https://" })
  .max(500)
  .refine((u) => (GOOGLE_REVIEW_HOSTS as readonly string[]).includes(new URL(u).hostname.toLowerCase()), {
    message: "Use the review link from your Google Business Profile (g.page/r/… or search.google.com/local/writereview?placeid=…)",
  });

export const HotelSettingsInput = z
  .object({
    name: z.string().trim().min(1).max(80),
    phone: Phone.nullable(),
    address: z.string().trim().max(300).nullable(),
    gstin: Gstin.nullable(),
    invoicePrefix: z.string().regex(/^[A-Z0-9]{1,4}$/, "1–4 capital letters/digits"),
    defaultLanguage: Language,
    requireWaiterConfirm: z.boolean(),
    allowPayLater: z.boolean(),
    allowPayNow: z.boolean(),
    pricesIncludeTax: z.boolean(),
    serviceChargeBps: Bps.max(2000),
    readyPickupAlertSec: z.number().int().min(30).max(1800),
    sessionIdleMin: z.number().int().min(15).max(24 * 60),
    dayStartsAt: HHMM,
    googleReviewUrl: GoogleReviewUrl.nullable(),
    razorpay: z.object({
      keyId: z.string().min(1).max(64),
      keySecret: z.string().min(1).max(128),
      webhookSecret: z.string().min(1).max(128),
    }),
  })
  .partial();
export type HotelSettingsInput = z.infer<typeof HotelSettingsInput>;

export const StationInput = z.object({ name: z.string().trim().min(1).max(40), color: z.string().max(20).nullish() });
export type StationInput = z.infer<typeof StationInput>;
export const StationPatch = patchOf(StationInput);

export const FloorInput = z.object({ name: z.string().trim().min(1).max(40), sortOrder: z.number().int().default(0) });
export type FloorInput = z.infer<typeof FloorInput>;
export const FloorPatch = patchOf(FloorInput);

export const TableInput = z.object({
  label: z.string().trim().min(1).max(20),
  floorId: Id.nullish(),
  seats: z.number().int().min(1).max(50).default(4),
  isRoom: z.boolean().default(false),
  /** walk-in parcels: every scan opens its own order */
  isParcelCounter: z.boolean().default(false),
  posX: z.number().int().nullish(),
  posY: z.number().int().nullish(),
  isActive: z.boolean().default(true),
});
export type TableInput = z.infer<typeof TableInput>;
export const TablePatch = patchOf(TableInput);

export const TableStatusInput = z.object({ status: z.enum(["FREE", "CLEANING", "RESERVED"]) });

const StaffFields = z.object({
  name: z.string().trim().min(1).max(60),
  role: StaffRole,
  phone: Phone.nullish(),
  email: z.email().nullish(),
  password: z.string().min(8, "At least 8 characters").max(200).nullish(), // owners/managers who use the web admin
  pin: Pin,
  stationId: Id.nullish(),
  language: Language.default("en"),
});

export const StaffCreateInput = StaffFields.superRefine((v, ctx) => {
  const pin = (isLeadRole(v.role) ? LeadPin : StaffPin).safeParse(v.pin);
  if (!pin.success) ctx.addIssue({ code: "custom", path: ["pin"], message: pin.error.issues[0]!.message });
});
export type StaffCreateInput = z.infer<typeof StaffCreateInput>;

export const StaffUpdateInput = patchOf(StaffFields.omit({ pin: true })).extend({ isActive: z.boolean().optional() });
export type StaffUpdateInput = z.infer<typeof StaffUpdateInput>;

export const ResetPinInput = z.object({ pin: StaffPin });

export const AssignmentsInput = z.object({
  /** defaults to the hotel's current business day */
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  assignments: z.array(z.object({ tableId: Id, staffId: Id })).max(500),
});
export type AssignmentsInput = z.infer<typeof AssignmentsInput>;

export const AvailabilityInput = z.object({ isAvailable: z.boolean(), clientId: z.string().optional() });

// ── Platform (super admin) ─────────────────────

export const CreateHotelInput = z.object({
  name: z.string().trim().min(1).max(80),
  slug: Slug,
  phone: Phone.nullish(),
  address: z.string().trim().max(300).nullish(),
  gstin: Gstin.nullish(),
  planId: Id.nullish(),
  billingCycle: BillingCycle.default("MONTHLY"),
  status: HotelStatus.default("TRIAL"),
  trialEndsAt: z.iso.datetime().nullish(),
  owner: z.object({
    name: z.string().trim().min(1).max(60),
    email: z.email(),
    password: z.string().min(8).max(200),
    phone: Phone.nullish(),
    pin: LeadPin,
  }),
});
export type CreateHotelInput = z.infer<typeof CreateHotelInput>;

export const UpdateHotelInput = z
  .object({
    name: z.string().trim().min(1).max(80),
    phone: Phone.nullable(),
    address: z.string().trim().max(300).nullable(),
    gstin: Gstin.nullable(),
    status: HotelStatus,
    planId: Id.nullable(),
    billingCycle: BillingCycle,
    trialEndsAt: z.iso.datetime().nullable(),
    featureOverrides: z.record(z.string(), z.boolean()).nullable(),
  })
  .partial();
export type UpdateHotelInput = z.infer<typeof UpdateHotelInput>;

export const ResetPasswordInput = z.object({ password: z.string().min(8, "At least 8 characters").max(200) });
export type ResetPasswordInput = z.infer<typeof ResetPasswordInput>;

/** One signed-in browser or device of a restaurant's staff, as the super admin sees it. */
export interface PlatformSession {
  id: string;
  person: { id: string; name: string; role: StaffRole; email: string | null };
  hotel: { id: string; name: string };
  device: string | null; // paired device name, or null for a web sign-in
  userAgent: string | null;
  ip: string | null;
  lastActiveAt: string;
  expiresAt: string;
}

export interface PlatformHotel {
  id: string;
  name: string;
  slug: string;
  status: HotelStatus;
  billingCycle: BillingCycle;
  phone: string | null;
  address: string | null;
  gstin: string | null;
  plan: { id: string; name: string } | null;
  trialEndsAt: string | null;
  owner: { id: string; name: string; email: string | null; phone: string | null } | null;
  tables: number;
  staff: number;
  ordersLast7d: number;
  createdAt: string;
}

export interface PlatformOverview {
  hotels: { total: number; byStatus: Record<HotelStatus, number>; newLast30d: number };
  activity: { ordersLast24h: number; ordersLast7d: number; liveSessions: number; staffSignedIn: number };
  problems: { failedPaymentsLast24h: number; failedSyncsLast24h: number };
  trialsEndingSoon: { id: string; name: string; trialEndsAt: string }[];
  topHotels: { id: string; name: string; orders: number }[];
  recentHotels: { id: string; name: string; status: HotelStatus; createdAt: string }[];
}

export const PlanInput = z.object({
  name: z.string().trim().min(1).max(40),
  priceMonthly: z.number().int().nonnegative(),
  /** price for 3 months / 12 months, in paise; null = cycle not offered */
  priceQuarterly: z.number().int().nonnegative().nullish(),
  priceYearly: z.number().int().nonnegative().nullish(),
  maxTables: z.number().int().positive(),
  maxStaff: z.number().int().positive(),
  features: z.record(z.string(), z.boolean()),
});
export type PlanInput = z.infer<typeof PlanInput>;
export const PlanPatch = patchOf(PlanInput);

export const BILLING_CYCLE_MONTHS: Record<BillingCycle, number> = { MONTHLY: 1, QUARTERLY: 3, YEARLY: 12 };
export const BILLING_CYCLE_LABEL: Record<BillingCycle, string> = { MONTHLY: "Monthly", QUARTERLY: "Quarterly", YEARLY: "Yearly" };

export interface PlanView {
  id: string;
  name: string;
  priceMonthly: number;
  priceQuarterly: number | null;
  priceYearly: number | null;
  maxTables: number;
  maxStaff: number;
  features: Record<string, boolean>;
}

/** Price of one billing period in paise, or null when the plan doesn't offer that cycle. */
export function cyclePrice(plan: Pick<PlanView, "priceMonthly" | "priceQuarterly" | "priceYearly">, cycle: BillingCycle): number | null {
  return cycle === "MONTHLY" ? plan.priceMonthly : cycle === "QUARTERLY" ? plan.priceQuarterly : plan.priceYearly;
}

/** Saving vs paying monthly for the same months, in whole percent (0 when none). */
export function cycleSavingPct(plan: Pick<PlanView, "priceMonthly" | "priceQuarterly" | "priceYearly">, cycle: BillingCycle): number {
  const price = cyclePrice(plan, cycle);
  const full = plan.priceMonthly * BILLING_CYCLE_MONTHS[cycle];
  if (price === null || full <= 0 || price >= full) return 0;
  return Math.round(((full - price) / full) * 100);
}

// ── Waiter board ───────────────────────────────

export const BoardTable = z.object({
  id: Id,
  label: z.string(),
  floor: z.string().nullable(),
  status: TableStatus,
  isParcelCounter: z.boolean().optional(),
  /** parcel counter: tokens still open (not paid yet) */
  parcels: z.array(z.string()).optional(),
  session: z
    .object({
      id: Id,
      joinCode: z.string(),
      isConfirmed: z.boolean(),
      guestCount: z.number().int(),
      openedAt: z.string(),
    })
    .nullable(),
});
export type BoardTable = z.infer<typeof BoardTable>;

// ── Demo requests ("Book a demo" on the marketing site) ─────────────────────

export const OUTLET_TYPES = ["Restaurant", "Cafe", "Hotel restaurant", "Bar / pub", "Quick service", "Cloud kitchen", "Food court", "Other"] as const;

const optText = (max: number) =>
  z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), z.string().trim().max(max).optional());
const optCount = (max: number) =>
  z.preprocess((v) => (v === "" || v === null ? undefined : v), z.coerce.number().int().min(1, "At least 1").max(max).optional());

/** What a restaurant owner sends from the site. Public and unauthenticated: everything is bounded. */
export const DemoRequestInput = z.object({
  restaurantName: z.string().trim().min(2, "Enter the restaurant name").max(80),
  outletType: z.enum(OUTLET_TYPES),
  tables: optCount(500),
  outlets: optCount(200),
  contactName: z.string().trim().min(2, "Enter your name").max(60),
  phone: Phone,
  email: z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), z.email("Enter a valid email").max(120).optional()),
  address: optText(300),
  city: z.string().trim().min(2, "Enter the city").max(60),
  state: z.string().trim().min(2, "Enter the state").max(60),
  pincode: z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), z.string().trim().regex(/^\d{6}$/, "6-digit PIN code").optional()),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  preferredTime: optText(80),
  message: optText(1000),
  /** honeypot: hidden from people, bots fill it */
  website: z.string().max(200).optional(),
});
export type DemoRequestInput = z.infer<typeof DemoRequestInput>;

export const DemoRequestPatch = z
  .object({
    status: DemoRequestStatus,
    notes: z.string().trim().max(2000).nullable(),
    convertedHotelId: Id.nullable(),
  })
  .partial();
export type DemoRequestPatch = z.infer<typeof DemoRequestPatch>;

export interface DemoRequestView {
  id: string;
  restaurantName: string;
  outletType: string;
  tables: number | null;
  outlets: number | null;
  contactName: string;
  phone: string;
  email: string | null;
  address: string | null;
  city: string;
  state: string;
  pincode: string | null;
  latitude: number | null;
  longitude: number | null;
  preferredTime: string | null;
  message: string | null;
  status: DemoRequestStatus;
  notes: string | null;
  convertedHotelId: string | null;
  createdAt: string;
  updatedAt: string;
}

export const DEMO_STATUS_LABEL: Record<DemoRequestStatus, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  DEMO_DONE: "Demo done",
  CONVERTED: "Signed up",
  CLOSED: "Closed",
};
