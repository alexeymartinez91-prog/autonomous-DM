ALTER TABLE posts ADD COLUMN tiktok_caption TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE posts ADD COLUMN tiktok_status TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE posts ADD COLUMN sort_at TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE posts ADD COLUMN media_note TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
CREATE TABLE post_media (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_code TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'image',
  label TEXT NOT NULL DEFAULT '',
  sort INTEGER NOT NULL DEFAULT 0,
  blob_key TEXT NOT NULL,
  content_type TEXT NOT NULL DEFAULT 'image/jpeg'
);
