import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, index, bigint } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const shortLinks = mysqlTable("short_links", {
  id: int("id").autoincrement().primaryKey(),
  ownerId: int("owner_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  code: varchar("code", { length: 32 }).notNull().unique(),
  destination: text("destination").notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  description: varchar("description", { length: 500 }).notNull(),
  imageUrl: text("image_url"),
  enabled: boolean("enabled").default(true).notNull(),
  monetize: boolean("monetize").default(true).notNull(),
  expiresAt: timestamp("expires_at"),
  clickLimit: int("click_limit"),
  clicks: int("clicks").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
}, table => ({ ownerCreated: index("short_links_owner_created").on(table.ownerId, table.createdAt) }));

export const clickEvents = mysqlTable("click_events", {
  id: bigint("id", { mode: "number" }).autoincrement().primaryKey(),
  linkId: int("link_id").notNull().references(() => shortLinks.id, { onDelete: "cascade" }),
  visitorHash: varchar("visitor_hash", { length: 64 }).notNull(),
  device: varchar("device", { length: 32 }),
  browser: varchar("browser", { length: 64 }),
  referrer: varchar("referrer", { length: 500 }),
  country: varchar("country", { length: 2 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, table => ({ linkCreated: index("click_events_link_created").on(table.linkId, table.createdAt), visitorCreated: index("click_events_visitor_created").on(table.visitorHash, table.createdAt) }));

export const adSettings = mysqlTable("ad_settings", {
  id: int("id").autoincrement().primaryKey(),
  ownerId: int("owner_id").notNull().references(() => users.id, { onDelete: "cascade" }).unique(),
  enabled: boolean("enabled").default(false).notNull(),
  countdownSeconds: int("countdown_seconds").default(5).notNull(),
  placementHtml: text("placement_html"),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type ShortLink = typeof shortLinks.$inferSelect;
