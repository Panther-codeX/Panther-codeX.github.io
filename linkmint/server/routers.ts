import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { nanoid } from "nanoid";
import { createLink, deleteLink, getAdSettings, getLinkAnalytics, getLinkById, getLinkByCode, listLinks, saveAdSettings, updateLink } from "./db";
import { TRPCError } from "@trpc/server";

function safeDestination(value: string) {
  let parsed: URL;
  try { parsed = new URL(value); } catch { throw new TRPCError({ code: "BAD_REQUEST", message: "Enter a valid destination URL." }); }
  if (!(["http:", "https:"].includes(parsed.protocol)) || parsed.username || parsed.password) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Only public HTTP and HTTPS URLs are supported." });
  }
  return parsed.toString();
}

const linkPatch = z.object({
  id: z.number().int().positive(),
  title: z.string().trim().min(1).max(200).optional(),
  description: z.string().trim().max(500).optional(),
  destination: z.string().trim().url().max(2048).optional(),
  enabled: z.boolean().optional(),
  monetize: z.boolean().optional(),
  expiresAt: z.date().nullable().optional(),
  clickLimit: z.number().int().positive().max(100000000).nullable().optional(),
  imageUrl: z.string().url().max(2048).nullable().optional(),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  links: router({
    list: protectedProcedure.query(({ ctx }) => listLinks(ctx.user.id)),
    analytics: protectedProcedure.query(({ ctx }) => getLinkAnalytics(ctx.user.id)),
    create: protectedProcedure.input(z.object({
      destination: z.string().trim().min(8).max(2048),
      alias: z.string().trim().min(3).max(32).regex(/^[A-Za-z0-9_-]+$/).optional().or(z.literal("")),
      title: z.string().trim().min(1).max(200),
      description: z.string().trim().max(500).default(""),
      monetize: z.boolean().default(true),
      expiresAt: z.date().nullable().optional(),
      clickLimit: z.number().int().positive().max(100000000).nullable().optional(),
      imageUrl: z.string().url().max(2048).nullable().optional(),
    })).mutation(async ({ ctx, input }) => {
      const destination = safeDestination(input.destination);
      let code = input.alias || nanoid(7);
      if (await getLinkByCode(code)) {
        if (input.alias) throw new TRPCError({ code: "CONFLICT", message: "That alias is already taken." });
        for (let i = 0; i < 5 && await getLinkByCode(code); i++) code = nanoid(8);
        if (await getLinkByCode(code)) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Could not allocate a unique link code." });
      }
      return createLink({ ownerId: ctx.user.id, code, destination, title: input.title, description: input.description, enabled: true, monetize: input.monetize, expiresAt: input.expiresAt ?? null, clickLimit: input.clickLimit ?? null, imageUrl: input.imageUrl ?? null });
    }),
    update: protectedProcedure.input(linkPatch).mutation(async ({ ctx, input }) => {
      const { id, ...rest } = input;
      if (rest.destination) rest.destination = safeDestination(rest.destination);
      const existing = await getLinkById(id, ctx.user.id);
      if (!existing) throw new TRPCError({ code: "NOT_FOUND" });
      return updateLink(id, ctx.user.id, rest);
    }),
    delete: protectedProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ ctx, input }) => {
      const existing = await getLinkById(input.id, ctx.user.id);
      if (!existing) throw new TRPCError({ code: "NOT_FOUND" });
      await deleteLink(input.id, ctx.user.id);
      return { success: true };
    }),
  }),
  ads: router({
    settings: adminProcedure.query(({ ctx }) => getAdSettings(ctx.user.id)),
    save: adminProcedure.input(z.object({ enabled: z.boolean(), countdownSeconds: z.number().int().min(0).max(60), placementHtml: z.string().max(20000) })).mutation(({ ctx, input }) => {
      const enabled = input.enabled && input.placementHtml.trim().length > 0;
      return saveAdSettings(ctx.user.id, { ...input, enabled, countdownSeconds: enabled ? input.countdownSeconds : 0 });
    }),
  }),
});

export type AppRouter = typeof appRouter;
