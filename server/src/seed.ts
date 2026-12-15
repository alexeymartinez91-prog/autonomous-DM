// Datos reales del sistema DARK MUSCLE CONTENT FACTORY (2026-12-14).
// Fuente: calendario.md, registro-temas.md y carrusel-001/caption.md del goal.
// Nada de cifras inventadas: solo lo registrado.

export const CAPTION_001 = `¿Entrenas sin contar tus series? Ahí está el problema. 📊

La ciencia es clara: existe una relación dosis-respuesta entre las series semanales por músculo y el crecimiento. Más series duras, más hipertrofia… hasta un punto.

El rango que funciona para la mayoría: 10–20 series duras por músculo a la semana, repartidas en 2 sesiones y cerca del fallo (0–3 repeticiones en reserva).

Empieza por la parte baja, progresa en repeticiones o peso cada semana y ajusta según tu recuperación. Sin registro no hay progresión.

👉 Guarda este carrusel para revisar tu rutina.
💬 Comenta: ¿cuántas series haces tú por músculo a la semana?
📩 Compártelo con tu compañero de gym.

En mi bio tienes el PACK DARK MUSCLE GRATIS con herramientas para organizar tu entrenamiento.

Nacido para el hierro. Sin excusas, solo trabajo diario. 🔥`;

export const HASHTAGS_001 =
  "#bodybuilding #culturismo #hipertrofia #hypertrophy #entrenamiento #gym #fitness #musculacion #gymtok #cienciadelentrenamiento #evidencebased #entrenamientodefuerza #gymlife #fitnesstips #bodybuildingmotivation #gymrat #entrenadorpersonal #volumen #fuerza #darkmuscle";

export const SOURCES_001 = `1. Schoenfeld, Ogborn & Krieger (2017), J Sports Sci — metaanálisis de 15 estudios: cada serie semanal adicional ≈ +0,37 % de masa muscular. https://pubmed.ncbi.nlm.nih.gov/27433992/
2. Baz-Valle et al. (2022), J Hum Kinet — en entrenados, 12–20 series semanales como rango sólido.
3. Pelland et al. (2026), Sports Med — metarregresión de 67 estudios: más volumen, más hipertrofia, con rendimientos decrecientes.
4. Robinson et al. (2024), Sports Med — cercanía al fallo (base del 0–3 RIR). https://pubmed.ncbi.nlm.nih.gov/38970765/
5. Schoenfeld, Ogborn & Krieger (2016), Sports Med — frecuencia (base del reparto en 2 sesiones). https://pubmed.ncbi.nlm.nih.gov/27102172/`;

// [semana, día, código, título, categoría, estado]
export const CALENDAR: Array<[number, string, string, string, string, string]> = [
  [1, "Lun", "001", "Volumen: ¿cuántas series necesitas para crecer?", "Educación", "Programado"],
  [1, "Mar", "002", "Entrenar al fallo: ¿sí o no?", "Entrenamiento", "Tema asignado"],
  [1, "Jue", "003", "¿Cuánta proteína necesitas de verdad?", "Educación", "Tema asignado"],
  [1, "Vie", "004", "Quemar grasa localizada: el mito del abdomen", "Mitos", "Tema asignado"],
  [1, "Dom", "005", "¿Cuánto descansar entre series?", "Práctico", "Tema asignado"],
  [2, "Lun", "006", "¿1, 2 o 3 veces por semana cada músculo?", "Educación", "Tema asignado"],
  [2, "Mar", "007", "Sentadilla: profundidad y técnica que sí importa", "Práctico", "Tema asignado"],
  [2, "Jue", "008", "La ventana anabólica es (casi) un mito", "Mitos", "Tema asignado"],
  [2, "Vie", "009", "Gemelos: por qué no crecen (y cómo arreglarlo)", "Culturismo", "Tema asignado"],
  [2, "Dom", "010", "Las agujetas no miden tu progreso", "Curiosidades", "Tema asignado"],
  [3, "Lun", "011", "Sobrecarga progresiva sin lesionarte", "Entrenamiento", "Tema asignado"],
  [3, "Mar", "012", "Volumen limpio vs. sucio: cuánto superávit necesitas", "Culturismo", "Tema asignado"],
  [3, "Jue", "013", "El mito del rango 8–12 repeticiones", "Mitos", "Tema asignado"],
  [3, "Vie", "014", "Dominadas: de 0 a 10 sin excusas", "Práctico", "Tema asignado"],
  [3, "Dom", "015", "Dormir poco te roba músculo: los números", "Curiosidades", "Tema asignado"],
  [4, "Lun", "016", "Creatina: lo que la ciencia sí respalda", "Educación", "Tema asignado"],
  [4, "Mar", "017", "Deload: cuándo bajar el ritmo sin perder músculo", "Entrenamiento", "Tema asignado"],
  [4, "Jue", "018", "«Tonificar» no existe: es músculo + menos grasa", "Mitos", "Tema asignado"],
  [4, "Vie", "019", "Peso muerto rumano: el rey del femoral", "Práctico", "Tema asignado"],
  [4, "Dom", "020", "El cardio no mata tus ganancias (si lo colocas bien)", "Culturismo", "Tema asignado"],
];

