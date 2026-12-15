import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const posts = sqliteTable("posts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull(),
  title: text("title").notNull(),
  format: text("format").notNull().default("Carrusel"),
  category: text("category").notNull().default("Educación"),
  status: text("status", {
    enum: ["pendiente", "aprobado", "rechazado", "cambios", "programado", "publicado", "listo", "borrador"],
  }).notNull().default("pendiente"),
  hook: text("hook").notNull().default(""),
  objective: text("objective").notNull().default(""),
  caption: text("caption").notNull().default(""),
  hashtags: text("hashtags").notNull().default(""),
  sources: text("sources").notNull().default(""),
  slidesText: text("slides_text").notNull().default(""),
  slideCount: integer("slide_count").notNull().default(0),
  scheduledAt: text("scheduled_at"),
  publishedAt: text("published_at"),
  decisionNote: text("decision_note").notNull().default(""),
  decidedAt: text("decided_at"),
  tiktokCaption: text("tiktok_caption").notNull().default(""),
  tiktokStatus: text("tiktok_status").notNull().default(""),
  sortAt: text("sort_at").notNull().default(""),
  mediaNote: text("media_note").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
});

export const postMedia = sqliteTable("post_media", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  postCode: text("post_code").notNull(),
  kind: text("kind").notNull().default("image"),
  label: text("label").notNull().default(""),
  sort: integer("sort").notNull().default(0),
  blobKey: text("blob_key").notNull(),
  contentType: text("content_type").notNull().default("image/jpeg"),
});

export const calendarEntries = sqliteTable("calendar_entries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  week: integer("week").notNull(),
  dayLabel: text("day_label").notNull(),
  code: text("code").notNull(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  status: text("status").notNull().default("Tema asignado"),
});

export const topics = sqliteTable("topics", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  num: integer("num").notNull(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  angle: text("angle").notNull().default(""),
  hook: text("hook").notNull().default(""),
  source: text("source").notNull().default(""),
  status: text("status").notNull().default("idea"),
});

export const accountSnapshots = sqliteTable("account_snapshots", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  followers: integer("followers").notNull(),
  postsCount: integer("posts_count"),
  recordedAt: text("recorded_at").notNull(),
  note: text("note").notNull().default(""),
});

export const postMetrics = sqliteTable("post_metrics", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  postCode: text("post_code").notNull(),
  title: text("title").notNull().default(""),
  reach: integer("reach"),
  views: integer("views"),
  likes: integer("likes"),
  comments: integer("comments"),
  shares: integer("shares"),
  saves: integer("saves"),
  profileVisits: integer("profile_visits"),
  followersGained: integer("followers_gained"),
  recordedAt: text("recorded_at").notNull(),
});

export const researchReports = sqliteTable("research_reports", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  dateLabel: text("date_label").notNull(),
  keyFindings: text("key_findings").notNull().default(""),
  observed: text("observed").notNull().default(""),
  hypotheses: text("hypotheses").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
});

export const agents = sqliteTable("agents", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  key: text("key").notNull().unique(),
  name: text("name").notNull(),
  role: text("role").notNull().default(""),
  cadence: text("cadence").notNull().default(""),
  status: text("status").notNull().default("Activo"),
  lastRunLabel: text("last_run_label").notNull().default(""),
  lastSummary: text("last_summary").notNull().default(""),
  updatedAt: text("updated_at").notNull().default(""),
});

export const alerts = sqliteTable("alerts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  kind: text("kind").notNull().default("alerta"),
  title: text("title").notNull(),
  body: text("body").notNull().default(""),
  severity: text("severity").notNull().default("media"),
  status: text("status").notNull().default("activa"),
  createdLabel: text("created_label").notNull().default(""),
  resolvedLabel: text("resolved_label").notNull().default(""),
});

export const experiments = sqliteTable("experiments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  key: text("key").notNull().unique(),
  title: text("title").notNull(),
  hypothesis: text("hypothesis").notNull().default(""),
  metric: text("metric").notNull().default(""),
  status: text("status").notNull().default("pendiente"),
  startLabel: text("start_label").notNull().default(""),
  result: text("result").notNull().default(""),
  recordedAt: text("recorded_at").notNull().default(""),
});

export const faqs = sqliteTable("faqs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: text("category").notNull().default("General"),
});

export const incidents = sqliteTable("incidents", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  kind: text("kind").notNull().default("vigilancia"),
  handle: text("handle").notNull().default(""),
  detail: text("detail").notNull().default(""),
  status: text("status").notNull().default("vigilancia"),
  dateLabel: text("date_label").notNull().default(""),
});

export const commercialSummary = sqliteTable("commercial_summary", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  crmRecords: integer("crm_records").notNull().default(0),
  activeCollabs: integer("active_collabs").notNull().default(0),
  activeNames: text("active_names").notNull().default(""),
  freeProducts: integer("free_products").notNull().default(0),
  nextFollowups: text("next_followups").notNull().default(""),
  note: text("note").notNull().default(""),
  updatedLabel: text("updated_label").notNull().default(""),
});

export const accountInsights = sqliteTable("account_insights", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  followers: integer("followers"),
  views30d: integer("views_30d"),
  viewers: integer("viewers"),
  interactions: integer("interactions"),
  profileVisits: integer("profile_visits"),
  netFollowers: integer("net_followers"),
  audienceSpain: text("audience_spain").notNull().default(""),
  audienceAge: text("audience_age").notNull().default(""),
  activeHours: text("active_hours").notNull().default(""),
  recordedAt: text("recorded_at").notNull().default(""),
});
