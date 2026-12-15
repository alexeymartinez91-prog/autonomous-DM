import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import { api, type ApiResponse } from "./api";
import { BUNDLED_MEDIA, type BundledMedia } from "./preview-media";

type Panel = ApiResponse<typeof api, "getPanel">;
type Post = Panel["posts"][number];

const WEEK_TITLES: Record<number, string> = {
  1: "Fundamentos que se guardan",
  2: "Técnica y errores comunes",
  3: "Programación y nutrición práctica",
  4: "Mitos, recuperación y suplementación educativa",
};

const STATUS_LABEL: Record<string, string> = {
  pendiente: "Pendiente de aprobación",
  aprobado: "Aprobado — Muse lo programará en Instagram",
  rechazado: "Rechazado",
  cambios: "Cambios pedidos",
  programado: "Programado en Instagram — pendiente de publicar",
  publicado: "Publicado (verificado)",
  listo: "Listo — se publica en directo a su hora",
  borrador: "Borrador producido",
};

function postMedia(post: Post): BundledMedia[] {
  if (post.media.length > 0) {
    return post.media.map((m) => ({
      kind: m.kind === "video" ? "video" : "image",
      url: m.url,
      label: m.label || `${post.format} ${post.code}`,
    }));
  }
  return BUNDLED_MEDIA[post.code] ?? [];
}

