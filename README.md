# DARK MUSCLE AUTONOMOUS — CEO Dashboard

Panel de control del sistema autónomo de contenido de DARK MUSCLE
(@alexeymbonafau): agentes, decisiones, publicaciones con vista previa
exacta (media final, descripción, hashtags, fuentes y versión TikTok),
calendario editorial, banco de temas, crecimiento, investigación,
comunidad, comercial, protección de marca y sistema.

## Estado (15 dic 2026)

- Pestaña **Publicaciones**: las 14 piezas producidas del 15–19 dic
  (carruseles 001–005, posts 001–003, Reel 001 con vídeo y portada, y
  los packs de Stories del 15 al 19) tal cual salen, en orden de salida,
  con filtros por formato y por TikTok.
- Descripciones exactas de los `caption-publicar.txt` finales, sin Pack
  ni asesorías (regla de Alexey del 15 dic 2026).
- Estados honestos: «Programado» solo donde Instagram lo confirmó;
  TikTok figura planificado/no confirmado donde la cuota de BulkPublish
  bloqueó la programación; las Stories se publican en directo.
- Menú móvil compacto: una sola fila fina con desplazamiento horizontal,
  no tapa el contenido al hacer scroll.

## Cómo entra una publicación nueva

1. `upsertPostPreview`: registra la vista previa completa (código,
   título, formato, descripción exacta, hashtags, fuentes, versión
   TikTok, estado verificado y fecha de salida).
2. `attachPostMedia`: adjunta cada archivo final (imagen o vídeo) en su
   orden de salida; se guarda en los blobs del panel y tiene prioridad
   sobre la media empaquetada de las piezas del 15–19 dic.

## Estructura

- `client/` — React + Tailwind (vista previa en `client/src/preview-media.ts`,
  media en `client/src/assets/preview/`).
- `server/src/actions.ts` — acciones tipadas; `schema.ts` — esquema;
  `seed*.ts` — datos reales de arranque y vistas previas.
- `drizzle/` — migraciones SQL (0001–0004).
- `DATA-PLAN.md` — procedencia de los datos y decisiones.

Sin secretos ni datos privados: no contiene contraseñas, tokens ni la
base de datos del panel (`app.db` queda fuera a propósito).

## Nota de publicación

Snapshot preparado el 15 dic 2026 para el repositorio
`alexeymartinez91-prog/autonomous-DM`. El entorno de construcción no
tiene sesión de GitHub (`gh` sin autenticar), así que la subida y la
verificación de lectura de vuelta quedan para el agente principal con
la herramienta de GitHub. Los archivos de texto se pueden empujar con el
conector; la media binaria (`client/src/assets/preview/*.jpg`,
`r001.mp4`) necesita una vía que acepte binarios o quedará solo en el
panel publicado.
