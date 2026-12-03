PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL COLLATE NOCASE UNIQUE,
  salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS short_links (
  id TEXT PRIMARY KEY,
  owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  code TEXT NOT NULL COLLATE NOCASE UNIQUE,
  destination TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  image_key TEXT,
  enabled INTEGER NOT NULL DEFAULT 1 CHECK (enabled IN (0, 1)),
  monetize INTEGER NOT NULL DEFAULT 1 CHECK (monetize IN (0, 1)),
  expires_at INTEGER,
  click_limit INTEGER CHECK (click_limit IS NULL OR click_limit > 0),
  clicks INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS short_links_owner_created ON short_links(owner_id, created_at DESC);

CREATE TABLE IF NOT EXISTS click_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  link_id TEXT NOT NULL REFERENCES short_links(id) ON DELETE CASCADE,
  visitor_hash TEXT NOT NULL,
  window_bucket INTEGER NOT NULL,
  device TEXT NOT NULL,
  browser TEXT NOT NULL,
  referrer TEXT,
  country TEXT,
  created_at INTEGER NOT NULL,
  UNIQUE(link_id, visitor_hash, window_bucket)
);
CREATE INDEX IF NOT EXISTS click_events_link_created ON click_events(link_id, created_at DESC);
CREATE INDEX IF NOT EXISTS click_events_created ON click_events(created_at DESC);

CREATE TABLE IF NOT EXISTS ad_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  enabled INTEGER NOT NULL DEFAULT 0 CHECK (enabled IN (0, 1)),
  countdown_seconds INTEGER NOT NULL DEFAULT 0 CHECK (countdown_seconds BETWEEN 0 AND 60),
  placement_html TEXT NOT NULL DEFAULT '',
  updated_at INTEGER NOT NULL
);
INSERT OR IGNORE INTO ad_settings (id, enabled, countdown_seconds, placement_html, updated_at)
VALUES (1, 0, 0, '', unixepoch() * 1000);