function fmt(n: number | null | undefined): string {
  if (n == null) return "—";
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function Badge({ children, tone = "dim" }: { children: string; tone?: "red" | "dim" | "light" }) {
  const cls =
    tone === "red"
      ? "bg-[var(--accent)] text-white"
      : tone === "light"
        ? "bg-[var(--text)] text-black"
        : "bg-[var(--surface2)] text-[var(--dim)] border border-[var(--border)]";
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${cls}`}>
      {children}
    </span>
  );
}

function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mb-5">
      <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[var(--accent)]">{kicker}</p>
      <h2 className="display mt-1 text-3xl font-bold uppercase leading-none text-[var(--text)] sm:text-4xl">{title}</h2>
      {sub ? <p className="mt-2 max-w-2xl text-sm text-[var(--dim)]">{sub}</p> : null}
    </div>
  );
}

function Empty({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] px-5 py-10 text-center">
      <p className="display text-xl font-bold uppercase text-[var(--text)]">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-[var(--dim)]">{body}</p>
    </div>
  );
}

function MediaViewer({ post }: { post: Post }) {
  const media = postMedia(post);
  const [idx, setIdx] = useState(0);
  const isStory = post.format === "Stories" || post.format === "Reel";
  const aspect = isStory ? "aspect-[9/16]" : "aspect-[4/5]";
  if (media.length === 0) {
    if (post.slidesText.trim()) {
      const slides = post.slidesText.split(/\n\s*\n/).filter(Boolean);
      return (
        <ol className="space-y-2">
          {slides.map((t, i) => (
            <li key={i} className="rounded-[var(--radius)] bg-[var(--surface2)] p-4 text-sm text-[var(--text)]">
              <span className="mr-2 font-black text-[var(--accent)] num">{String(i + 1).padStart(2, "0")}</span>
              <span className="whitespace-pre-wrap">{t}</span>
            </li>
          ))}
        </ol>
      );
    }
    return <Empty title="Sin media adjunta todavía" body="Muse adjuntará aquí las imágenes o el vídeo finales en cuanto produzca la pieza." />;
  }
  const current = media[Math.min(idx, media.length - 1)] ?? media[0];
  if (!current) return null;
  const cover = media.find((m) => m.kind === "image")?.url;
  return (
    <div>
      <div className={`relative overflow-hidden rounded-[var(--radius)] bg-black ${isStory ? "mx-auto max-w-[320px]" : ""}`}>
        {current.kind === "video" ? (
          <video key={current.url} src={current.url} poster={cover} controls playsInline preload="none"
            aria-label={current.label} className={`${aspect} w-full object-cover`} />
        ) : (
          <img key={current.url} src={current.url} alt={`${current.label} — ${post.title}`}
            loading="lazy" className={`${aspect} w-full object-cover`} />
        )}
        {media.length > 1 ? (
          <span className="absolute right-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-bold text-white num">
            {idx + 1} / {media.length}
          </span>
        ) : null}
        <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
          {current.label}
        </span>
      </div>
      {media.length > 1 ? (
        <>
          <div className="mt-3 flex items-center justify-between gap-2">
            <button type="button" aria-label={`Anterior en ${post.format} ${post.code}`} disabled={idx === 0}
              onClick={() => setIdx(Math.max(0, idx - 1))}
              className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-bold text-[var(--text)] disabled:opacity-30">
              ← Anterior
            </button>
            <div className="flex gap-1.5" aria-hidden="true">
              {media.map((_, i) => (
                <span key={i} className={`h-1.5 w-4 rounded-full ${i === idx ? "bg-[var(--accent)]" : "bg-[var(--border)]"}`} />
              ))}
            </div>
            <button type="button" aria-label={`Siguiente en ${post.format} ${post.code}`} disabled={idx === media.length - 1}
              onClick={() => setIdx(Math.min(media.length - 1, idx + 1))}
              className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-bold text-[var(--text)] disabled:opacity-30">
              Siguiente →
            </button>
          </div>
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
            {media.map((m, i) => (
              <button key={`${m.url}-${i}`} type="button" onClick={() => setIdx(i)}
                aria-label={`Ver ${m.label} de ${post.format} ${post.code}`} aria-pressed={i === idx}
                className={`relative shrink-0 overflow-hidden rounded-lg border-2 ${i === idx ? "border-[var(--accent)]" : "border-transparent opacity-60"}`}>
                {m.kind === "video" ? (
                  <span className={`flex ${isStory ? "aspect-[9/16] w-12" : "aspect-[4/5] w-14"} items-center justify-center bg-black text-lg text-white`}>▶</span>
                ) : (
                  <img src={m.url} alt="" loading="lazy" className={`${isStory ? "aspect-[9/16] w-12" : "aspect-[4/5] w-14"} object-cover`} />
                )}
              </button>
            ))}
          </div>
        </>
      ) : null}
      {post.mediaNote ? <p className="mt-2 text-xs text-[var(--dim)]">{post.mediaNote}</p> : null}
    </div>
  );
}

function PostDetail({ post, onDecide, deciding }: {
  post: Post;
  onDecide?: (decision: "aprobado" | "rechazado" | "cambios", note: string) => void;
  deciding?: boolean;
}) {
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const copyCaption = async () => {
    try {
      await navigator.clipboard.writeText(`${post.caption}\n\n${post.hashtags}`.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { setCopied(false); }
  };
  return (
    <article className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]">
      <div className="grid gap-0 md:grid-cols-[minmax(0,380px)_1fr]">
        <div className="p-4 sm:p-5">
          <MediaViewer post={post} />
        </div>
        <div className="border-t border-[var(--border)] p-4 sm:p-6 md:border-l md:border-t-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="red">{`${post.format} ${post.code}`}</Badge>
            <Badge>{post.category}</Badge>
            <Badge tone={post.status === "programado" || post.status === "aprobado" ? "light" : "dim"}>
              {STATUS_LABEL[post.status] ?? post.status}
            </Badge>
          </div>
          <h3 className="display mt-3 text-2xl font-bold uppercase leading-tight text-[var(--text)]">{post.title}</h3>
          {post.hook ? (
            <p className="mt-3 border-l-4 border-[var(--accent)] pl-3 text-base font-semibold text-[var(--text)]">«{post.hook}»</p>
          ) : null}
          {post.objective ? <p className="mt-3 text-sm text-[var(--dim)]"><strong className="text-[var(--text)]">Objetivo:</strong> {post.objective}</p> : null}
          {post.scheduledAt ? (
            <p className="mt-3 text-sm font-bold text-[var(--text)]">🗓 Instagram: {post.scheduledAt}</p>
          ) : null}
          {post.publishedAt ? <p className="mt-3 text-sm font-bold text-[var(--text)]">Publicado: {post.publishedAt}</p> : null}
          {post.decisionNote ? (
            <p className="mt-3 rounded-lg bg-[var(--surface2)] p-3 text-sm text-[var(--dim)]">{post.decisionNote}</p>
          ) : null}

          {post.caption ? (
            <div className="mt-5 rounded-[var(--radius)] bg-[var(--surface2)] p-4">
              <p className="text-xs font-black uppercase tracking-widest text-[var(--dim)]">
                {post.format === "Stories" ? "Texto de cada Story" : "Descripción exacta que sale en Instagram"}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--text)]">
                <strong>alexeymbonafau</strong>{"  "}{post.caption}
              </p>
              {post.hashtags ? <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[var(--accent)]">{post.hashtags}</p> : null}
              <button type="button" onClick={copyCaption} aria-label={`Copiar descripción de ${post.format} ${post.code}`}
                className="mt-3 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-bold text-[var(--text)]">
                {copied ? "Copiado ✓" : "Copiar descripción"}
              </button>
            </div>
          ) : (
            <p className="mt-5 rounded-[var(--radius)] border border-dashed border-[var(--border)] p-4 text-sm text-[var(--dim)]">
              Descripción aún no registrada en el panel.
            </p>
          )}

          {post.slidesText.trim() && postMedia(post).length > 0 ? (
            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-black uppercase tracking-wide text-[var(--text)]">
                Guion / texto de las diapositivas
              </summary>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--dim)]">{post.slidesText}</p>
            </details>
          ) : null}

          {(post.tiktokStatus || post.tiktokCaption) ? (
            <div className="mt-4 rounded-[var(--radius)] border border-[var(--border)] p-4">
              <p className="text-xs font-black uppercase tracking-widest text-[var(--text)]">Versión TikTok</p>
              {post.tiktokStatus ? <p className="mt-1.5 text-sm font-semibold">{post.tiktokStatus}</p> : null}
              {post.tiktokCaption ? (
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--dim)]">{post.tiktokCaption}</p>
              ) : null}
            </div>
          ) : null}

          {post.sources ? (
            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-black uppercase tracking-wide text-[var(--text)]">
                Fuentes verificadas
              </summary>
              <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--dim)]">{post.sources}</p>
            </details>
          ) : null}

          {post.status === "pendiente" && onDecide ? (
            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <label htmlFor={`note-${post.id}`} className="text-sm font-bold text-[var(--text)]">
                Nota para Muse (opcional)
              </label>
              <textarea id={`note-${post.id}`} value={note} onChange={(e) => setNote(e.target.value)}
                rows={2} maxLength={1000} placeholder="Ej.: cambia el gancho, quita la última diapositiva…"
                className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-sm text-[var(--text)] placeholder:text-[var(--dim)]" />
              <div className="mt-3 grid grid-cols-3 gap-2">
                <button type="button" disabled={deciding} onClick={() => onDecide("aprobado", note)}
                  className="rounded-full bg-[var(--accent)] px-3 py-3 text-sm font-black uppercase text-white disabled:opacity-50">
                  Aprobar
                </button>
                <button type="button" disabled={deciding} onClick={() => onDecide("cambios", note)}
                  className="rounded-full bg-[var(--text)] px-3 py-3 text-sm font-black uppercase text-black disabled:opacity-50">
                  Cambios
                </button>
                <button type="button" disabled={deciding} onClick={() => onDecide("rechazado", note)}
                  className="rounded-full border border-[var(--border)] px-3 py-3 text-sm font-black uppercase text-[var(--text)] disabled:opacity-50">
                  Rechazar
                </button>
              </div>
              <p className="mt-2 text-xs text-[var(--dim)]">
                Tu decisión queda guardada con fecha. Con tu aprobación general, Muse publica directo; esto solo espera si Muse lo marca para tu revisión.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}


function MediaKitCopy({ data }: { data: Panel }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const i = data.insights;
    const text = [
      `DARK MUSCLE — ${data.account.handle}`,
      `Bodybuilding educativo faceless: hipertrofia, técnica, nutrición y suplementación con fuentes.`,
      i ? `Seguidores: ${fmt(i.followers)} · Visualizaciones 30 días: ${fmt(i.views30d)} · Espectadores: ${fmt(i.viewers)} · Interacciones: ${fmt(i.interactions)} · Visitas al perfil: ${fmt(i.profileVisits)} (medido el ${i.recordedAt})` : "",
      i ? `Audiencia: España ${i.audienceSpain} · ${i.audienceAge} · horas activas ${i.activeHours}` : "",
      `Formatos: carruseles educativos diarios, Reels faceless, publicaciones y Stories.`,
      data.commercial?.activeNames ? `Colaboraciones activas: ${data.commercial.activeNames}.` : "",
      `Contacto comercial: DM de Instagram ${data.account.handle}`,
    ].filter(Boolean).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { setCopied(false); }
  };
  return (
    <button type="button" onClick={copy}
      className="shrink-0 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-black uppercase text-white">
      {copied ? "Copiado ✓" : "Copiar media kit"}
    </button>
  );
}

const TABS = [
  { id: "ceo", label: "CEO" },
  { id: "agentes", label: "Agentes" },
  { id: "pendientes", label: "Pendientes" },
  { id: "programados", label: "Publicaciones" },
  { id: "calendario", label: "Calendario" },
  { id: "temas", label: "Banco de temas" },
  { id: "crecimiento", label: "Crecimiento" },
  { id: "investigacion", label: "Investigación" },
  { id: "comunidad", label: "Comunidad" },
  { id: "comercial", label: "Comercial" },
  { id: "proteccion", label: "Protección" },
  { id: "sistema", label: "Sistema" },
] as const;

const INTEGRATIONS: Array<[string, string, boolean]> = [
  ["Instagram", "Conectado — publicación y programación con tu tarjeta de aprobación por acción.", true],
  ["Instagram Messages", "Conectado — DMs y comentarios bajo revisión cada 3 h.", true],
  ["Gmail", "NO conectado — el email comercial espera; se trabaja con formularios y DMs.", false],
  ["Supabase (DARK MUSCLE)", "NO conectado — no hace falta hoy; el estado vive en este panel y en los registros del sistema.", false],
  ["Webhooks de Meta", "No disponibles en este entorno — sustituto: revisión cada 3 h + alertas locales.", false],
];

const AUTOMATIONS: Array<[string, string]> = [
  ["CEO Orchestrator", "Diario 06:45 · cierre semanal domingo"],
  ["Producción de contenido", "Diario 07:44"],
  ["Stories", "08:30 · 17:30 · 20:30 (publicación en directo, sin programación)"],
  ["Community AI", "Revisión cada 3 h"],
  ["Verificación de publicación", "Diario 19:25"],
  ["Brand Protection AI", "Diario 21:30"],
  ["Reels AI", "Dom · mar · jue 16:00"],
  ["Analytics AI", "Lunes"],
  ["Opportunity AI", "Lun · jue"],
  ["Sponsorship AI", "Mar · jue"],
  ["Growth AI", "Mié · vie"],
];

const MISSING_FOR_AUTONOMY = [
  "Conectar Gmail para la captación comercial por email.",
  "Supabase (opcional): solo si el sistema necesita base de datos externa; hoy no hace falta.",
  "Webhooks de Meta: requieren una app con endpoint público; mientras, revisión cada 3 h.",
  "Aprobación por acción en Instagram: cada publicación/envío muestra tu tarjeta de aprobación.",
  "Datos de Decathlon Factory: fecha de nacimiento exacta y teléfono para su formulario.",
];
type TabId = (typeof TABS)[number]["id"];

export function App() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<TabId>("ceo");
  const [notice, setNotice] = useState("");
  const [topicQuery, setTopicQuery] = useState("");
  const [topicCat, setTopicCat] = useState("Todas");
  const [postFilter, setPostFilter] = useState("Todas");

  const panel = useQuery({ queryKey: ["panel"], queryFn: () => api.getPanel({}) });
  const decide = useMutation({
    mutationFn: (args: { postId: number; decision: "aprobado" | "rechazado" | "cambios"; note: string }) =>
      api.decidePost(args),
    onSuccess: (r) => {
      setNotice(r.message);
      void queryClient.invalidateQueries({ queryKey: ["panel"] });
    },
    onError: () => setNotice("No se pudo guardar la decisión. Inténtalo otra vez."),
  });

  const resolve = useMutation({
    mutationFn: (id: number) => api.resolveAlert({ id, resolvedLabel: "" }),
    onSuccess: (r) => {
      setNotice(r.message);
      void queryClient.invalidateQueries({ queryKey: ["panel"] });
    },
    onError: () => setNotice("No se pudo marcar como resuelta. Inténtalo otra vez."),
  });

  const data = panel.data;
  const pending = useMemo(() => data?.posts.filter((p) => p.status === "pendiente") ?? [], [data]);
  const decided = useMemo(
    () => data?.posts.filter((p) => ["aprobado", "rechazado", "cambios"].includes(p.status)) ?? [],
    [data],
  );
  const scheduled = useMemo(
    () => data?.posts.filter((p) => p.status === "programado" || p.status === "publicado") ?? [],
    [data],
  );
  const allPosts = useMemo(
    () => [...(data?.posts ?? [])].sort((a, b) =>
      (a.sortAt || "9999").localeCompare(b.sortAt || "9999") || a.id - b.id),
    [data],
  );
  const visiblePosts = useMemo(() => allPosts.filter((p) => {
    if (postFilter === "Todas") return true;
    if (postFilter === "TikTok") return Boolean(p.tiktokCaption || p.tiktokStatus);
    return p.format === postFilter;
  }), [allPosts, postFilter]);
  const nextPost = allPosts.find((p) => p.status === "programado") ?? null;
  const activeAlerts = useMemo(() => data?.alerts.filter((a) => a.kind === "alerta" && a.status === "activa") ?? [], [data]);
  const pendingDecisions = useMemo(() => data?.alerts.filter((a) => a.kind === "decision" && a.status === "activa") ?? [], [data]);

  const topicCats = useMemo(
    () => ["Todas", ...Array.from(new Set((data?.topics ?? []).map((t) => t.category)))],
    [data],
  );
  const filteredTopics = useMemo(() => {
    const q = topicQuery.trim().toLowerCase();
    return (data?.topics ?? []).filter(
      (t) =>
        (topicCat === "Todas" || t.category === topicCat) &&
        (!q || `${t.title} ${t.hook} ${t.angle}`.toLowerCase().includes(q)),
    );
  }, [data, topicQuery, topicCat]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />

      {/* Cabecera editorial */}
      <header className="border-b border-[var(--border)] px-4 pb-5 pt-6 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[var(--accent)]">
            DARK MUSCLE AUTONOMOUS · CEO Dashboard
          </p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h1 className="display text-4xl font-bold uppercase leading-[0.95] sm:text-6xl">
              Tu equipo autónomo<br />de marca<span className="text-[var(--accent)]">.</span>
            </h1>
            <div className="text-left sm:text-right">
              <p className="display num text-5xl font-bold leading-none sm:text-6xl">{fmt(data?.insights?.followers ?? data?.account.followers)}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[var(--dim)]">
                seguidores · {data?.account.handle ?? "@alexeymbonafau"}
              </p>
              {(data?.insights?.recordedAt ?? data?.account.recordedAt) ? (
                <p className="text-xs text-[var(--dim)]">Medido el {data.insights?.recordedAt ?? data.account.recordedAt}</p>
              ) : null}
            </div>
          </div>
          <p className="mt-3 max-w-2xl text-sm text-[var(--dim)]">
            Ocho agentes trabajando a diario: contenido, Reels, crecimiento, comunidad, patrocinios,
            analítica, protección de marca y oportunidades. Tú apruebas lo importante; el resto avanza solo.
          </p>
        </div>
      </header>

      {/* Navegación */}
      <nav aria-label="Secciones del panel" className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur">
        <div className="no-scrollbar mx-auto flex max-w-6xl flex-nowrap gap-1 overflow-x-auto px-2 py-1.5 sm:px-8">
          {TABS.map((t) => (
            <button key={t.id} type="button" onClick={() => setTab(t.id)} aria-pressed={tab === t.id}
              className={`min-h-9 shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-black uppercase tracking-wide sm:text-sm ${
                tab === t.id ? "bg-[var(--accent)] text-white" : "text-[var(--dim)]"
              }`}>
              {t.label}
              {t.id === "pendientes" && pending.length > 0 ? ` (${pending.length})` : ""}
              {t.id === "ceo" && pendingDecisions.length > 0 ? ` (${pendingDecisions.length})` : ""}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-6 pb-16 sm:px-8">
        {notice ? (
          <div role="status" className="mb-5 flex items-start justify-between gap-3 rounded-[var(--radius)] border border-[var(--accent-dark)] bg-[#1d0a0c] p-4 text-sm font-semibold">
            <span>{notice}</span>
            <button type="button" aria-label="Cerrar aviso" onClick={() => setNotice("")} className="font-black text-[var(--dim)]">✕</button>
          </div>
        ) : null}

        {panel.isPending ? <p className="py-16 text-center text-sm text-[var(--dim)]">Cargando tu panel…</p> : null}
        {panel.error ? (
          <Empty title="No se pudo cargar el panel" body="Vuelve a abrirlo en unos segundos. Tus datos siguen guardados." />
        ) : null}

        {data && tab === "ceo" ? (
          <section>
            <div className="mb-5 flex flex-wrap items-center gap-3 rounded-[var(--radius)] border border-[var(--accent-dark)] bg-[#1d0a0c] p-4 sm:p-5">
              <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-[var(--accent)]" />
              </span>
              <p className="min-w-0 flex-1 text-sm font-semibold">
                Sistema operativo: {data.agents.length} agentes en plantilla
                {pendingDecisions.length ? ` · ${pendingDecisions.length} decisiones esperan tu OK` : " · sin decisiones pendientes"}
                {activeAlerts.length ? ` · ${activeAlerts.length} alertas activas` : " · sin alertas"}.
              </p>
              <button type="button" onClick={() => setTab("agentes")}
                className="rounded-full bg-[var(--text)] px-4 py-2 text-sm font-black uppercase text-black">
                Ver agentes
              </button>
            </div>

            <SectionTitle kicker={`Instagram real · ${data.insights?.recordedAt ?? "sin medición"}`} title="La cuenta en cifras"
              sub="Cifras reales de los insights de Instagram (últimos 30 días). Nada estimado." />
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
              {[
                { n: fmt(data.insights?.followers ?? data.account.followers), l: "Seguidores", s: data.insights?.netFollowers != null ? `Neto ${data.insights.netFollowers > 0 ? "+" : ""}${data.insights.netFollowers} en 30 días` : "" },
                { n: fmt(data.insights?.views30d), l: "Visualizaciones · 30 días", s: data.insights?.viewers != null ? `${fmt(data.insights.viewers)} espectadores` : "" },
                { n: fmt(data.insights?.interactions), l: "Interacciones · 30 días", s: "" },
                { n: fmt(data.insights?.profileVisits), l: "Visitas al perfil · 30 días", s: "" },
                { n: String(pending.length), l: "Borradores pendientes", s: pending.length ? "Esperan tu decisión" : "Nada esperando" },
                { n: String(scheduled.filter((x) => x.status === "programado").length), l: "Programados", s: "Confirmados en Instagram" },
              ].map((c) => (
                <div key={c.l} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                  <p className="display num text-4xl font-bold leading-none sm:text-5xl">{c.n}</p>
                  <p className="mt-2 text-xs font-black uppercase tracking-widest">{c.l}</p>
                  {c.s ? <p className="mt-0.5 text-xs text-[var(--dim)]">{c.s}</p> : null}
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
              <div>
                <SectionTitle kicker="Próxima publicación" title={nextPost ? `${nextPost.format} ${nextPost.code}` : "Sin programar"} />
                {nextPost ? (
                  <div className="flex gap-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                    {postMedia(nextPost).find((m) => m.kind === "image") ? (
                      <img src={postMedia(nextPost).find((m) => m.kind === "image")?.url} alt={`Portada de ${nextPost.format} ${nextPost.code}`} className="aspect-[4/5] w-24 shrink-0 rounded-lg object-cover sm:w-32" />
                    ) : null}
                    <div className="min-w-0">
                      <Badge tone="red">Programado — pendiente de publicar</Badge>
                      <h3 className="display mt-2 text-xl font-bold uppercase leading-tight sm:text-2xl">{nextPost.title}</h3>
                      <p className="mt-1 text-sm font-bold">🗓 {nextPost.scheduledAt}</p>
                      {nextPost.slideCount > 1 ? <p className="mt-1 text-sm text-[var(--dim)]">{nextPost.slideCount} piezas</p> : null}
                      <button type="button" onClick={() => setTab("programados")}
                        className="mt-3 rounded-full bg-[var(--text)] px-4 py-2 text-sm font-black uppercase text-black">
                        Verla tal cual sale
                      </button>
                    </div>
                  </div>
                ) : (
                  <Empty title="Nada programado" body="Cuando un borrador quede programado y verificado en Instagram, aparecerá aquí con su fecha." />
                )}

                <div className="mt-8">
                  <SectionTitle kicker="Decisiones pendientes" title="Necesitan tu OK"
                    sub="Lo único que el sistema no hace sin ti: contratos, envíos comerciales en bloque y activaciones en la app." />
                  {pendingDecisions.length === 0 ? (
                    <Empty title="Sin decisiones pendientes" body="Cuando un agente necesite tu OK, aparecerá aquí." />
                  ) : (
                    <div className="space-y-3">
                      {pendingDecisions.map((d) => (
                        <article key={d.id} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge tone={d.severity === "alta" ? "red" : "dim"}>{d.severity === "alta" ? "Urgente" : "Decisión"}</Badge>
                            {d.createdLabel ? <span className="text-xs text-[var(--dim)]">{d.createdLabel}</span> : null}
                          </div>
                          <h3 className="mt-2 text-base font-bold leading-snug sm:text-lg">{d.title}</h3>
                          {d.body ? <p className="mt-1 text-sm text-[var(--dim)]">{d.body}</p> : null}
                          <button type="button" disabled={resolve.isPending} onClick={() => resolve.mutate(d.id)}
                            className="mt-3 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-bold disabled:opacity-50">
                            Marcar resuelta
                          </button>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <aside className="space-y-4">
                <div className="rounded-[var(--radius)] bg-[var(--accent-dark)] p-5">
                  <p className="text-[11px] font-black uppercase tracking-[0.22em] text-white/70">Cadencia de publicación</p>
                  <p className="display mt-1 text-3xl font-bold uppercase leading-none text-white">A diario</p>
                  <p className="mt-2 text-sm text-white/85">
                    1 carrusel educativo/día (19:00) · 3 Reels/semana (lun · mié · vie 13:00) ·
                    2 publicaciones/semana (mar · sáb 13:00) · Stories 08:30 / 17:30 / 20:30.
                  </p>
                </div>
                <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
                  <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[var(--accent)]">Alertas activas</p>
                  {activeAlerts.length === 0 ? (
                    <p className="mt-2 text-sm text-[var(--dim)]">Sin alertas. El sistema respira.</p>
                  ) : (
                    <ul className="mt-3 space-y-3">
                      {activeAlerts.map((a) => (
                        <li key={a.id} className="border-t border-[var(--border)] pt-3 first:border-t-0 first:pt-0">
                          <p className="text-sm font-bold">{a.title}</p>
                          {a.body ? <p className="mt-0.5 text-sm text-[var(--dim)]">{a.body}</p> : null}
                          <button type="button" disabled={resolve.isPending} onClick={() => resolve.mutate(a.id)}
                            className="mt-1.5 text-xs font-black uppercase tracking-wide text-[var(--accent)] disabled:opacity-50">
                            Marcar resuelta
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  <button type="button" onClick={() => setTab("pendientes")}
                    className="mt-4 w-full rounded-full bg-[var(--accent)] px-4 py-3 text-sm font-black uppercase text-white">
                    {pending.length ? `Revisar ${pending.length} borrador${pending.length > 1 ? "es" : ""}` : "Ir a pendientes"}
                  </button>
                </div>
                <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
                  <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[var(--accent)]">Comercial en un vistazo</p>
                  {data.commercial ? (
                    <dl className="mt-3 space-y-2 text-sm">
                      <div className="flex justify-between"><dt className="text-[var(--dim)]">Registros en el CRM</dt><dd className="font-bold num">{data.commercial.crmRecords}</dd></div>
                      <div className="flex justify-between"><dt className="text-[var(--dim)]">Colaboraciones activas</dt><dd className="font-bold num">{data.commercial.activeCollabs}</dd></div>
                      <div className="flex justify-between"><dt className="text-[var(--dim)]">Productos gratuitos</dt><dd className="font-bold num">{data.commercial.freeProducts}</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-[var(--dim)]">Próximos seguimientos</dt><dd className="text-right font-bold">{data.commercial.nextFollowups}</dd></div>
                    </dl>
                  ) : <p className="mt-2 text-sm text-[var(--dim)]">Sin resumen comercial registrado.</p>}
                  <button type="button" onClick={() => setTab("comercial")}
                    className="mt-4 w-full rounded-full border border-[var(--border)] px-4 py-2.5 text-sm font-black uppercase">
                    Ver comercial y media kit
                  </button>
                </div>
              </aside>
            </div>
          </section>
        ) : null}

        {data && tab === "pendientes" ? (
          <section>
            <SectionTitle kicker="Tu decisión manda" title="Pendientes de aprobación"
              sub="Revisa diapositivas, descripción y fuentes. Aprueba, pide cambios o rechaza: queda registrado con fecha y tu nota." />
            {pending.length === 0 ? (
              <Empty title="Nada pendiente ahora mismo"
                body="Con tu aprobación general, las publicaciones salen directas. Aquí solo aparecerá lo que Muse marque para tu revisión antes de publicar." />
            ) : (
              <div className="space-y-6">
                {pending.map((p) => (
                  <PostDetail key={p.id} post={p} deciding={decide.isPending}
                    onDecide={(decision, note) => decide.mutate({ postId: p.id, decision, note })} />
                ))}
              </div>
            )}
            {decided.length > 0 ? (
              <div className="mt-10">
                <SectionTitle kicker="Historial" title="Decisiones registradas" />
                <div className="space-y-6">
                  {decided.map((p) => <PostDetail key={p.id} post={p} />)}
                </div>
              </div>
            ) : null}
            {allPosts.length > 0 ? (
              <div className="mt-10">
                <SectionTitle kicker="Todas las piezas" title="Verlas tal cual salen"
                  sub="Carruseles, posts, Reel y Stories con su media final, descripción exacta y versión TikTok." />
                <button type="button" onClick={() => setTab("programados")}
                  className="rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-black uppercase text-white">
                  Ver las {allPosts.length} publicaciones
                </button>
              </div>
            ) : null}
          </section>
        ) : null}

        {data && tab === "calendario" ? (
          <section>
            <SectionTitle kicker="Calendario editorial" title="4 semanas · 20 carruseles"
              sub="Publicación propuesta lunes, martes, jueves, viernes y domingo. Si un borrador no está aprobado, ese día no se publica: nunca se rellena con contenido sin revisar." />
            {[1, 2, 3, 4].map((week) => (
              <div key={week} className="mb-8">
                <div className="mb-3 flex flex-wrap items-baseline gap-3">
                  <span className="display text-2xl font-bold uppercase text-[var(--accent)]">Semana {week}</span>
                  <span className="text-sm font-semibold text-[var(--dim)]">{WEEK_TITLES[week]}</span>
                </div>
                <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)]">
                  {data.calendar.filter((c) => c.week === week).map((c, i) => (
                    <div key={c.id} className={`flex items-center gap-3 bg-[var(--surface)] px-4 py-3.5 sm:gap-4 sm:px-5 ${i > 0 ? "border-t border-[var(--border)]" : ""}`}>
                      <span className="display w-10 shrink-0 text-lg font-bold uppercase">{c.dayLabel}</span>
                      <span className="num shrink-0 text-sm font-black text-[var(--accent)]">{c.code}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold leading-snug sm:text-base">{c.title}</span>
                        <span className="text-xs text-[var(--dim)]">{c.category}</span>
                      </span>
                      <Badge tone={c.status === "Programado" || c.status === "Publicado" ? "red" : "dim"}>{c.status}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <p className="text-sm text-[var(--dim)]">
              Producción diaria de borradores de lunes a viernes · analítica cada lunes con la semana anterior ·
              los temas pueden intercambiarse según tendencias, con el registro anti-repetición mandando.
            </p>
          </section>
        ) : null}

        {data && tab === "programados" ? (
          <section>
            <SectionTitle kicker="Vista previa exacta" title={`Publicaciones · ${allPosts.length}`}
              sub="Todas las piezas producidas, en orden de salida: media final, descripción exacta, hashtags, fuentes y versión TikTok. «Programado» solo donde Instagram lo confirmó; TikTok y Stories dicen su estado real, sin inventar confirmaciones." />
            <div className="no-scrollbar mb-5 flex gap-1.5 overflow-x-auto pb-1" role="group" aria-label="Filtrar publicaciones">
              {["Todas", "Carrusel", "Post", "Reel", "Stories", "TikTok"].map((f) => (
                <button key={f} type="button" onClick={() => setPostFilter(f)} aria-pressed={postFilter === f}
                  className={`min-h-9 shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-black uppercase ${
                    postFilter === f ? "bg-[var(--text)] text-black" : "border border-[var(--border)] text-[var(--dim)]"
                  }`}>
                  {f === "Carrusel" ? "Carruseles" : f === "Post" ? "Posts" : f === "Reel" ? "Reels" : f}
                  {f === "Todas" ? ` (${allPosts.length})` : ""}
                </button>
              ))}
            </div>
            {visiblePosts.length === 0 ? (
              <Empty title="Sin piezas en este filtro" body="Cuando Muse produzca una pieza de este tipo, aparecerá aquí con su vista previa completa." />
            ) : (
              <div className="space-y-6">
                {visiblePosts.map((p) => <PostDetail key={p.id} post={p} />)}
              </div>
            )}
          </section>
        ) : null}

        {data && tab === "investigacion" ? (
          <section>
            <SectionTitle kicker="Inteligencia de mercado" title="Investigación"
              sub="Creadores que crecen, ganchos que funcionan, formatos y mitos de la audiencia. Patrones, nunca copias. Datos observados separados de hipótesis; visualizaciones no es engagement." />
            {data.reports.length === 0 ? (
              <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-6">
                <Badge tone="red">Primera investigación en curso</Badge>
                <h3 className="display mt-3 text-2xl font-bold uppercase">El primer informe está en marcha</h3>
                <p className="mt-2 max-w-2xl text-sm text-[var(--dim)]">
                  Cuando Muse cierre la primera investigación de mercado, el informe aparecerá aquí con fecha,
                  hallazgos clave y la separación entre lo observado y lo que es hipótesis por comprobar.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-[var(--surface2)] p-4">
                    <p className="text-xs font-black uppercase tracking-widest text-[var(--text)]">Datos observados</p>
                    <p className="mt-1 text-sm text-[var(--dim)]">Lo medido: guardados, compartidos, comentarios y formatos de publicaciones reales.</p>
                  </div>
                  <div className="rounded-lg bg-[var(--surface2)] p-4">
                    <p className="text-xs font-black uppercase tracking-widest text-[var(--text)]">Hipótesis</p>
                    <p className="mt-1 text-sm text-[var(--dim)]">Lo que creemos que funcionará en tu cuenta, pendiente de comprobar con tus propios datos.</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {data.reports.map((r) => (
                  <article key={r.id} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                    <Badge>{r.dateLabel}</Badge>
                    <h3 className="display mt-2 text-2xl font-bold uppercase">{r.title}</h3>
                    {r.keyFindings ? <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed">{r.keyFindings}</p> : null}
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-lg bg-[var(--surface2)] p-4">
                        <p className="text-xs font-black uppercase tracking-widest">Datos observados</p>
                        <p className="mt-1 whitespace-pre-wrap text-sm text-[var(--dim)]">{r.observed || "—"}</p>
                      </div>
                      <div className="rounded-lg bg-[var(--surface2)] p-4">
                        <p className="text-xs font-black uppercase tracking-widest">Hipótesis</p>
                        <p className="mt-1 whitespace-pre-wrap text-sm text-[var(--dim)]">{r.hypotheses || "—"}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        ) : null}

        {data && tab === "crecimiento" ? (
          <section>
            <SectionTitle kicker="Analítica y aprendizaje" title="Crecimiento"
              sub="Solo métricas reales registradas desde los insights de Instagram. Lo que aún no existe, se dice: no se rellena." />
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                <p className="display num text-4xl font-bold leading-none">{fmt(data.account.followers)}</p>
                <p className="mt-2 text-xs font-black uppercase tracking-widest">Seguidores</p>
                <p className="text-xs text-[var(--dim)]">{data.account.recordedAt ?? ""}</p>
              </div>
              <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                <p className="display num text-4xl font-bold leading-none">{fmt(data.account.postsCount)}</p>
                <p className="mt-2 text-xs font-black uppercase tracking-widest">Publicaciones</p>
                <p className="text-xs text-[var(--dim)]">En la cuenta</p>
              </div>
              <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                <p className="display num text-4xl font-bold leading-none">{scheduled.filter((p) => p.status === "programado").length}</p>
                <p className="mt-2 text-xs font-black uppercase tracking-widest">Programados</p>
                <p className="text-xs text-[var(--dim)]">Pendientes de publicar</p>
              </div>
              <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                <p className="display num text-4xl font-bold leading-none">{data.metrics.length}</p>
                <p className="mt-2 text-xs font-black uppercase tracking-widest">Mediciones</p>
                <p className="text-xs text-[var(--dim)]">De rendimiento registradas</p>
              </div>
            </div>

            {data.snapshots.length > 1 ? (
              <div className="mt-6 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-xs font-black uppercase tracking-widest">Evolución de seguidores</p>
                <div className="mt-4 flex h-36 items-end gap-2">
                  {data.snapshots.map((s) => {
                    const max = Math.max(...data.snapshots.map((x) => x.followers), 1);
                    return (
                      <div key={s.id} className="flex flex-1 flex-col items-center gap-1">
                        <span className="num text-xs font-bold">{fmt(s.followers)}</span>
                        <div className="w-full rounded-t bg-[var(--accent)]" style={{ height: `${Math.max(6, (s.followers / max) * 100)}px` }} />
                        <span className="text-center text-[10px] leading-tight text-[var(--dim)]">{s.recordedAt}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <div className="mt-6">
              {data.metrics.length === 0 ? (
                <Empty title="Sin datos aún"
                  body="Se completará tras la primera publicación. Tras cada publicación verificada, Muse registrará aquí alcance, guardados, compartidos, comentarios, visitas al perfil y seguidores obtenidos, tal como los dé Instagram." />
              ) : (
                <div className="space-y-3">
                  {data.metrics.map((m) => (
                    <article key={m.id} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="display text-xl font-bold uppercase">{m.postCode}{m.title ? ` · ${m.title}` : ""}</h3>
                        <span className="text-xs text-[var(--dim)]">Registrado: {m.recordedAt}</span>
                      </div>
                      <dl className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                        {([
                          ["Alcance", m.reach], ["Visualizaciones", m.views], ["Me gusta", m.likes],
                          ["Comentarios", m.comments], ["Compartidos", m.shares], ["Guardados", m.saves],
                          ["Visitas perfil", m.profileVisits], ["Seguidores +", m.followersGained],
                        ] as Array<[string, number | null]>).map(([label, value]) => (
                          <div key={label}>
                            <dd className="display num text-2xl font-bold">{fmt(value)}</dd>
                            <dt className="text-[11px] font-bold uppercase tracking-wide text-[var(--dim)]">{label}</dt>
                          </div>
                        ))}
                      </dl>
                    </article>
                  ))}
                </div>
              )}
            </div>
            <p className="mt-5 text-sm text-[var(--dim)]">
              Cada lunes, informe de la semana anterior: qué temas y formatos guardan y comparten más,
              y qué se ajusta en la siguiente. Guardados y compartidos mandan sobre visualizaciones.
            </p>

            <div className="mt-10">
              <SectionTitle kicker="Growth AI" title="Experimentos"
                sub="Hipótesis en prueba con datos reales. Sin lectura todavía = se dice pendiente, no se inventa el resultado." />
              {data.experiments.length === 0 ? (
                <Empty title="Sin experimentos registrados" body="Growth AI registrará aquí cada prueba con su hipótesis y su métrica." />
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {data.experiments.map((e) => (
                    <article key={e.id} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={e.status === "en curso" ? "red" : "dim"}>{e.status}</Badge>
                        <span className="text-xs font-bold text-[var(--dim)]">{e.key}</span>
                      </div>
                      <h3 className="display mt-2 text-xl font-bold uppercase leading-tight">{e.title}</h3>
                      <p className="mt-2 text-sm text-[var(--dim)]"><strong className="text-[var(--text)]">Hipótesis:</strong> {e.hypothesis}</p>
                      <p className="mt-1 text-sm text-[var(--dim)]"><strong className="text-[var(--text)]">Métrica:</strong> {e.metric}</p>
                      {e.startLabel ? <p className="mt-1 text-sm font-bold">{e.startLabel}</p> : null}
                      {e.result ? (
                        <p className="mt-3 rounded-lg bg-[var(--surface2)] p-3 text-sm">
                          <strong>Resultado{e.recordedAt ? ` (${e.recordedAt})` : ""}:</strong> {e.result}
                        </p>
                      ) : null}
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        ) : null}

        {data && tab === "temas" ? (
          <section>
            <SectionTitle kicker="Registro anti-repetición" title={`Banco de temas · ${data.topics.length}`}
              sub="Cada tema entra con fuente fiable antes de producirse. Un tema producido no se repite: solo puede volver con ángulo nuevo tras 90 días." />
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="sr-only" htmlFor="topic-search">Buscar tema</label>
              <input id="topic-search" value={topicQuery} onChange={(e) => setTopicQuery(e.target.value)}
                placeholder="Buscar tema, gancho…" type="search"
                className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--dim)] sm:max-w-xs" />
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
                {topicCats.map((c) => (
                  <button key={c} type="button" onClick={() => setTopicCat(c)} aria-pressed={topicCat === c}
                    className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-black uppercase ${
                      topicCat === c ? "bg-[var(--text)] text-black" : "border border-[var(--border)] text-[var(--dim)]"
                    }`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <p className="mb-3 text-sm text-[var(--dim)] num">{filteredTopics.length} de {data.topics.length} temas</p>
            {filteredTopics.length === 0 ? (
              <Empty title="Sin temas con ese filtro" body="Prueba con otra búsqueda o categoría." />
            ) : (
              <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)]">
                {filteredTopics.map((t, i) => (
                  <details key={t.id} className={`bg-[var(--surface)] px-4 py-3.5 sm:px-5 ${i > 0 ? "border-t border-[var(--border)]" : ""}`}>
                    <summary className="flex cursor-pointer items-center gap-3">
                      <span className="num shrink-0 text-sm font-black text-[var(--accent)]">{String(t.num).padStart(3, "0")}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold sm:text-base">{t.title}</span>
                        <span className="text-xs text-[var(--dim)]">{t.category}</span>
                      </span>
                      <Badge tone={t.status === "programado" || t.status === "publicado" ? "red" : "dim"}>{t.status}</Badge>
                    </summary>
                    <div className="mt-3 space-y-2 pl-10 text-sm">
                      <p><strong>Ángulo:</strong> <span className="text-[var(--dim)]">{t.angle}</span></p>
                      <p><strong>Gancho:</strong> <span className="text-[var(--dim)]">«{t.hook}»</span></p>
                      <p><strong>Fuente:</strong> <span className="text-[var(--dim)]">{t.source}</span></p>
                    </div>
                  </details>
                ))}
              </div>
            )}
          </section>
        ) : null}

        {data && tab === "agentes" ? (
          <section>
            <SectionTitle kicker="CEO Orchestrator + 8 agentes" title="El equipo"
              sub="Cada agente trabaja en su cadencia y registra aquí su estado y última salida. Memoria compartida, prioridades del CEO y errores a la vista." />
            {data.agents.length === 0 ? (
              <Empty title="Agentes aún no registrados" body="La plantilla del sistema aparecerá aquí en cuanto se siembre." />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {data.agents.map((a) => (
                  <article key={a.id} className={`rounded-[var(--radius)] border p-5 ${a.key === "ceo" ? "border-[var(--accent-dark)] bg-[#1d0a0c] sm:col-span-2 lg:col-span-3" : "border-[var(--border)] bg-[var(--surface)]"}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="display text-2xl font-bold uppercase leading-none">{a.name}</h3>
                      <Badge tone={a.status.toLowerCase().includes("activ") ? "red" : "dim"}>{a.status}</Badge>
                    </div>
                    <p className="mt-2 text-sm text-[var(--dim)]">{a.role}</p>
                    <dl className="mt-3 space-y-1.5 text-sm">
                      <div className="flex justify-between gap-3"><dt className="text-[var(--dim)]">Cadencia</dt><dd className="text-right font-bold">{a.cadence}</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-[var(--dim)]">Última ejecución</dt><dd className="text-right font-bold">{a.lastRunLabel || "En su próxima ventana"}</dd></div>
                    </dl>
                    {a.lastSummary ? (
                      <p className="mt-3 border-t border-[var(--border)] pt-3 text-sm leading-relaxed">
                        <strong>Última salida:</strong> <span className="text-[var(--dim)]">{a.lastSummary}</span>
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            )}
          </section>
        ) : null}

        {data && tab === "comunidad" ? (
          <section>
            <SectionTitle kicker="Community AI" title="Comunidad"
              sub="Respuestas preparadas para las preguntas que más se repiten. Sin mensajes masivos, sin interacciones falsas, sin spam: bienvenidas solo mediante interacciones permitidas." />
            {data.faqs.length === 0 ? (
              <Empty title="Base FAQ vacía" body="Community AI añadirá aquí las preguntas frecuentes detectadas, sin datos privados." />
            ) : (
              <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)]">
                {data.faqs.map((f, i) => (
                  <details key={f.id} className={`bg-[var(--surface)] px-4 py-4 sm:px-5 ${i > 0 ? "border-t border-[var(--border)]" : ""}`} open={i === 0}>
                    <summary className="flex cursor-pointer flex-wrap items-center gap-2">
                      <span className="min-w-0 flex-1 text-base font-bold">{f.question}</span>
                      <Badge>{f.category}</Badge>
                    </summary>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--dim)]">{f.answer}</p>
                  </details>
                ))}
              </div>
            )}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ["Revisión cada 3 h", "Comentarios y DMs revisados en cada ventana; lo urgente sube a alertas del CEO."],
                ["Spam moderado", "Comentarios problemáticos y estafas pasan a Protección de marca antes de responder."],
                ["Nada no solicitado", "Sin DMs masivos a nuevos seguidores ni fuera de las ventanas de mensajería de Meta."],
              ].map(([t, b]) => (
                <div key={t} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
                  <p className="text-sm font-black uppercase tracking-wide">{t}</p>
                  <p className="mt-1 text-sm text-[var(--dim)]">{b}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {data && tab === "comercial" ? (
          <section>
            <SectionTitle kicker="Sponsorship AI · prioridad gifting" title="Comercial"
              sub="Productos gratuitos primero: suplementación, ropa, accesorios y PR packs. Se rechaza todo lo que exija pagar, compra obligatoria o envío a tu cargo." />
            {data.commercial ? (
              <>
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {[
                    { n: String(data.commercial.crmRecords), l: "Registros en el CRM", s: "Panel de colaboraciones" },
                    { n: String(data.commercial.activeCollabs), l: "Colaboraciones activas", s: data.commercial.activeNames },
                    { n: String(data.commercial.freeProducts), l: "Productos gratuitos recibidos", s: "Objetivo número uno" },
                    { n: data.commercial.nextFollowups || "—", l: "Próximos seguimientos", s: `Actualizado ${data.commercial.updatedLabel}` },
                  ].map((c) => (
                    <div key={c.l} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                      <p className="display num text-4xl font-bold leading-none">{c.n}</p>
                      <p className="mt-2 text-xs font-black uppercase tracking-widest">{c.l}</p>
                      <p className="mt-0.5 text-xs text-[var(--dim)]">{c.s}</p>
                    </div>
                  ))}
                </div>
                {data.commercial.note ? <p className="mt-4 max-w-3xl text-sm text-[var(--dim)]">{data.commercial.note}</p> : null}
              </>
            ) : (
              <Empty title="Sin resumen comercial" body="Sponsorship AI registrará aquí el estado del CRM." />
            )}

            <div className="mt-10 overflow-hidden rounded-[var(--radius)] border border-[var(--accent-dark)]">
              <div className="bg-[var(--accent-dark)] px-5 py-4 sm:px-6">
                <p className="text-[11px] font-black uppercase tracking-[0.22em] text-white/70">Media kit · cifras reales {data.insights?.recordedAt ?? ""}</p>
                <h3 className="display mt-1 text-3xl font-bold uppercase leading-none text-white">DARK MUSCLE — {data.account.handle}</h3>
                <p className="mt-1 text-sm text-white/85">Bodybuilding educativo faceless: hipertrofia, técnica, nutrición y suplementación con fuentes. Contacto comercial: DM de Instagram.</p>
              </div>
              <div className="grid grid-cols-2 gap-px bg-[var(--border)] sm:grid-cols-3 lg:grid-cols-6">
                {[
                  [fmt(data.insights?.followers ?? data.account.followers), "Seguidores"],
                  [fmt(data.insights?.views30d), "Visualizaciones 30 días"],
                  [fmt(data.insights?.viewers), "Espectadores 30 días"],
                  [fmt(data.insights?.interactions), "Interacciones 30 días"],
                  [fmt(data.insights?.profileVisits), "Visitas al perfil"],
                  [data.insights?.netFollowers != null ? `${data.insights.netFollowers > 0 ? "+" : ""}${data.insights.netFollowers}` : "—", "Seguidores netos 30 días"],
                ].map(([n, l]) => (
                  <div key={l} className="bg-[var(--surface)] p-4">
                    <p className="display num text-3xl font-bold leading-none">{n}</p>
                    <p className="mt-1.5 text-[11px] font-black uppercase tracking-wide text-[var(--dim)]">{l}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-px bg-[var(--border)] sm:grid-cols-3">
                {[
                  [data.insights?.audienceSpain || "—", "Audiencia en España"],
                  [data.insights?.audienceAge || "—", "Edad principal"],
                  [data.insights?.activeHours || "—", "Horas activas"],
                ].map(([n, l]) => (
                  <div key={l} className="bg-[var(--surface)] p-4">
                    <p className="display text-2xl font-bold leading-none">{n}</p>
                    <p className="mt-1.5 text-[11px] font-black uppercase tracking-wide text-[var(--dim)]">{l}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 bg-[var(--surface)] px-5 py-4">
                <p className="min-w-0 flex-1 text-sm text-[var(--dim)]">
                  Formatos: carruseles educativos diarios, Reels faceless, publicaciones y Stories.
                  {data.commercial?.activeNames ? ` Colaboraciones activas: ${data.commercial.activeNames}.` : ""}
                </p>
                <MediaKitCopy data={data} />
              </div>
            </div>
          </section>
        ) : null}

        {data && tab === "proteccion" ? (
          <section>
            <SectionTitle kicker="Brand Protection AI · diario 21:30" title="Protección de marca"
              sub="Suplantaciones, estafas, spam y colaboraciones fraudulentas. Ninguna denuncia se presenta sin tu aprobación." />
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { n: "0", l: "Suplantaciones", s: "Último escaneo 14 dic 2026" },
                { n: "0", l: "Estafas detectadas", s: "Sin incidentes" },
                { n: "42", l: "Comentarios revisados", s: "Sin spam confirmado" },
                { n: String(data.incidents.filter((i) => i.status === "vigilancia").length), l: "En vigilancia", s: "Lista activa abajo" },
              ].map((c) => (
                <div key={c.l} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                  <p className="display num text-4xl font-bold leading-none">{c.n}</p>
                  <p className="mt-2 text-xs font-black uppercase tracking-widest">{c.l}</p>
                  <p className="mt-0.5 text-xs text-[var(--dim)]">{c.s}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <SectionTitle kicker="Lista de vigilancia e incidentes" title="Bajo observación" />
              {data.incidents.length === 0 ? (
                <Empty title="Sin elementos en vigilancia" body="Cuando el escaneo diario detecte algo, quedará registrado aquí." />
              ) : (
                <div className="space-y-3">
                  {data.incidents.map((i) => (
                    <article key={i.id} className="flex flex-wrap items-start gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                      <div className="min-w-0 flex-1">
                        <p className="text-base font-bold">{i.handle || i.kind}</p>
                        <p className="mt-0.5 text-sm text-[var(--dim)]">{i.detail}</p>
                        {i.dateLabel ? <p className="mt-1 text-xs text-[var(--dim)]">Registrado: {i.dateLabel}</p> : null}
                      </div>
                      <Badge tone={i.status === "vigilancia" ? "dim" : "red"}>{i.status}</Badge>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8">
              <SectionTitle kicker="Protocolo" title="Si aparece un incidente" />
              <ol className="space-y-0">
                {[
                  ["01 · Detectar", "Escaneo diario 21:30: suplantaciones, estafas, spam y uso no autorizado de DARK MUSCLE."],
                  ["02 · Registrar", "El incidente entra en esta lista con cuenta, detalle y fecha. Sin tocar nada todavía."],
                  ["03 · Alertarte", "Si es grave, sube a alertas y decisiones del CEO con la evidencia resumida."],
                  ["04 · Denunciar con tu OK", "La denuncia en Instagram solo se presenta tras tu aprobación expresa."],
                ].map(([t, b]) => (
                  <li key={t} className="flex gap-4 border-t border-[var(--border)] py-4">
                    <span className="display w-44 shrink-0 text-base font-bold uppercase text-[var(--accent)]">{t}</span>
                    <span className="text-sm text-[var(--dim)]">{b}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        {data && tab === "sistema" ? (
          <section>
            <SectionTitle kicker="Operaciones autónomas" title="Sistema"
              sub="Integraciones, automatizaciones, costes y lo que falta para la autonomía total. Sin humo: lo no conectado se dice." />

            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <SectionTitle kicker="Integraciones" title="Conexiones" />
                <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)]">
                  {INTEGRATIONS.map(([name, detail, ok], i) => (
                    <div key={name} className={`flex items-start gap-3 bg-[var(--surface)] px-4 py-3.5 sm:px-5 ${i > 0 ? "border-t border-[var(--border)]" : ""}`}>
                      <span aria-hidden="true" className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${ok ? "bg-emerald-500" : "bg-[var(--accent)]"}`} />
                      <div className="min-w-0">
                        <p className="text-sm font-bold sm:text-base">{name} <span className="font-black uppercase text-xs">{ok ? "· conectado" : "· no conectado"}</span></p>
                        <p className="text-sm text-[var(--dim)]">{detail}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
                  <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[var(--accent)]">Costes de infraestructura</p>
                  <p className="display num mt-1 text-5xl font-bold leading-none">0 €</p>
                  <p className="mt-2 text-sm text-[var(--dim)]">
                    Adicionales al mes. Sin suscripciones, compras ni contrataciones nuevas:
                    cualquier gasto futuro necesita tu autorización previa.
                  </p>
                </div>
              </div>

              <div>
                <SectionTitle kicker="Automatizaciones" title="Cadencias" />
                <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)]">
                  {AUTOMATIONS.map(([name, cadence], i) => (
                    <div key={name} className={`flex items-center justify-between gap-3 bg-[var(--surface)] px-4 py-3 sm:px-5 ${i > 0 ? "border-t border-[var(--border)]" : ""}`}>
                      <span className="text-sm font-bold sm:text-base">{name}</span>
                      <span className="text-right text-sm text-[var(--dim)]">{cadence}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div>
                <SectionTitle kicker="Errores y alertas" title="Registro vivo" />
                {data.alerts.length === 0 ? (
                  <Empty title="Sin alertas registradas" body="Los errores y bloqueos del sistema se registran aquí con su estado." />
                ) : (
                  <div className="space-y-3">
                    {data.alerts.map((a) => (
                      <article key={a.id} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone={a.status === "activa" ? "red" : "dim"}>{a.status}</Badge>
                          <Badge>{a.kind === "decision" ? "Decisión" : "Alerta"}</Badge>
                          {a.createdLabel ? <span className="text-xs text-[var(--dim)]">{a.createdLabel}</span> : null}
                        </div>
                        <p className="mt-2 text-sm font-bold">{a.title}</p>
                        {a.body ? <p className="mt-0.5 text-sm text-[var(--dim)]">{a.body}</p> : null}
                        {a.status === "activa" ? (
                          <button type="button" disabled={resolve.isPending} onClick={() => resolve.mutate(a.id)}
                            className="mt-2 text-xs font-black uppercase tracking-wide text-[var(--accent)] disabled:opacity-50">
                            Marcar resuelta
                          </button>
                        ) : a.resolvedLabel ? <p className="mt-1 text-xs text-[var(--dim)]">Resuelta: {a.resolvedLabel}</p> : null}
                      </article>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <SectionTitle kicker="Honestidad operativa" title="Qué falta para autonomía total" />
                <ul className="space-y-0">
                  {MISSING_FOR_AUTONOMY.map((m, i) => (
                    <li key={m} className="flex gap-4 border-t border-[var(--border)] py-4">
                      <span className="display num shrink-0 text-base font-bold text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-sm text-[var(--dim)]">{m}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-[var(--dim)]">
                  Mientras tanto, el sistema trabaja a diario con lo que sí está conectado y te pide OK
                  solo donde debe: publicaciones, envíos comerciales, contratos y denuncias.
                </p>
              </div>
            </div>
          </section>
        ) : null}

        <footer className="mt-14 border-t border-[var(--border)] pt-5 text-xs leading-relaxed text-[var(--dim)]">
          <p>
            <strong className="text-[var(--text)]">DARK MUSCLE AUTONOMOUS · CEO Dashboard.</strong>{" "}
            Los agentes operan a diario fuera del panel y registran aquí su estado, cifras y alertas;
            la publicación se hace con las integraciones oficiales de Meta, siempre con tu autorización.
            Tu contraseña de Instagram nunca se pide ni se guarda aquí.
          </p>
          <p className="mt-2">Nacido para el hierro. Sin excusas, solo trabajo diario.</p>
        </footer>
      </main>
    </div>
  );
}
