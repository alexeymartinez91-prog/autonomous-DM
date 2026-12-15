import { defineAction, z, type ActionsModule } from "@hatch/space-sdk";
import { asc, desc, eq } from "drizzle-orm";
import * as schema from "./schema";
import { CALENDAR, CAPTION_001, HASHTAGS_001, SOURCES_001, TOPICS } from "./seed";
import { AGENTS_SEED, ALERTS_SEED, COMMERCIAL_SEED, DECISIONS_SEED, EXPERIMENTS_SEED, FAQS_SEED, INCIDENTS_SEED, INSIGHTS_SEED } from "./seed-autonomous";
import { PREVIEW_SEED } from "./seed-preview";

const postSchema = z.object({
  id: z.number(), code: z.string(), title: z.string(), format: z.string(),
  category: z.string(), status: z.string(), hook: z.string(), objective: z.string(),
  caption: z.string(), hashtags: z.string(), sources: z.string(), slidesText: z.string(),
  slideCount: z.number(), scheduledAt: z.string().nullable(), publishedAt: z.string().nullable(),
  decisionNote: z.string(), decidedAt: z.string().nullable(), createdAt: z.string(),
  tiktokCaption: z.string(), tiktokStatus: z.string(), sortAt: z.string(), mediaNote: z.string(),
  media: z.array(z.object({
    id: z.number(), kind: z.string(), label: z.string(), sort: z.number(),
    url: z.string(), contentType: z.string(),
  })),
});

const okResponse = z.object({ ok: z.boolean(), message: z.string() });