export const WEEK_TITLES: Record<number, string> = {
  1: "Fundamentos que se guardan",
  2: "Técnica y errores comunes",
  3: "Programación y nutrición práctica",
  4: "Mitos, recuperación y suplementación educativa",
};

// [num, título, categoría, ángulo, gancho, fuente, estado]
export const TOPICS: Array<[number, string, string, string, string, string, string]> = [
  [1, "¿Cuántas series por músculo necesitas para crecer? La ciencia del volumen", "Hipertrofia y programación", "Dosis-respuesta del volumen semanal; rango práctico 10–20 series duras.", "Entrenas sin contar tus series. Por eso no creces.", "Schoenfeld et al. (2017) J Sports Sci · Baz-Valle et al. (2022) · Pelland et al. (2026) Sports Med", "programado"],
  [2, "Entrenar al fallo: ¿sí o no?", "Hipertrofia y programación", "Cercanía al fallo (RIR) y crecimiento; el fallo total no es obligatorio.", "No necesitas morir en cada serie para crecer.", "Robinson et al. (2024) Sports Med · Refalo et al. (2023)", "idea"],
  [3, "¿1, 2 o 3 veces por semana cada músculo?", "Hipertrofia y programación", "Frecuencia con volumen igualado; 2×/semana como reparto práctico.", "Tu split de 1 día por músculo te está frenando (o no).", "Schoenfeld et al. (2016, 2019)", "idea"],
  [4, "El mito del rango 8–12 repeticiones", "Hipertrofia y programación", "Cargas bajas y altas: hipertrofia similar cerca del fallo; la fuerza favorece cargas altas.", "El 8–12 no es magia. Es solo un rango más.", "Schoenfeld et al. (2017) · Carvalho et al. (2022)", "idea"],
  [5, "¿Cuánto descansar entre series?", "Hipertrofia y programación", "Descansos >60 s; más allá de ~90 s sin ventaja clara, pero los básicos pesados piden más.", "Descansar 30 segundos te está robando series buenas.", "Singer et al. (2024) Front Sports Act Living", "idea"],
  [6, "Parciales en estiramiento: ¿hype o ciencia?", "Hipertrofia y programación", "Entrenar en longitudes largas; evidencia mixta en entrenados.", "Las medias repeticiones que sí funcionan (y las que no).", "Wolf et al. (2025) PeerJ · Kassiano et al. (2023)", "idea"],
  [7, "Sobrecarga progresiva sin lesionarte", "Hipertrofia y programación", "Progresar en reps antes que en kilos; doble progresión explicada.", "Subir peso cada semana no es progresar. Esto sí.", "ACSM position stand · Helms et al. (RIR/RPE)", "idea"],
  [8, "Deload: cuándo bajar el ritmo sin perder músculo", "Hipertrofia y programación", "Reducir volumen conserva; parar del todo no.", "Una semana floja no te hace perder músculo. Parar sí.", "Coleman et al. (2024) · Bosquet et al. (2007)", "idea"],
  [9, "Orden de ejercicios: lo primero crece más", "Hipertrofia y programación", "El ejercicio prioritario debe ir primero; fatiga y rendimiento.", "Si tu punto débil va último, seguirá siendo tu punto débil.", "Revisión sistemática de orden de ejercicios (Simão et al.)", "idea"],
  [10, "Superseries y drop sets: ¿ahorran tiempo o músculo?", "Hipertrofia y programación", "Técnicas de intensificación con volumen igualado; eficiencia temporal.", "Drop sets: más quemazón, ¿más músculo?", "Metaanálisis de superseries (Zhang et al., 2025) y drop sets (Coleman et al.)", "idea"],
  [11, "Sentadilla: profundidad y técnica que sí importa", "Técnica y ejercicios", "Rango completo vs. parcial; demanda por articulación.", "Media sentadilla, medio resultado.", "Bloomquist et al. (2013) · Kubo et al.", "idea"],
  [12, "Press banca: agarre, arco y hombros sanos", "Técnica y ejercicios", "Anchura de agarre y activación; técnica segura.", "Tu banca no crece porque tu agarre te limita.", "Lehman (2005) y estudios EMG de agarre", "idea"],
  [13, "Dominadas: de 0 a 10 sin excusas", "Técnica y ejercicios", "Progresión con asistencia, excéntricas y volumen.", "No haces dominadas porque entrenas mal el jalón.", "Revisiones de progresión de fuerza y jalón vertical", "idea"],
  [14, "Peso muerto rumano: el rey del femoral", "Técnica y ejercicios", "Bisagra de cadera, tensión en estiramiento.", "Si no sientes el femoral, no es el ejercicio: es tu bisagra.", "Maeo et al. (2021), MRI isquios", "idea"],
  [15, "Gemelos: por qué no crecen (y cómo arreglarlo)", "Técnica y ejercicios", "Rango completo, pausa en estiramiento, frecuencia.", "Tus gemelos no son genética. Son técnica.", "Kassiano et al. (2023) · Kinoshita et al. (2023)", "idea"],
  [16, "Conexión mente-músculo: ¿funciona de verdad?", "Técnica y ejercicios", "Foco interno en aislados sí; en básicos puede restar rendimiento.", "Pensar en el músculo crece el brazo, no la sentadilla.", "Schoenfeld et al. (2018) Eur J Sport Sci", "idea"],
  [17, "Tempo lento: ¿más músculo o más tiempo?", "Técnica y ejercicios", "Duración de repetición y resultados con esfuerzo igualado.", "Bajar en 4 segundos no te hace crecer el doble.", "Schoenfeld, Ogborn & Krieger (2015)", "idea"],
  [18, "¿Cuánta proteína necesitas de verdad?", "Nutrición", "1,4–2,0 g/kg/día suficiente para la mayoría; más en déficit.", "Ni 3 g/kg ni batidos obligatorios: esto dice la ciencia.", "ISSN Position Stand (2017) · Morton et al. (2018) BJSM", "idea"],
  [19, "La ventana anabólica es (casi) un mito", "Nutrición", "Importa el total diario, no el minuto exacto post-entreno.", "Tu batido a los 30 minutos no decide tus ganancias.", "Schoenfeld, Aragon & Krieger (2013) JISSN", "idea"],
  [20, "Volumen limpio vs. sucio: cuánto superávit necesitas", "Nutrición", "Superávits pequeños favorecen ganancia magra en entrenados.", "Comer como un cerdo no te hace crecer más rápido.", "Slater et al. (2019) · Helms et al.", "idea"],
  [21, "Definición sin perder músculo: las 4 reglas", "Nutrición", "Déficit moderado, proteína alta, mantener cargas, pasos diarios.", "Perder grasa sin perder el músculo que te costó años.", "ISSN (2017) · Helms et al. (2014)", "idea"],
  [22, "Carbohidratos: el combustible que estás recortando mal", "Nutrición", "Glucógeno y rendimiento en sesiones de alto volumen.", "Sin carbos no hay series buenas. Punto.", "Revisiones de disponibilidad de carbohidratos", "idea"],
  [23, "Proteína antes de dormir: ¿suma o es marketing?", "Nutrición", "Caseína nocturna y síntesis proteica overnight.", "Dormir 8 horas sin proteína es ayunar 8 horas.", "Res et al. (2012) · ISSN (2017)", "idea"],
  [24, "Quemar grasa localizada: el mito del abdomen", "Mitos", "Entrenar un músculo no quema la grasa de encima.", "1.000 abdominales no queman tu barriga. Esto sí.", "Ramirez-Campillo et al. (2022), metaanálisis de 13 estudios", "idea"],
  [25, "Las agujetas no miden tu progreso", "Mitos", "DOMS ≠ crecimiento; daño muscular y adaptación.", "Si no tienes agujetas, ¿no entrenaste bien? Falso.", "Schoenfeld (2012) · Damas et al. (2016)", "idea"],
  [26, "«Tonificar» no existe: es músculo + menos grasa", "Mitos", "El concepto de tonificación desmontado con fisiología básica.", "No tonificas. Construyes músculo y pierdes grasa.", "Revisiones de composición corporal", "idea"],
  [27, "El cardio no mata tus ganancias (si lo colocas bien)", "Mitos", "Interferencia real solo con volúmenes altos y mala colocación.", "Correr no te deja sin piernas. Hacerlo mal, sí.", "Wilson et al. (2012) · Schumann et al. (2022)", "idea"],
  [28, "Memoria muscular: volver es más fácil que empezar", "Mitos", "Mionúcleos retenidos y recuperación rápida tras pausa.", "Dejar el gym 3 meses no borra años de trabajo.", "Bruusgaard et al. (2010) · Roberts et al. (2020)", "idea"],
  [29, "Dormir poco te roba músculo: los números", "Recuperación y salud", "Una noche sin dormir −18 % síntesis proteica; 5 noches de 4 h −27 %.", "Tu peor suplemento es dormir 5 horas.", "Lamon et al. (2021) · Saner et al. (2023) · Nedeltcheva et al. (2010)", "idea"],
  [30, "Baños de hielo post-entreno: ¿amigo o enemigo?", "Recuperación y salud", "Inmersión en frío crónica reduce hipertrofia.", "El hielo después de entrenar puede frenar tu crecimiento.", "Roberts et al. (2015) J Physiol", "idea"],
  [31, "Pasos diarios: el cardio invisible que suma", "Recuperación y salud", "NEAT y gasto sin interferir con la recuperación.", "10.000 pasos queman más que tu sesión de cardio.", "Revisiones de NEAT (Levine et al.)", "idea"],
  [32, "Entrenar con dolor articular: señales de alarma", "Recuperación y salud", "Distinguir molestia de lesión; ajustar, no parar del todo (educativo).", "Dolor en el codo no significa dejar de entrenar brazo.", "Guías de manejo de carga tendinosa (Cook & Purdam)", "idea"],
  [33, "Creatina: lo que la ciencia sí respalda", "Suplementación educativa", "Suplemento más estudiado; 3–5 g/día; seguridad en sanos.", "La creatina no es un esteroide. Es el suplemento más probado.", "ISSN Position Stand: creatine (2017)", "idea"],
  [34, "Cafeína pre-entreno: dosis y timing con cabeza", "Suplementación educativa", "3–6 mg/kg; tolerancia y sueño como límite.", "Tu pre-entreno funciona por una sola cosa: la cafeína.", "ISSN Position Stand: caffeine (2021)", "idea"],
  [35, "Suplementos que no necesitas (y en qué gastar en su lugar)", "Suplementación educativa", "Quemadores, detox y BCAA con proteína suficiente.", "Deja de gastar en esto y compra comida de verdad.", "Revisiones ISSN por suplemento", "idea"],
];
