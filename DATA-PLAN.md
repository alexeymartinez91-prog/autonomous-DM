# Data Plan

## Context provenance
- Cuenta real sembrada: @alexeymbonafau, 1.823 seguidores (medición 2026-12-13 22:51 CET), 11 publicaciones — dato entregado en el alcance MVP del parent agent; único dato de cuenta, sin cifras inventadas.
- Carrusel 001 «¿Cuántas series necesitas para crecer? La ciencia del volumen»: PROGRAMADO en Instagram martes 2026-12-15 19:00 CET, 6 diapositivas, aprobado por Alexey 2026-12-14. Estado «Programado — pendiente de publicar», nunca publicado hasta verificarse.
- Calendario real leído de `~/workspace/goals/dark-muscle-content-factory-24-7-365/files/calendario.md`: 4 semanas × 5 carruseles (001–020), lun/mar/jue/vie/dom, temas exactos del archivo.
- Banco de temas real leído de `~/workspace/goals/dark-muscle-content-factory-24-7-365/hidden_files/registro-temas.md`: 35 temas con ángulo, gancho y fuentes (001 en producción/programado, 002–035 idea).
- Caption, hashtags y fuentes del carrusel 001 leídos de `files/carrusel-001/caption.md`.
- Estadísticas: sin datos de rendimiento aún; vacío elegante «Sin datos aún — se completará tras la primera publicación». Investigación: «Primera investigación en curso», sin informes inventados.

## Tested sources
### Archivos locales Content Factory
**Used by**: seedInitialData (post_submit), vista previa carrusel 001
**Test command**: `ls files/carrusel-001/` + lectura de calendario.md, registro-temas.md, caption.md
**Sample output**: slide-01.png…slide-06.png (77–732 KB); calendario 20 temas; registro 35 temas con fuentes PubMed/PMC
**Processing**: las 6 diapositivas se copian a `client/src/assets/` y se importan (bytes propios); temas/calendario se siembran una sola vez vía acción idempotente seedInitialData solo si las tablas están vacías.

## Long-term data behavior
- **Refresh policy**: sin refresh automático; Muse registra datos reales vía acciones (addPendingDraft, registerScheduledOrPublished, registerPostMetrics, registerAccountSnapshot, addResearchReport, updateCalendarEntry). Las decisiones de Alexey (aprobar/rechazar/pedir cambios) se guardan con fecha y nota; la publicación real la ejecuta Muse tras aprobación y el panel lo dice.
- **Growth**: borradores, métricas e informes se acumulan; anti-repetición 90 días visible en banco de temas.
- **Ordering**: calendario por semana/día; pendientes por fecha de creación; métricas por fecha de registro.
- **Time semantics**: fechas/horas en Europe/Madrid (CET) tal como se registraron; instantes guardados ISO y mostrados en hora local del visor con etiqueta CET cuando es dato sembrado.

## Rejected approaches
- **Tried**: conectar Instagram directamente desde el panel.
  **Why rejected**: el alcance MVP define que el motor vive fuera (Muse + trabajos programados); el panel consulta y decide, sin contraseñas ni conexiones inventadas.

## Edición CEO Dashboard (14 dic 2026, DARK MUSCLE AUTONOMOUS)
- Cifras reales entregadas en el encargo: 1.829 seguidores, 14.664 visualizaciones/30 días, 2.110 espectadores, 254 interacciones, 1.032 visitas al perfil, neto +2; audiencia España 82,9 %, 25–34 años 41,4 %, horas activas 18:00–24:00.
- Comercial: 30 registros CRM (panel dark-muscle-panel-colaboraciones), 2 activas (Zumub, MasMusculo), 0 productos gratuitos, seguimientos 15–17 dic.
- Protección: escaneo 14 dic sin incidentes (0/0, 42 comentarios), vigilancia @darkmuscle8 y @velora.sportswear.p59.
- Nuevas tablas agents/alerts/experiments/faqs/incidents/commercial_summary/account_insights sembradas una vez por seedAutonomousData (post_submit) solo si están vacías; datos y acciones previos intactos.
- Acciones nuevas: registerAgentStatus, registerAlert, resolveAlert, registerExperimentResult, addFaq, registerIncident, updateCommercialSummary, registerAccountInsights.

## Edición vista previa completa (15 dic 2026)
- Causa del fallo: solo el carrusel 001 tenía imágenes cableadas en el cliente y las piezas nuevas se registraron con registerScheduledOrPublished solo con código/título/fecha (003/004/005/P002/P003 sin descripción); Reel 001 y Post 001 ni siquiera existían en el panel; las descripciones guardadas del 001/002 aún llevaban la línea del Pack.
- Fuente real: archivos de producción en `~/workspace/goals/dark-muscle-content-factory-24-7-365/files/` (carrusel-001..005, post-001..003, reel-001 con MP4 y portada, stories-2026-12-15..19) y estados de `hidden_files/registro-publicaciones.md` + `tiktok-mirror.md`. Descripciones copiadas de los `caption-publicar.txt` finales (sin Pack ni asesorías).
- Media: 53 imágenes convertidas a JPEG y el MP4 del Reel copiados a `client/src/assets/preview/` (bytes propios, mapa en `client/src/preview-media.ts`). Piezas futuras: `upsertPostPreview` + `attachPostMedia` (blobs, tabla post_media) tienen prioridad sobre el mapa empaquetado.
- `syncCurrentPreviews` (post_submit) crea/actualiza las 14 piezas (9 feed + 5 packs de Stories) de forma idempotente, sin degradar un estado publicado, y retira la mención al Pack de la FAQ de asesorías. TikTok figura planificado/no confirmado donde la cuota de BulkPublish bloqueó la programación; Stories como listas para publicación en directo.
- Menú móvil: barra fina de una sola fila con scroll horizontal (antes se envolvía en varias filas y tapaba media pantalla al hacer scroll).

## Edición flecos de la pausa (15 dic 2026)
- Causa: el resumen comercial seguía anunciando «Próximos seguimientos 15–17 dic 2026» sin mencionar la pausa de envíos ordenada por Alexey el 14 dic («De momento no envíes nada»); había dos decisiones activas de pausa duplicadas; y `seed-autonomous.ts` aún contenía la decisión «OK en bloque a la oleada 1» con severidad alta (etiqueta «Urgente»), que una reconstrucción desde GitHub habría resucitado.
- Corrección: `applyPauseCorrections` (post_submit, idempotente) inserta un resumen comercial corregido conservando las cifras reales (30 CRM, 2 activas, 0 productos) con seguimientos «En pausa — sin envíos» (Gorilla Wear y CrownX incluidos, ninguno enviado), fusiona las decisiones de pausa en una sola activa «Oleada 1 de gifting en pausa» (severidad baja) y retira cualquier «OK en bloque» activo de la oleada 1. La semilla refleja ya ese estado (decisión de pausa, comercial en pausa, Sponsorship AI con la pausa en su resumen) para que GitHub no resucite el «Urgente». Ningún envío reactivado.
