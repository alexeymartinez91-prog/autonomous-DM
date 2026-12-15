CREATE TABLE agents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  key TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT '',
  cadence TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Activo',
  last_run_label TEXT NOT NULL DEFAULT '',
  last_summary TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT ''
);
--> statement-breakpoint
CREATE TABLE alerts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL DEFAULT 'alerta',
  title TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  severity TEXT NOT NULL DEFAULT 'media',
  status TEXT NOT NULL DEFAULT 'activa',
  created_label TEXT NOT NULL DEFAULT '',
  resolved_label TEXT NOT NULL DEFAULT ''
);
--> statement-breakpoint
CREATE TABLE experiments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  key TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  hypothesis TEXT NOT NULL DEFAULT '',
  metric TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pendiente',
  start_label TEXT NOT NULL DEFAULT '',
  result TEXT NOT NULL DEFAULT '',
  recorded_at TEXT NOT NULL DEFAULT ''
);
--> statement-breakpoint
CREATE TABLE faqs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'General'
);
--> statement-breakpoint
CREATE TABLE incidents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL DEFAULT 'vigilancia',
  handle TEXT NOT NULL DEFAULT '',
  detail TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'vigilancia',
  date_label TEXT NOT NULL DEFAULT ''
);
--> statement-breakpoint
CREATE TABLE commercial_summary (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  crm_records INTEGER NOT NULL DEFAULT 0,
  active_collabs INTEGER NOT NULL DEFAULT 0,
  active_names TEXT NOT NULL DEFAULT '',
  free_products INTEGER NOT NULL DEFAULT 0,
  next_followups TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  updated_label TEXT NOT NULL DEFAULT ''
);
--> statement-breakpoint
CREATE TABLE account_insights (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  followers INTEGER,
  views_30d INTEGER,
  viewers INTEGER,
  interactions INTEGER,
  profile_visits INTEGER,
  net_followers INTEGER,
  audience_spain TEXT NOT NULL DEFAULT '',
  audience_age TEXT NOT NULL DEFAULT '',
  active_hours TEXT NOT NULL DEFAULT '',
  recorded_at TEXT NOT NULL DEFAULT ''
);
