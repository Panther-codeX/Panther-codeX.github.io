import { and, desc, eq, gte, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { InsertUser, users, shortLinks, clickEvents, adSettings, ShortLink } from "../drizzle/schema";
import { ENV } from './_core/env';

// The managed database closes a connection after about 340 seconds without
// traffic, and TCP keep-alive does not prevent it. Keep this pool when changing
// the file: it closes idle connections first, so a request after a quiet period
// does not pick up a connection the server already dropped.
const IDLE_TIMEOUT_MS = 240_000;
const CONNECTION_LOST_CODES = new Set(["PROTOCOL_CONNECTION_LOST", "ECONNRESET", "EPIPE"]);

function isConnectionLost(error: unknown): boolean {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === "string" && CONNECTION_LOST_CODES.has(code);
}

function isReadStatement(query: unknown): boolean {
  const sql = typeof query === "string" ? query : (query as { sql?: unknown } | null)?.sql;
  return typeof sql === "string" && /^\s*(select|show)\b/i.test(sql);
}

function createDb(uri: string) {
  const pool = mysql.createPool({
    uri,
    connectionLimit: 10,
    // mysql2 closes idle connections only when maxIdle is below connectionLimit.
    maxIdle: 5,
    idleTimeout: IDLE_TIMEOUT_MS,
  });

  // Retry a read once on another connection when its connection was lost.
  // Writes are not retried: a lost connection cannot tell whether they applied.
  for (const method of ["query", "execute"] as const) {
    const run = pool[method].bind(pool) as (...args: unknown[]) => Promise<unknown>;
    const runWithRetry = async (...args: unknown[]) => {
      try {
        return await run(...args);
      } catch (error) {
        if (!isReadStatement(args[0]) || !isConnectionLost(error)) throw error;
        return run(...args);
      }
    };
    Object.assign(pool, { [method]: runWithRetry });
  }

  return drizzle(pool);
}

let _db: ReturnType<typeof createDb> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = createDb(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    throw new Error("Database is not available");
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function listLinks(ownerId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select().from(shortLinks).where(eq(shortLinks.ownerId, ownerId)).orderBy(desc(shortLinks.createdAt));
}

export async function getLinkById(id: number, ownerId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const rows = await db.select().from(shortLinks).where(and(eq(shortLinks.id, id), eq(shortLinks.ownerId, ownerId))).limit(1);
  return rows[0];
}

export async function getLinkByCode(code: string) {
  const db = await getDb();
  if (!db) return undefined;
  const rows = await db.select().from(shortLinks).where(eq(shortLinks.code, code)).limit(1);
  return rows[0];
}

export async function createLink(input: Omit<typeof shortLinks.$inferInsert, "id" | "clicks" | "createdAt" | "updatedAt">) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.insert(shortLinks).values(input);
  const rows = await db.select().from(shortLinks).where(eq(shortLinks.code, input.code)).limit(1);
  return rows[0];
}

export async function updateLink(id: number, ownerId: number, patch: Partial<Pick<ShortLink, "title" | "description" | "destination" | "enabled" | "monetize" | "expiresAt" | "clickLimit" | "imageUrl">>) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.update(shortLinks).set(patch).where(and(eq(shortLinks.id, id), eq(shortLinks.ownerId, ownerId)));
  return getLinkById(id, ownerId);
}

export async function deleteLink(id: number, ownerId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.delete(shortLinks).where(and(eq(shortLinks.id, id), eq(shortLinks.ownerId, ownerId)));
}

export async function recordVisit(link: ShortLink, visitorHash: string, device: string, browser: string, referrer: string | null) {
  const db = await getDb();
  if (!db) return;
  const recent = await db.select({ id: clickEvents.id }).from(clickEvents).where(and(eq(clickEvents.linkId, link.id), eq(clickEvents.visitorHash, visitorHash), gte(clickEvents.createdAt, new Date(Date.now() - 15 * 60 * 1000)))).limit(1);
  if (recent.length) return;
  await db.insert(clickEvents).values({ linkId: link.id, visitorHash, device, browser, referrer });
  await db.update(shortLinks).set({ clicks: sql`${shortLinks.clicks} + 1` }).where(eq(shortLinks.id, link.id));
}

export async function getLinkAnalytics(ownerId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select({ id: shortLinks.id, code: shortLinks.code, title: shortLinks.title, destination: shortLinks.destination, clicks: shortLinks.clicks, createdAt: shortLinks.createdAt, enabled: shortLinks.enabled }).from(shortLinks).where(eq(shortLinks.ownerId, ownerId)).orderBy(desc(shortLinks.clicks));
}

export async function getAdSettings(ownerId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const rows = await db.select().from(adSettings).where(eq(adSettings.ownerId, ownerId)).limit(1);
  return rows[0] ?? { ownerId, enabled: false, countdownSeconds: 0, placementHtml: "" };
}

export async function saveAdSettings(ownerId: number, settings: { enabled: boolean; countdownSeconds: number; placementHtml: string }) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.insert(adSettings).values({ ownerId, ...settings }).onDuplicateKeyUpdate({ set: { ...settings } });
  return getAdSettings(ownerId);
}