export const Actions = {
  getPanel: defineAction({
    description: "Devuelve todo el panel: cuenta, publicaciones, calendario, temas, métricas e informes de investigación.",
    request: z.object({}),
    response: z.object({
      account: z.object({
        handle: z.string(), followers: z.number().nullable(), postsCount: z.number().nullable(),
        recordedAt: z.string().nullable(),
      }),
      snapshots: z.array(z.object({
        id: z.number(), followers: z.number(), postsCount: z.number().nullable(),
        recordedAt: z.string(), note: z.string(),
      })),
      posts: z.array(postSchema),
      calendar: z.array(z.object({
        id: z.number(), week: z.number(), dayLabel: z.string(), code: z.string(),
        title: z.string(), category: z.string(), status: z.string(),
      })),
      topics: z.array(z.object({
        id: z.number(), num: z.number(), title: z.string(), category: z.string(),
        angle: z.string(), hook: z.string(), source: z.string(), status: z.string(),
      })),
      metrics: z.array(z.object({
        id: z.number(), postCode: z.string(), title: z.string(),
        reach: z.number().nullable(), views: z.number().nullable(), likes: z.number().nullable(),
        comments: z.number().nullable(), shares: z.number().nullable(), saves: z.number().nullable(),
        profileVisits: z.number().nullable(), followersGained: z.number().nullable(),
        recordedAt: z.string(),
      })),
      reports: z.array(z.object({
        id: z.number(), title: z.string(), dateLabel: z.string(), keyFindings: z.string(),
        observed: z.string(), hypotheses: z.string(),
      })),
      agents: z.array(z.object({
        id: z.number(), key: z.string(), name: z.string(), role: z.string(), cadence: z.string(),
        status: z.string(), lastRunLabel: z.string(), lastSummary: z.string(), updatedAt: z.string(),
      })),
      alerts: z.array(z.object({
        id: z.number(), kind: z.string(), title: z.string(), body: z.string(),
        severity: z.string(), status: z.string(), createdLabel: z.string(), resolvedLabel: z.string(),
      })),
      experiments: z.array(z.object({
        id: z.number(), key: z.string(), title: z.string(), hypothesis: z.string(), metric: z.string(),
        status: z.string(), startLabel: z.string(), result: z.string(), recordedAt: z.string(),
      })),
      faqs: z.array(z.object({
        id: z.number(), question: z.string(), answer: z.string(), category: z.string(),
      })),
      incidents: z.array(z.object({
        id: z.number(), kind: z.string(), handle: z.string(), detail: z.string(),
        status: z.string(), dateLabel: z.string(),
      })),
      commercial: z.object({
        crmRecords: z.number(), activeCollabs: z.number(), activeNames: z.string(),
        freeProducts: z.number(), nextFollowups: z.string(), note: z.string(), updatedLabel: z.string(),
      }).nullable(),
      insights: z.object({
        followers: z.number().nullable(), views30d: z.number().nullable(), viewers: z.number().nullable(),
        interactions: z.number().nullable(), profileVisits: z.number().nullable(),
        netFollowers: z.number().nullable(), audienceSpain: z.string(), audienceAge: z.string(),
        activeHours: z.string(), recordedAt: z.string(),
      }).nullable(),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const [snapshots, posts, mediaRows, calendar, topics, metrics, reports, agents, alerts, experiments, faqs, incidents, commercialRows, insightsRows] = await Promise.all([
        db.select().from(schema.accountSnapshots).orderBy(asc(schema.accountSnapshots.id)),
        db.select().from(schema.posts).orderBy(asc(schema.posts.sortAt), asc(schema.posts.id)),
        db.select().from(schema.postMedia).orderBy(asc(schema.postMedia.postCode), asc(schema.postMedia.sort), asc(schema.postMedia.id)),
        db.select().from(schema.calendarEntries).orderBy(asc(schema.calendarEntries.id)),
        db.select().from(schema.topics).orderBy(asc(schema.topics.num)),
        db.select().from(schema.postMetrics).orderBy(desc(schema.postMetrics.id)),
        db.select().from(schema.researchReports).orderBy(desc(schema.researchReports.id)),
        db.select().from(schema.agents).orderBy(asc(schema.agents.id)),
        db.select().from(schema.alerts).orderBy(desc(schema.alerts.id)),
        db.select().from(schema.experiments).orderBy(asc(schema.experiments.id)),
        db.select().from(schema.faqs).orderBy(asc(schema.faqs.id)),
        db.select().from(schema.incidents).orderBy(desc(schema.incidents.id)),
        db.select().from(schema.commercialSummary).orderBy(desc(schema.commercialSummary.id)).limit(1),
        db.select().from(schema.accountInsights).orderBy(desc(schema.accountInsights.id)).limit(1),
      ]);
      const last = snapshots[snapshots.length - 1];
      const mediaByCode = new Map<string, Array<{ id: number; kind: string; label: string; sort: number; url: string; contentType: string }>>();
      for (const m of mediaRows) {
        const url = await ctx.blobs.getUrl(m.blobKey);
        const list = mediaByCode.get(m.postCode) ?? [];
        list.push({ id: m.id, kind: m.kind, label: m.label, sort: m.sort, url, contentType: m.contentType });
        mediaByCode.set(m.postCode, list);
      }
      return {
        account: {
          handle: "@alexeymbonafau",
          followers: last?.followers ?? null,
          postsCount: last?.postsCount ?? null,
          recordedAt: last?.recordedAt ?? null,
        },
        snapshots: snapshots.map((s) => ({
          id: s.id, followers: s.followers, postsCount: s.postsCount,
          recordedAt: s.recordedAt, note: s.note,
        })),
        posts: posts.map((p) => ({
          id: p.id, code: p.code, title: p.title, format: p.format, category: p.category,
          status: p.status, hook: p.hook, objective: p.objective, caption: p.caption,
          hashtags: p.hashtags, sources: p.sources, slidesText: p.slidesText,
          slideCount: p.slideCount, scheduledAt: p.scheduledAt, publishedAt: p.publishedAt,
          decisionNote: p.decisionNote, decidedAt: p.decidedAt,
          createdAt: p.createdAt.toISOString(),
          tiktokCaption: p.tiktokCaption, tiktokStatus: p.tiktokStatus,
          sortAt: p.sortAt, mediaNote: p.mediaNote,
          media: mediaByCode.get(p.code) ?? [],
        })),
        calendar: calendar.map((c) => ({
          id: c.id, week: c.week, dayLabel: c.dayLabel, code: c.code,
          title: c.title, category: c.category, status: c.status,
        })),
        topics: topics.map((t) => ({
          id: t.id, num: t.num, title: t.title, category: t.category,
          angle: t.angle, hook: t.hook, source: t.source, status: t.status,
        })),
        metrics: metrics.map((m) => ({
          id: m.id, postCode: m.postCode, title: m.title, reach: m.reach, views: m.views,
          likes: m.likes, comments: m.comments, shares: m.shares, saves: m.saves,
          profileVisits: m.profileVisits, followersGained: m.followersGained,
          recordedAt: m.recordedAt,
        })),
        reports: reports.map((r) => ({
          id: r.id, title: r.title, dateLabel: r.dateLabel, keyFindings: r.keyFindings,
          observed: r.observed, hypotheses: r.hypotheses,
        })),
        agents: agents.map((a) => ({
          id: a.id, key: a.key, name: a.name, role: a.role, cadence: a.cadence,
          status: a.status, lastRunLabel: a.lastRunLabel, lastSummary: a.lastSummary, updatedAt: a.updatedAt,
        })),
        alerts: alerts.map((a) => ({
          id: a.id, kind: a.kind, title: a.title, body: a.body, severity: a.severity,
          status: a.status, createdLabel: a.createdLabel, resolvedLabel: a.resolvedLabel,
        })),
        experiments: experiments.map((e) => ({
          id: e.id, key: e.key, title: e.title, hypothesis: e.hypothesis, metric: e.metric,
          status: e.status, startLabel: e.startLabel, result: e.result, recordedAt: e.recordedAt,
        })),
        faqs: faqs.map((f) => ({ id: f.id, question: f.question, answer: f.answer, category: f.category })),
        incidents: incidents.map((i) => ({
          id: i.id, kind: i.kind, handle: i.handle, detail: i.detail, status: i.status, dateLabel: i.dateLabel,
        })),
        commercial: commercialRows[0] ? {
          crmRecords: commercialRows[0].crmRecords, activeCollabs: commercialRows[0].activeCollabs,
          activeNames: commercialRows[0].activeNames, freeProducts: commercialRows[0].freeProducts,
          nextFollowups: commercialRows[0].nextFollowups, note: commercialRows[0].note,
          updatedLabel: commercialRows[0].updatedLabel,
        } : null,
        insights: insightsRows[0] ? {
          followers: insightsRows[0].followers, views30d: insightsRows[0].views30d,
          viewers: insightsRows[0].viewers, interactions: insightsRows[0].interactions,
          profileVisits: insightsRows[0].profileVisits, netFollowers: insightsRows[0].netFollowers,
          audienceSpain: insightsRows[0].audienceSpain, audienceAge: insightsRows[0].audienceAge,
          activeHours: insightsRows[0].activeHours, recordedAt: insightsRows[0].recordedAt,
        } : null,
      };
    },
  }),

  decidePost: defineAction({
    description: "Registra la decisión de Alexey sobre un borrador pendiente: aprobar, rechazar o pedir cambios, con nota opcional.",
    request: z.object({
      postId: z.number().int().positive(),
      decision: z.enum(["aprobado", "rechazado", "cambios"]),
      note: z.string().max(1000).default(""),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.posts).where(eq(schema.posts.id, args.postId));
      const post = rows[0];
      if (!post) return { ok: false, message: "Ese borrador ya no existe." };
      if (post.status !== "pendiente") {
        return { ok: false, message: "Este borrador ya tiene una decisión registrada." };
      }
      await db.update(schema.posts).set({
        status: args.decision,
        decisionNote: args.note.trim(),
        decidedAt: new Date().toISOString(),
      }).where(eq(schema.posts.id, args.postId));
      ctx.invalidateQueries();
      const messages = {
        aprobado: "Aprobado — Muse lo programará en Instagram y registrará aquí la programación verificada.",
        rechazado: "Rechazado. No se publicará; Muse lo tendrá en cuenta para los próximos borradores.",
        cambios: "Cambios pedidos. Muse revisará el borrador y lo devolverá a pendientes.",
      } as const;
      return { ok: true, message: messages[args.decision] };
    },
  }),

  addPendingDraft: defineAction({
    description: "Muse añade un borrador nuevo a pendientes de aprobación (tema, gancho, diapositivas o guion, caption, hashtags y fuentes).",
    request: z.object({
      code: z.string().trim().min(1).max(20),
      title: z.string().trim().min(1).max(300),
      format: z.string().trim().max(40).default("Carrusel"),
      category: z.string().trim().max(60).default("Educación"),
      hook: z.string().max(500).default(""),
      objective: z.string().max(500).default(""),
      caption: z.string().max(4000).default(""),
      hashtags: z.string().max(1000).default(""),
      sources: z.string().max(4000).default(""),
      slidesText: z.string().max(12000).default(""),
      slideCount: z.number().int().min(0).max(20).default(0),
    }),
    response: z.object({ ok: z.boolean(), id: z.number() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const [row] = await db.insert(schema.posts).values({ ...args, status: "pendiente" }).returning();
      ctx.invalidateQueries();
      return { ok: true, id: row?.id ?? 0 };
    },
  }),

  registerScheduledOrPublished: defineAction({
    description: "Muse registra una programación o publicación VERIFICADA en Instagram (nunca antes de confirmarla) y actualiza calendario y tema.",
    request: z.object({
      code: z.string().trim().min(1).max(20),
      status: z.enum(["programado", "publicado"]),
      whenLabel: z.string().trim().min(1).max(120),
      title: z.string().trim().max(300).default(""),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.posts).where(eq(schema.posts.code, args.code));
      const existing = rows[0];
      if (existing) {
        await db.update(schema.posts).set({
          status: args.status,
          scheduledAt: args.status === "programado" ? args.whenLabel : existing.scheduledAt,
          publishedAt: args.status === "publicado" ? args.whenLabel : existing.publishedAt,
        }).where(eq(schema.posts.id, existing.id));
      } else {
        await db.insert(schema.posts).values({
          code: args.code,
          title: args.title || `Publicación ${args.code}`,
          status: args.status,
          scheduledAt: args.status === "programado" ? args.whenLabel : null,
          publishedAt: args.status === "publicado" ? args.whenLabel : null,
        });
      }
      await db.update(schema.calendarEntries)
        .set({ status: args.status === "programado" ? "Programado" : "Publicado" })
        .where(eq(schema.calendarEntries.code, args.code));
      ctx.invalidateQueries();
      return {
        ok: true,
        message: args.status === "programado"
          ? `Programación verificada registrada para el ${args.code}: ${args.whenLabel}.`
          : `Publicación verificada registrada para el ${args.code}: ${args.whenLabel}.`,
      };
    },
  }),

  registerPostMetrics: defineAction({
    description: "Muse registra métricas reales de insights de una publicación (alcance, guardados, compartidos, etc.). Solo datos verificados.",
    request: z.object({
      postCode: z.string().trim().min(1).max(20),
      title: z.string().trim().max(300).default(""),
      reach: z.number().int().min(0).nullable().default(null),
      views: z.number().int().min(0).nullable().default(null),
      likes: z.number().int().min(0).nullable().default(null),
      comments: z.number().int().min(0).nullable().default(null),
      shares: z.number().int().min(0).nullable().default(null),
      saves: z.number().int().min(0).nullable().default(null),
      profileVisits: z.number().int().min(0).nullable().default(null),
      followersGained: z.number().int().nullable().default(null),
      recordedAt: z.string().trim().min(1).max(120),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      await db.insert(schema.postMetrics).values(args);
      ctx.invalidateQueries();
      return { ok: true, message: `Métricas reales registradas para el ${args.postCode}.` };
    },
  }),

  registerAccountSnapshot: defineAction({
    description: "Muse registra una medición real de la cuenta (seguidores y publicaciones) con su fecha.",
    request: z.object({
      followers: z.number().int().min(0),
      postsCount: z.number().int().min(0).nullable().default(null),
      recordedAt: z.string().trim().min(1).max(120),
      note: z.string().max(300).default(""),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      await db.insert(schema.accountSnapshots).values(args);
      ctx.invalidateQueries();
      return { ok: true, message: "Medición de cuenta registrada." };
    },
  }),

  addResearchReport: defineAction({
    description: "Muse añade un informe de investigación de mercado separando datos observados de hipótesis.",
    request: z.object({
      title: z.string().trim().min(1).max(300),
      dateLabel: z.string().trim().min(1).max(120),
      keyFindings: z.string().max(6000).default(""),
      observed: z.string().max(12000).default(""),
      hypotheses: z.string().max(12000).default(""),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      await db.insert(schema.researchReports).values(args);
      ctx.invalidateQueries();
      return { ok: true, message: "Informe de investigación guardado." };
    },
  }),

  updateCalendarEntry: defineAction({
    description: "Muse actualiza el estado o tema de una entrada del calendario editorial.",
    request: z.object({
      code: z.string().trim().min(1).max(20),
      status: z.string().trim().min(1).max(60),
      title: z.string().trim().max(300).default(""),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.calendarEntries)
        .where(eq(schema.calendarEntries.code, args.code));
      if (!rows[0]) return { ok: false, message: "No existe esa entrada del calendario." };
      await db.update(schema.calendarEntries).set({
        status: args.status,
        ...(args.title ? { title: args.title } : {}),
      }).where(eq(schema.calendarEntries.code, args.code));
      ctx.invalidateQueries();
      return { ok: true, message: `Calendario ${args.code} actualizado a «${args.status}».` };
    },
  }),

  seedInitialData: defineAction({
    description: "Siembra una sola vez los datos reales de arranque (cuenta, carrusel 001 programado, calendario de 20 y banco de 35 temas) si el panel está vacío.",
    request: z.object({}),
    response: okResponse,
    async handler(ctx): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.topics).limit(1);
      if (existing.length > 0) return { ok: true, message: "El panel ya tenía datos; no se ha tocado nada." };

      await db.insert(schema.accountSnapshots).values({
        followers: 1823, postsCount: 11,
        recordedAt: "13 dic 2026 · 22:51 CET",
        note: "Última medición registrada de @alexeymbonafau.",
      });
      await db.insert(schema.posts).values({
        code: "001",
        title: "¿Cuántas series necesitas para crecer? La ciencia del volumen",
        format: "Carrusel", category: "Educación", status: "programado",
        hook: "Entrenas sin contar tus series. Por eso no creces.",
        objective: "Guardados y comentarios: que cada uno revise su volumen semanal por músculo.",
        caption: CAPTION_001, hashtags: HASHTAGS_001, sources: SOURCES_001,
        slidesText: "", slideCount: 6,
        scheduledAt: "Martes 15 dic 2026 · 19:00 CET",
        decisionNote: "Aprobado por Alexey el 14 dic 2026 (diapositiva 7 retirada a petición suya).",
        decidedAt: "2026-12-14",
      });
      for (const [week, dayLabel, code, title, category, status] of CALENDAR) {
        await db.insert(schema.calendarEntries).values({ week, dayLabel, code, title, category, status });
      }
      for (const [num, title, category, angle, hook, source, status] of TOPICS) {
        await db.insert(schema.topics).values({ num, title, category, angle, hook, source, status });
      }
      ctx.invalidateQueries();
      return { ok: true, message: "Datos reales sembrados: cuenta, carrusel 001, calendario (20) y banco de temas (35)." };
    },
  }),

  registerAgentStatus: defineAction({
    description: "Muse registra el estado, última ejecución y resumen de salida de un agente del sistema autónomo.",
    request: z.object({
      key: z.string().trim().min(1).max(40),
      status: z.string().trim().min(1).max(40),
      lastRunLabel: z.string().trim().max(120).default(""),
      lastSummary: z.string().max(1000).default(""),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.agents).where(eq(schema.agents.key, args.key));
      if (!rows[0]) return { ok: false, message: "No existe ese agente." };
      await db.update(schema.agents).set({
        status: args.status,
        ...(args.lastRunLabel ? { lastRunLabel: args.lastRunLabel } : {}),
        ...(args.lastSummary ? { lastSummary: args.lastSummary } : {}),
        updatedAt: new Date().toISOString(),
      }).where(eq(schema.agents.key, args.key));
      ctx.invalidateQueries();
      return { ok: true, message: `Estado de ${rows[0].name} actualizado.` };
    },
  }),

  registerAlert: defineAction({
    description: "Muse registra una alerta del sistema o una decisión pendiente de Alexey.",
    request: z.object({
      kind: z.enum(["alerta", "decision"]).default("alerta"),
      title: z.string().trim().min(1).max(300),
      body: z.string().max(1500).default(""),
      severity: z.enum(["alta", "media", "baja"]).default("media"),
      createdLabel: z.string().trim().max(120).default(""),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      await db.insert(schema.alerts).values({ ...args, status: "activa" });
      ctx.invalidateQueries();
      return { ok: true, message: args.kind === "decision" ? "Decisión pendiente registrada." : "Alerta registrada." };
    },
  }),

  resolveAlert: defineAction({
    description: "Marca una alerta o decisión como resuelta (Alexey desde el panel o Muse tras verificarlo).",
    request: z.object({
      id: z.number().int().positive(),
      resolvedLabel: z.string().trim().max(120).default(""),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.alerts).where(eq(schema.alerts.id, args.id));
      if (!rows[0]) return { ok: false, message: "Esa alerta ya no existe." };
      await db.update(schema.alerts).set({
        status: "resuelta",
        resolvedLabel: args.resolvedLabel || new Date().toISOString().slice(0, 10),
      }).where(eq(schema.alerts.id, args.id));
      ctx.invalidateQueries();
      return { ok: true, message: "Marcada como resuelta." };
    },
  }),

  registerExperimentResult: defineAction({
    description: "Muse registra el estado y resultado real de un experimento de crecimiento.",
    request: z.object({
      key: z.string().trim().min(1).max(60),
      status: z.string().trim().min(1).max(40),
      result: z.string().max(2000).default(""),
      recordedAt: z.string().trim().max(120).default(""),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.experiments).where(eq(schema.experiments.key, args.key));
      if (!rows[0]) return { ok: false, message: "No existe ese experimento." };
      await db.update(schema.experiments).set({
        status: args.status,
        ...(args.result ? { result: args.result } : {}),
        ...(args.recordedAt ? { recordedAt: args.recordedAt } : {}),
      }).where(eq(schema.experiments.key, args.key));
      ctx.invalidateQueries();
      return { ok: true, message: `Experimento ${args.key} actualizado.` };
    },
  }),

  addFaq: defineAction({
    description: "Muse añade una pregunta frecuente nueva a la base de comunidad (sin datos privados).",
    request: z.object({
      question: z.string().trim().min(1).max(300),
      answer: z.string().trim().min(1).max(1500),
      category: z.string().trim().max(60).default("General"),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      await db.insert(schema.faqs).values(args);
      ctx.invalidateQueries();
      return { ok: true, message: "Pregunta frecuente añadida." };
    },
  }),

  registerIncident: defineAction({
    description: "Muse registra un incidente o elemento de vigilancia de protección de marca (suplantación, estafa, spam).",
    request: z.object({
      kind: z.string().trim().max(40).default("vigilancia"),
      handle: z.string().trim().max(120).default(""),
      detail: z.string().trim().min(1).max(1500),
      status: z.string().trim().max(40).default("vigilancia"),
      dateLabel: z.string().trim().max(120).default(""),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      await db.insert(schema.incidents).values(args);
      ctx.invalidateQueries();
      return { ok: true, message: "Incidente de marca registrado." };
    },
  }),

  updateCommercialSummary: defineAction({
    description: "Muse actualiza el resumen comercial del Sponsorship Manager (registros CRM, colaboraciones activas, productos gratuitos, seguimientos).",
    request: z.object({
      crmRecords: z.number().int().min(0),
      activeCollabs: z.number().int().min(0),
      activeNames: z.string().max(300).default(""),
      freeProducts: z.number().int().min(0),
      nextFollowups: z.string().max(300).default(""),
      note: z.string().max(1500).default(""),
      updatedLabel: z.string().trim().min(1).max(120),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      await db.insert(schema.commercialSummary).values(args);
      ctx.invalidateQueries();
      return { ok: true, message: "Resumen comercial actualizado." };
    },
  }),

  registerAccountInsights: defineAction({
    description: "Muse registra cifras reales de insights de Instagram (30 días) y audiencia para el CEO y el media kit.",
    request: z.object({
      followers: z.number().int().min(0).nullable().default(null),
      views30d: z.number().int().min(0).nullable().default(null),
      viewers: z.number().int().min(0).nullable().default(null),
      interactions: z.number().int().min(0).nullable().default(null),
      profileVisits: z.number().int().min(0).nullable().default(null),
      netFollowers: z.number().int().nullable().default(null),
      audienceSpain: z.string().max(60).default(""),
      audienceAge: z.string().max(120).default(""),
      activeHours: z.string().max(60).default(""),
      recordedAt: z.string().trim().min(1).max(120),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      await db.insert(schema.accountInsights).values(args);
      ctx.invalidateQueries();
      return { ok: true, message: "Cifras reales de Instagram registradas." };
    },
  }),

  seedAutonomousData: defineAction({
    description: "Siembra una sola vez los datos reales del CEO Dashboard (agentes, decisiones, alertas, experimentos, FAQ, vigilancia, resumen comercial e insights del 14 dic 2026) en las tablas que estén vacías.",
    request: z.object({}),
    response: okResponse,
    async handler(ctx): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      const seeded: string[] = [];
      if ((await db.select().from(schema.agents).limit(1)).length === 0) {
        for (const a of AGENTS_SEED) await db.insert(schema.agents).values(a);
        seeded.push("9 agentes");
      }
      if ((await db.select().from(schema.alerts).limit(1)).length === 0) {
        for (const d of DECISIONS_SEED) await db.insert(schema.alerts).values({ ...d, status: "activa" });
        for (const a of ALERTS_SEED) await db.insert(schema.alerts).values({ ...a, status: "activa" });
        seeded.push("decisiones y alertas");
      }
      if ((await db.select().from(schema.experiments).limit(1)).length === 0) {
        for (const e of EXPERIMENTS_SEED) await db.insert(schema.experiments).values(e);
        seeded.push("5 experimentos");
      }
      if ((await db.select().from(schema.faqs).limit(1)).length === 0) {
        for (const f of FAQS_SEED) await db.insert(schema.faqs).values(f);
        seeded.push("5 FAQ");
      }
      if ((await db.select().from(schema.incidents).limit(1)).length === 0) {
        for (const i of INCIDENTS_SEED) await db.insert(schema.incidents).values(i);
        seeded.push("lista de vigilancia");
      }
      if ((await db.select().from(schema.commercialSummary).limit(1)).length === 0) {
        await db.insert(schema.commercialSummary).values(COMMERCIAL_SEED);
        seeded.push("resumen comercial");
      }
      if ((await db.select().from(schema.accountInsights).limit(1)).length === 0) {
        await db.insert(schema.accountInsights).values(INSIGHTS_SEED);
        seeded.push("insights 14 dic 2026");
      }
      ctx.invalidateQueries();
      return {
        ok: true,
        message: seeded.length
          ? `CEO Dashboard sembrado: ${seeded.join(", ")}.`
          : "El CEO Dashboard ya tenía datos; no se ha tocado nada.",
      };
    },
  }),

  syncCurrentPreviews: defineAction({
    description: "Sincroniza la vista previa exacta de las publicaciones producidas del 15–19 dic 2026 (descripción final sin Pack, hashtags, fuentes, versión TikTok y estado verificado) creando las que falten y actualizando las existentes sin degradar un estado publicado.",
    request: z.object({}),
    response: okResponse,
    async handler(ctx): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      let created = 0;
      let updated = 0;
      for (const seed of PREVIEW_SEED) {
        const rows = await db.select().from(schema.posts).where(eq(schema.posts.code, seed.code));
        const existing = rows[0];
        const values = {
          title: seed.title, format: seed.format, category: seed.category,
          hook: seed.hook, objective: seed.objective, caption: seed.caption,
          hashtags: seed.hashtags, sources: seed.sources, slidesText: seed.slidesText,
          slideCount: seed.slideCount, scheduledAt: seed.scheduledAt, sortAt: seed.sortAt,
          tiktokCaption: seed.tiktokCaption, tiktokStatus: seed.tiktokStatus,
          mediaNote: seed.mediaNote,
        };
        if (existing) {
          await db.update(schema.posts).set({
            ...values,
            status: existing.status === "publicado" ? "publicado" : (seed.status as typeof existing.status),
          }).where(eq(schema.posts.id, existing.id));
          updated += 1;
        } else {
          await db.insert(schema.posts).values({
            code: seed.code, ...values,
            status: seed.status as "programado" | "listo",
          });
          created += 1;
        }
      }
      // La FAQ de asesorías ya no promociona el Pack (regla 15 dic 2026).
      const faqRows = await db.select().from(schema.faqs);
      for (const faq of faqRows) {
        if (faq.answer.includes("PACK DARK MUSCLE")) {
          await db.update(schema.faqs).set({
            answer: "Todavía no ofrece asesorías ni dietas personalizadas. Publica educación general con fuentes: entrenamiento, nutrición y suplementación.",
          }).where(eq(schema.faqs.id, faq.id));
        }
      }
      ctx.invalidateQueries();
      return {
        ok: true,
        message: `Vistas previas sincronizadas: ${created} creadas, ${updated} actualizadas (descripción final sin Pack y estado verificado).`,
      };
    },
  }),

  upsertPostPreview: defineAction({
    description: "Muse registra o actualiza la vista previa completa de una publicación (carrusel, post, Reel o Stories) con descripción exacta, hashtags, fuentes, versión TikTok y estado verificado, para que Alexey la vea tal cual saldrá; después adjunta su media con attachPostMedia.",
    request: z.object({
      code: z.string().trim().min(1).max(20),
      title: z.string().trim().min(1).max(300),
      format: z.string().trim().max(40).default("Carrusel"),
      category: z.string().trim().max(60).default("Educación"),
      status: z.enum(["pendiente", "aprobado", "rechazado", "cambios", "programado", "publicado", "listo", "borrador"]).default("borrador"),
      hook: z.string().max(500).default(""),
      objective: z.string().max(500).default(""),
      caption: z.string().max(4000).default(""),
      hashtags: z.string().max(1000).default(""),
      sources: z.string().max(4000).default(""),
      slidesText: z.string().max(12000).default(""),
      slideCount: z.number().int().min(0).max(30).default(0),
      scheduledAt: z.string().trim().max(160).default(""),
      sortAt: z.string().trim().max(40).default(""),
      tiktokCaption: z.string().max(1000).default(""),
      tiktokStatus: z.string().max(500).default(""),
      mediaNote: z.string().max(500).default(""),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.posts).where(eq(schema.posts.code, args.code));
      const existing = rows[0];
      const { code, scheduledAt, ...rest } = args;
      if (existing) {
        await db.update(schema.posts).set({
          ...rest,
          scheduledAt: scheduledAt || existing.scheduledAt,
          status: existing.status === "publicado" && args.status !== "publicado" ? "publicado" : args.status,
        }).where(eq(schema.posts.id, existing.id));
        ctx.invalidateQueries();
        return { ok: true, message: `Vista previa de ${code} actualizada.` };
      }
      await db.insert(schema.posts).values({ code, ...rest, scheduledAt: scheduledAt || null });
      ctx.invalidateQueries();
      return { ok: true, message: `Vista previa de ${code} creada.` };
    },
  }),

  attachPostMedia: defineAction({
    description: "Muse adjunta un archivo final (imagen o vídeo, en base64) a la vista previa de una publicación, en su orden de salida; repetir con el mismo orden sustituye el archivo.",
    request: z.object({
      code: z.string().trim().min(1).max(20),
      kind: z.enum(["image", "video"]).default("image"),
      label: z.string().trim().max(120).default(""),
      sort: z.number().int().min(0).max(50).default(0),
      contentType: z.enum(["image/png", "image/jpeg", "image/webp", "video/mp4"]),
      dataBase64: z.string().min(1).max(24_000_000),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      const posts = await db.select().from(schema.posts).where(eq(schema.posts.code, args.code));
      if (!posts[0]) return { ok: false, message: `No existe la publicación ${args.code}: regístrala antes con upsertPostPreview.` };
      const ext = args.contentType === "video/mp4" ? "mp4"
        : args.contentType === "image/png" ? "png"
        : args.contentType === "image/webp" ? "webp" : "jpg";
      const key = `posts/${args.code}/${String(args.sort).padStart(2, "0")}.${ext}`;
      const bytes = Uint8Array.from(atob(args.dataBase64), (c) => c.charCodeAt(0));
      await ctx.blobs.put(key, bytes, { contentType: args.contentType });
      const existing = await db.select().from(schema.postMedia)
        .where(eq(schema.postMedia.postCode, args.code));
      const same = existing.find((m) => m.sort === args.sort && m.kind === args.kind);
      if (same) {
        await db.update(schema.postMedia).set({
          label: args.label, blobKey: key, contentType: args.contentType,
        }).where(eq(schema.postMedia.id, same.id));
      } else {
        await db.insert(schema.postMedia).values({
          postCode: args.code, kind: args.kind, label: args.label,
          sort: args.sort, blobKey: key, contentType: args.contentType,
        });
      }
      ctx.invalidateQueries();
      return { ok: true, message: `Media ${args.sort + 1} adjunta a ${args.code}.` };
    },
  }),

  applyPauseCorrections: defineAction({
    description: "Corrige los flecos de la pausa de envíos: el resumen comercial deja de anunciar seguimientos como si fueran a salir y las decisiones de pausa duplicadas se fusionan en una sola activa (oleada 1 en pausa, sin «Urgente»). Idempotente; no reactiva ningún envío ni toca cifras reales.",
    request: z.object({}),
    response: okResponse,
    async handler(ctx): Promise<z.infer<typeof okResponse>> {
      const db = ctx.db<typeof schema>();
      const done: string[] = [];

      // 1) Resumen comercial: reflejar la pausa conservando las cifras reales.
      const commercialRows = await db.select().from(schema.commercialSummary)
        .orderBy(desc(schema.commercialSummary.id)).limit(1);
      const commercial = commercialRows[0];
      if (commercial && !/pausa/i.test(commercial.nextFollowups)) {
        await db.insert(schema.commercialSummary).values({
          crmRecords: commercial.crmRecords,
          activeCollabs: commercial.activeCollabs,
          activeNames: commercial.activeNames,
          freeProducts: commercial.freeProducts,
          nextFollowups: "En pausa — sin envíos",
          note: `Envíos en pausa por orden de Alexey («De momento no envíes nada», 14 dic 2026): los seguimientos previstos para el ${commercial.nextFollowups} (Gorilla Wear y CrownX incluidos) no se enviarán y ninguno se ha enviado; quedan preparados hasta que Alexey reactive los envíos. ${commercial.note}`,
          updatedLabel: "15 dic 2026",
        });
        done.push("resumen comercial en pausa");
      }

      // 2) Una sola decisión activa de pausa; la oleada 1 queda «en pausa», nunca «Urgente».
      const alertRows = await db.select().from(schema.alerts).orderBy(asc(schema.alerts.id));
      const isPauseDecision = (a: (typeof alertRows)[number]) =>
        a.kind === "decision" && a.status === "activa" &&
        (/pausa/i.test(a.title) || /pausad/i.test(a.title));
      const pauseDecisions = alertRows.filter(isPauseDecision);
      const keeper = pauseDecisions[0];
      if (keeper) {
        await db.update(schema.alerts).set({
          title: "Oleada 1 de gifting en pausa — reactivar solo cuando Alexey lo decida",
          body: "Alexey pausó todos los envíos comerciales el 14 dic 2026 («De momento no envíes nada»). Las propuestas de la oleada 1 y los seguimientos (Gorilla Wear y CrownX incluidos) están preparados y guardados; ninguno se ha enviado y ningún agente contacta marcas hasta que Alexey reactive los envíos. La investigación, el registro y los informes continúan.",
          severity: "baja",
        }).where(eq(schema.alerts.id, keeper.id));
        for (const dup of pauseDecisions.slice(1)) {
          await db.update(schema.alerts).set({
            status: "resuelta",
            resolvedLabel: "15 dic 2026 · duplicada, fusionada en la decisión de pausa",
          }).where(eq(schema.alerts.id, dup.id));
        }
        if (pauseDecisions.length > 1) done.push(`${pauseDecisions.length - 1} decisión(es) de pausa duplicada(s) fusionada(s)`);
      }
      // Cualquier «OK en bloque» activo de la oleada 1 queda sustituido por la pausa.
      for (const a of alertRows) {
        if (a.kind === "decision" && a.status === "activa" && /oleada 1/i.test(a.title) && !/pausa/i.test(a.title)) {
          await db.update(schema.alerts).set({
            status: "resuelta",
            resolvedLabel: "15 dic 2026 · sustituida por la pausa de envíos",
          }).where(eq(schema.alerts.id, a.id));
          done.push("decisión «Urgente» de la oleada 1 retirada");
        }
      }

      ctx.invalidateQueries();
      return {
        ok: true,
        message: done.length
          ? `Flecos corregidos: ${done.join(", ")}. Ningún envío reactivado.`
          : "Sin flecos que corregir: el panel ya refleja la pausa con una sola decisión activa.",
      };
    },
  }),
} satisfies ActionsModule;
