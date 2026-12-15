// Media final de las publicaciones del 15–19 dic 2026, copiada de los
// archivos de producción (Content Factory) y convertida a JPEG para el
// panel. Las piezas futuras llegan por attachPostMedia (blobs) y tienen
// prioridad sobre este mapa.

import c001_01_jpg from "./assets/preview/c001-01.jpg";
import c001_02_jpg from "./assets/preview/c001-02.jpg";
import c001_03_jpg from "./assets/preview/c001-03.jpg";
import c001_04_jpg from "./assets/preview/c001-04.jpg";
import c001_05_jpg from "./assets/preview/c001-05.jpg";
import c001_06_jpg from "./assets/preview/c001-06.jpg";
import c002_01_jpg from "./assets/preview/c002-01.jpg";
import c002_02_jpg from "./assets/preview/c002-02.jpg";
import c002_03_jpg from "./assets/preview/c002-03.jpg";
import c002_04_jpg from "./assets/preview/c002-04.jpg";
import c002_05_jpg from "./assets/preview/c002-05.jpg";
import c002_06_jpg from "./assets/preview/c002-06.jpg";
import c002_07_jpg from "./assets/preview/c002-07.jpg";
import c003_01_jpg from "./assets/preview/c003-01.jpg";
import c003_02_jpg from "./assets/preview/c003-02.jpg";
import c003_03_jpg from "./assets/preview/c003-03.jpg";
import c003_04_jpg from "./assets/preview/c003-04.jpg";
import c003_05_jpg from "./assets/preview/c003-05.jpg";
import c003_06_jpg from "./assets/preview/c003-06.jpg";
import c003_07_jpg from "./assets/preview/c003-07.jpg";
import c004_01_jpg from "./assets/preview/c004-01.jpg";
import c004_02_jpg from "./assets/preview/c004-02.jpg";
import c004_03_jpg from "./assets/preview/c004-03.jpg";
import c004_04_jpg from "./assets/preview/c004-04.jpg";
import c004_05_jpg from "./assets/preview/c004-05.jpg";
import c004_06_jpg from "./assets/preview/c004-06.jpg";
import c004_07_jpg from "./assets/preview/c004-07.jpg";
import c005_01_jpg from "./assets/preview/c005-01.jpg";
import c005_02_jpg from "./assets/preview/c005-02.jpg";
import c005_03_jpg from "./assets/preview/c005-03.jpg";
import c005_04_jpg from "./assets/preview/c005-04.jpg";
import c005_05_jpg from "./assets/preview/c005-05.jpg";
import c005_06_jpg from "./assets/preview/c005-06.jpg";
import c005_07_jpg from "./assets/preview/c005-07.jpg";
import p001_01_jpg from "./assets/preview/p001-01.jpg";
import p002_01_jpg from "./assets/preview/p002-01.jpg";
import p003_01_jpg from "./assets/preview/p003-01.jpg";
import r001_cover_jpg from "./assets/preview/r001-cover.jpg";
import r001_mp4 from "./assets/preview/r001.mp4";
import s15_01_jpg from "./assets/preview/s15-01.jpg";
import s15_02_jpg from "./assets/preview/s15-02.jpg";
import s15_03_jpg from "./assets/preview/s15-03.jpg";
import s16_01_jpg from "./assets/preview/s16-01.jpg";
import s16_02_jpg from "./assets/preview/s16-02.jpg";
import s16_03_jpg from "./assets/preview/s16-03.jpg";
import s17_01_jpg from "./assets/preview/s17-01.jpg";
import s17_02_jpg from "./assets/preview/s17-02.jpg";
import s17_03_jpg from "./assets/preview/s17-03.jpg";
import s18_01_jpg from "./assets/preview/s18-01.jpg";
import s18_02_jpg from "./assets/preview/s18-02.jpg";
import s18_03_jpg from "./assets/preview/s18-03.jpg";
import s19_01_jpg from "./assets/preview/s19-01.jpg";
import s19_02_jpg from "./assets/preview/s19-02.jpg";
import s19_03_jpg from "./assets/preview/s19-03.jpg";

