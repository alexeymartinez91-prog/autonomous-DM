DROP TABLE entries;
--> statement-breakpoint
DROP TABLE entry_details;
--> statement-breakpoint
CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  format TEXT NOT NULL DEFAULT 'Carrusel',
  category TEXT NOT NULL DEFAULT 'Educación',
  status TEXT NOT NULL DEFAULT 'pendiente',
  hook TEXT NOT NULL DEFAULT '',
  objective TEXT NOT NULL DEFAULT '',
  caption TEXT NOT NULL DEFAULT '',
  hashtags TEXT NOT NULL DEFAULT '',
  sources TEXT NOT NULL DEFAULT '',
  slides_text TEXT NOT NULL DEFAULT '',
  slide_count INTEGER NOT NULL DEFAULT 0,
  scheduled_at TEXT,
  published_at TEXT,
  decision_note TEXT NOT NULL DEFAULT '',
  decided_at TEXT,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE calendar_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  week INTEGER NOT NULL,
  day_label TEXT NOT NULL,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Tema asignado'
);
--> statement-breakpoint
CREATE TABLE topics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  num INTEGER NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  angle TEXT NOT NULL DEFAULT '',
  hook TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'idea'
);
--> statement-breakpoint
CREATE TABLE account_snapshots (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  followers INTEGER NOT NULL,
  posts_count INTEGER,
  recorded_at TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT ''
);
--> statement-breakpoint
CREATE TABLE post_metrics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_code TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  reach INTEGER,
  views INTEGER,
  likes INTEGER,
  comments INTEGER,
  shares INTEGER,
  saves INTEGER,
  profile_visits INTEGER,
  followers_gained INTEGER,
  recorded_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE research_reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  date_label TEXT NOT NULL,
  key_findings TEXT NOT NULL DEFAULT '',
  observed TEXT NOT NULL DEFAULT '',
  hypotheses TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
