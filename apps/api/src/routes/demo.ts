import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { unscopedDb, type DemoRequest } from "@rms/db";
import { DemoRequestInput, DemoRequestPatch, DemoRequestStatus, Id, type DemoRequestView } from "@rms/contracts";
import { notFound, parse } from "../lib/errors";
import { platform } from "../lib/route";

const IdParam = z.object({ id: Id });
const ListQuery = z.object({ status: DemoRequestStatus.optional() });

function toView(d: DemoRequest): DemoRequestView {
  const { ip: _ip, ...rest } = d;
  return { ...rest, createdAt: d.createdAt.toISOString(), updatedAt: d.updatedAt.toISOString() };
}

/**
 * "Book a demo": the marketing site posts the restaurant's details here (no login), and the super admin works
 * through them on /platform/demo-requests. Platform-only table, so the unscoped client is used throughout.
 */
export async function demoRoutes(app: FastifyInstance) {
  // Strict per-IP limit: the form is public, and a real owner sends it once.
  app.post(
    "/v1/demo-requests",
    { config: { rateLimit: { max: 5, timeWindow: "1 hour", keyGenerator: (req) => `demo:${req.ip}` } } },
    async (req, reply) => {
      const { website, ...input } = parse(DemoRequestInput, req.body);
      // honeypot filled: look successful so the bot moves on, store nothing
      if (website) return reply.status(201).send({ ok: true });
      const hasPoint = input.latitude !== undefined && input.longitude !== undefined;
      await unscopedDb.demoRequest.create({
        data: {
          ...input,
          latitude: hasPoint ? input.latitude : null,
          longitude: hasPoint ? input.longitude : null,
          ip: req.ip,
        },
      });
      return reply.status(201).send({ ok: true });
    },
  );

  app.get(
    "/v1/platform/demo-requests",
    platform(async (req): Promise<DemoRequestView[]> => {
      const { status } = parse(ListQuery, req.query);
      const rows = await unscopedDb.demoRequest.findMany({ where: status ? { status } : {}, orderBy: { createdAt: "desc" }, take: 500 });
      return rows.map(toView);
    }),
  );

  /** For the badge in the platform menu. */
  app.get(
    "/v1/platform/demo-requests/count",
    platform(async () => ({ new: await unscopedDb.demoRequest.count({ where: { status: "NEW" } }) })),
  );

  app.patch(
    "/v1/platform/demo-requests/:id",
    platform(async (req) => {
      const { id } = parse(IdParam, req.params);
      const input = parse(DemoRequestPatch, req.body);
      const r = await unscopedDb.demoRequest.updateMany({ where: { id }, data: input });
      if (!r.count) throw notFound("Demo request");
      return toView(await unscopedDb.demoRequest.findUniqueOrThrow({ where: { id } }));
    }),
  );

  app.delete(
    "/v1/platform/demo-requests/:id",
    platform(async (req, reply) => {
      const { id } = parse(IdParam, req.params);
      const r = await unscopedDb.demoRequest.deleteMany({ where: { id } });
      if (!r.count) throw notFound("Demo request");
      return reply.status(204).send();
    }),
  );
}