export interface BundledMedia { kind: "image" | "video"; url: string; label: string }

const img = (url: string, label: string): BundledMedia => ({ kind: "image", url: url as string, label });

export const BUNDLED_MEDIA: Record<string, BundledMedia[]> = {
  "001": [img(c001_01_jpg, "Diapositiva 1 de 6"), img(c001_02_jpg, "Diapositiva 2 de 6"), img(c001_03_jpg, "Diapositiva 3 de 6"), img(c001_04_jpg, "Diapositiva 4 de 6"), img(c001_05_jpg, "Diapositiva 5 de 6"), img(c001_06_jpg, "Diapositiva 6 de 6")],
  "002": [img(c002_01_jpg, "Diapositiva 1 de 7"), img(c002_02_jpg, "Diapositiva 2 de 7"), img(c002_03_jpg, "Diapositiva 3 de 7"), img(c002_04_jpg, "Diapositiva 4 de 7"), img(c002_05_jpg, "Diapositiva 5 de 7"), img(c002_06_jpg, "Diapositiva 6 de 7"), img(c002_07_jpg, "Diapositiva 7 de 7")],
  "003": [img(c003_01_jpg, "Diapositiva 1 de 7"), img(c003_02_jpg, "Diapositiva 2 de 7"), img(c003_03_jpg, "Diapositiva 3 de 7"), img(c003_04_jpg, "Diapositiva 4 de 7"), img(c003_05_jpg, "Diapositiva 5 de 7"), img(c003_06_jpg, "Diapositiva 6 de 7"), img(c003_07_jpg, "Diapositiva 7 de 7")],
  "004": [img(c004_01_jpg, "Diapositiva 1 de 7"), img(c004_02_jpg, "Diapositiva 2 de 7"), img(c004_03_jpg, "Diapositiva 3 de 7"), img(c004_04_jpg, "Diapositiva 4 de 7"), img(c004_05_jpg, "Diapositiva 5 de 7"), img(c004_06_jpg, "Diapositiva 6 de 7"), img(c004_07_jpg, "Diapositiva 7 de 7")],
  "005": [img(c005_01_jpg, "Diapositiva 1 de 7"), img(c005_02_jpg, "Diapositiva 2 de 7"), img(c005_03_jpg, "Diapositiva 3 de 7"), img(c005_04_jpg, "Diapositiva 4 de 7"), img(c005_05_jpg, "Diapositiva 5 de 7"), img(c005_06_jpg, "Diapositiva 6 de 7"), img(c005_07_jpg, "Diapositiva 7 de 7")],
  "P001": [img(p001_01_jpg, "Imagen del post")],
  "P002": [img(p002_01_jpg, "Imagen del post")],
  "P003": [img(p003_01_jpg, "Imagen del post")],
  "R001": [{ kind: "video", url: r001_mp4 as string, label: "Vídeo del Reel" }, img(r001_cover_jpg, "Portada del Reel")],
  "S15": [img(s15_01_jpg, "Story 1 de 3"), img(s15_02_jpg, "Story 2 de 3"), img(s15_03_jpg, "Story 3 de 3")],
  "S16": [img(s16_01_jpg, "Story 1 de 3"), img(s16_02_jpg, "Story 2 de 3"), img(s16_03_jpg, "Story 3 de 3")],
  "S17": [img(s17_01_jpg, "Story 1 de 3"), img(s17_02_jpg, "Story 2 de 3"), img(s17_03_jpg, "Story 3 de 3")],
  "S18": [img(s18_01_jpg, "Story 1 de 3"), img(s18_02_jpg, "Story 2 de 3"), img(s18_03_jpg, "Story 3 de 3")],
  "S19": [img(s19_01_jpg, "Story 1 de 3"), img(s19_02_jpg, "Story 2 de 3"), img(s19_03_jpg, "Story 3 de 3")],
};
