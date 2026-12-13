export const FPS = 30;

// Pon true solo si usas un public/voz.mp3 manual sin la API
export const HAY_VOZ = false;

export type Frase = { texto: string; seg: number };
export type Requisito = Frase & { titulo: string; nota?: string };

// Frases escritas con ritmo conversacional natural (conectores y pausas habladas)
// para que la voz suene espontánea, como hablándole a cámara y no leyendo una lista.
export const gancho: Frase = {
  texto:
    "Oye, ¿sabías que si eres de un país hispanoamericano... puedes pedir la nacionalidad española con solo dos años de residencia legal y continuada?",
  seg: 8,
};

export const urgencia: Frase = {
  texto:
    "Eso sí, ten cuidado con algo: juntar los papeles lleva su tiempo. Algunos hay que legalizarlos, y otros caducan rapidísimo... así que cuanto antes te pongas con ello, mejor.",
  seg: 8,
};

export const requisitos: Requisito[] = [
  {
    titulo: "Dos años de residencia legal y continuada",
    nota: "Justo antes de la solicitud",
    texto:
      "Primero, llevar esos dos años de residencia legal y continuada, justo antes de pedirla.",
    seg: 4,
  },
  {
    titulo: "Acta de nacimiento",
    nota: "Legalizada y traducida si hace falta",
    texto:
      "Tu acta de nacimiento, bien legalizada y traducida si hace falta.",
    seg: 4,
  },
  {
    titulo: "Antecedentes penales",
    nota: "Del país de origen y de España. El de origen caduca a los 3 meses",
    texto:
      "Los antecedentes penales de tu país, legalizados, y también los de España. Y mucho ojo aquí... que los de tu país suelen caducar a los tres meses.",
    seg: 6,
  },
  {
    titulo: "Empadronamiento actual",
    texto: "Tener tu empadronamiento actualizado.",
    seg: 2,
  },
  {
    titulo: "Tarjeta de residencia en vigor",
    texto: "Que tu tarjeta de residencia esté en vigor.",
    seg: 3,
  },
  {
    titulo: "Examen CCSE",
    nota: "Del Instituto Cervantes. Sin examen de idioma DELE",
    texto:
      "Aprobar el examen cultural CCSE del Instituto Cervantes... que por cierto, del examen de idioma DELE te libras.",
    seg: 5,
  },
  {
    titulo: "Buena conducta cívica",
    texto: "Y claro, demostrar buena conducta cívica.",
    seg: 3,
  },
];

export const cierre: Frase = {
  texto:
    "¿No sabes muy bien por dónde empezar? Escríbeme al interno... y te cuento más.",
  seg: 7,
};

export const segRequisitos = requisitos.reduce((s, r) => s + r.seg, 0);
export const totalSeg = gancho.seg + urgencia.seg + segRequisitos + cierre.seg;
