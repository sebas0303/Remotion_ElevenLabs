// Generado automáticamente por scripts/generar-voz.mjs — NO EDITAR A MANO
export type WordTiming = {
  word: string;
  startSec: number;
  endSec: number;
};

export type BlockSync = {
  audioFile: string;
  durationSec: number;
  words: WordTiming[];
};

export type VozSyncData = {
  voiceName?: string;
  voiceId: string;
  generatedAt: string;
  gancho: BlockSync;
  urgencia: BlockSync;
  requisitos: BlockSync[];
  cierre: BlockSync;
};

export const VOZ_SYNC: VozSyncData | null = {
  "voiceName": "Marcos",
  "voiceId": "5IVIDaJ9euE4sYMwKwGA",
  "generatedAt": "2026-12-12T21:46:21.445Z",
  "gancho": {
    "audioFile": "voz/00-gancho.mp3",
    "durationSec": 10.14,
    "words": [
      {
        "word": "Oye,",
        "startSec": 0,
        "endSec": 0.64
      },
      {
        "word": "¿sabías",
        "startSec": 0.68,
        "endSec": 1.12
      },
      {
        "word": "que",
        "startSec": 1.2,
        "endSec": 1.28
      },
      {
        "word": "si",
        "startSec": 1.36,
        "endSec": 1.44
      },
      {
        "word": "eres",
        "startSec": 1.52,
        "endSec": 1.76
      },
      {
        "word": "de",
        "startSec": 1.8,
        "endSec": 1.84
      },
      {
        "word": "un",
        "startSec": 1.92,
        "endSec": 2
      },
      {
        "word": "país",
        "startSec": 2.08,
        "endSec": 2.4
      },
      {
        "word": "hispanoamericano...",
        "startSec": 2.48,
        "endSec": 3.92
      },
      {
        "word": "puedes",
        "startSec": 3.973,
        "endSec": 4.24
      },
      {
        "word": "pedir",
        "startSec": 4.32,
        "endSec": 4.56
      },
      {
        "word": "la",
        "startSec": 4.6,
        "endSec": 4.64
      },
      {
        "word": "nacionalidad",
        "startSec": 4.72,
        "endSec": 5.36
      },
      {
        "word": "española",
        "startSec": 5.44,
        "endSec": 6.08
      },
      {
        "word": "con",
        "startSec": 6.24,
        "endSec": 6.4
      },
      {
        "word": "solo",
        "startSec": 6.48,
        "endSec": 6.72
      },
      {
        "word": "dos",
        "startSec": 6.96,
        "endSec": 7.2
      },
      {
        "word": "años",
        "startSec": 7.28,
        "endSec": 7.52
      },
      {
        "word": "de",
        "startSec": 7.6,
        "endSec": 7.64
      },
      {
        "word": "residencia",
        "startSec": 7.68,
        "endSec": 8.32
      },
      {
        "word": "legal",
        "startSec": 8.4,
        "endSec": 8.72
      },
      {
        "word": "y",
        "startSec": 8.88,
        "endSec": 8.96
      },
      {
        "word": "continuada?",
        "startSec": 9.04,
        "endSec": 9.92
      }
    ]
  },
  "urgencia": {
    "audioFile": "voz/01-urgencia.mp3",
    "durationSec": 13.18,
    "words": [
      {
        "word": "Eso",
        "startSec": 0,
        "endSec": 0.24
      },
      {
        "word": "sí,",
        "startSec": 0.4,
        "endSec": 0.96
      },
      {
        "word": "ten",
        "startSec": 1.08,
        "endSec": 1.2
      },
      {
        "word": "cuidado",
        "startSec": 1.28,
        "endSec": 1.68
      },
      {
        "word": "con",
        "startSec": 1.76,
        "endSec": 1.84
      },
      {
        "word": "algo:",
        "startSec": 1.92,
        "endSec": 2.64
      },
      {
        "word": "juntar",
        "startSec": 2.68,
        "endSec": 3.12
      },
      {
        "word": "los",
        "startSec": 3.2,
        "endSec": 3.28
      },
      {
        "word": "papeles",
        "startSec": 3.36,
        "endSec": 3.92
      },
      {
        "word": "lleva",
        "startSec": 4,
        "endSec": 4.32
      },
      {
        "word": "su",
        "startSec": 4.4,
        "endSec": 4.56
      },
      {
        "word": "tiempo.",
        "startSec": 4.6,
        "endSec": 5.36
      },
      {
        "word": "Algunos",
        "startSec": 5.48,
        "endSec": 5.92
      },
      {
        "word": "hay",
        "startSec": 6,
        "endSec": 6.08
      },
      {
        "word": "que",
        "startSec": 6.12,
        "endSec": 6.16
      },
      {
        "word": "legalizarlos,",
        "startSec": 6.24,
        "endSec": 7.36
      },
      {
        "word": "y",
        "startSec": 7.4,
        "endSec": 7.44
      },
      {
        "word": "otros",
        "startSec": 7.52,
        "endSec": 7.92
      },
      {
        "word": "caducan",
        "startSec": 8,
        "endSec": 8.4
      },
      {
        "word": "rapidísimo...",
        "startSec": 8.48,
        "endSec": 9.68
      },
      {
        "word": "así",
        "startSec": 9.8,
        "endSec": 9.96
      },
      {
        "word": "que",
        "startSec": 10,
        "endSec": 10.24
      },
      {
        "word": "cuanto",
        "startSec": 10.32,
        "endSec": 10.72
      },
      {
        "word": "antes",
        "startSec": 10.88,
        "endSec": 11.04
      },
      {
        "word": "te",
        "startSec": 11.12,
        "endSec": 11.2
      },
      {
        "word": "pongas",
        "startSec": 11.28,
        "endSec": 11.6
      },
      {
        "word": "con",
        "startSec": 11.68,
        "endSec": 11.76
      },
      {
        "word": "ello,",
        "startSec": 11.84,
        "endSec": 12.32
      },
      {
        "word": "mejor.",
        "startSec": 12.4,
        "endSec": 12.96
      }
    ]
  },
  "requisitos": [
    {
      "audioFile": "voz/02-req-1.mp3",
      "durationSec": 6.46,
      "words": [
        {
          "word": "Primero,",
          "startSec": 0,
          "endSec": 0.8
        },
        {
          "word": "llevar",
          "startSec": 0.88,
          "endSec": 1.2
        },
        {
          "word": "esos",
          "startSec": 1.28,
          "endSec": 1.52
        },
        {
          "word": "dos",
          "startSec": 1.6,
          "endSec": 1.76
        },
        {
          "word": "años",
          "startSec": 1.92,
          "endSec": 2.16
        },
        {
          "word": "de",
          "startSec": 2.2,
          "endSec": 2.24
        },
        {
          "word": "residencia",
          "startSec": 2.32,
          "endSec": 2.88
        },
        {
          "word": "legal",
          "startSec": 2.96,
          "endSec": 3.44
        },
        {
          "word": "y",
          "startSec": 3.52,
          "endSec": 3.6
        },
        {
          "word": "continuada,",
          "startSec": 3.68,
          "endSec": 4.64
        },
        {
          "word": "justo",
          "startSec": 4.8,
          "endSec": 5.12
        },
        {
          "word": "antes",
          "startSec": 5.28,
          "endSec": 5.44
        },
        {
          "word": "de",
          "startSec": 5.52,
          "endSec": 5.6
        },
        {
          "word": "pedirla.",
          "startSec": 5.68,
          "endSec": 6.32
        }
      ]
    },
    {
      "audioFile": "voz/03-req-2.mp3",
      "durationSec": 4.94,
      "words": [
        {
          "word": "Tu",
          "startSec": 0,
          "endSec": 0.16
        },
        {
          "word": "acta",
          "startSec": 0.24,
          "endSec": 0.48
        },
        {
          "word": "de",
          "startSec": 0.52,
          "endSec": 0.56
        },
        {
          "word": "nacimiento,",
          "startSec": 0.64,
          "endSec": 1.68
        },
        {
          "word": "bien",
          "startSec": 1.72,
          "endSec": 1.92
        },
        {
          "word": "legalizada",
          "startSec": 2.08,
          "endSec": 2.72
        },
        {
          "word": "y",
          "startSec": 2.8,
          "endSec": 2.88
        },
        {
          "word": "traducida",
          "startSec": 2.96,
          "endSec": 3.6
        },
        {
          "word": "si",
          "startSec": 3.68,
          "endSec": 3.84
        },
        {
          "word": "hace",
          "startSec": 3.92,
          "endSec": 4.08
        },
        {
          "word": "falta.",
          "startSec": 4.16,
          "endSec": 4.8
        }
      ]
    },
    {
      "audioFile": "voz/04-req-3.mp3",
      "durationSec": 11.1,
      "words": [
        {
          "word": "Los",
          "startSec": 0,
          "endSec": 0.16
        },
        {
          "word": "antecedentes",
          "startSec": 0.24,
          "endSec": 0.88
        },
        {
          "word": "penales",
          "startSec": 0.96,
          "endSec": 1.44
        },
        {
          "word": "de",
          "startSec": 1.48,
          "endSec": 1.52
        },
        {
          "word": "tu",
          "startSec": 1.6,
          "endSec": 1.68
        },
        {
          "word": "país,",
          "startSec": 1.76,
          "endSec": 2.48
        },
        {
          "word": "legalizados,",
          "startSec": 2.64,
          "endSec": 3.68
        },
        {
          "word": "y",
          "startSec": 3.72,
          "endSec": 3.76
        },
        {
          "word": "también",
          "startSec": 3.92,
          "endSec": 4.32
        },
        {
          "word": "los",
          "startSec": 4.48,
          "endSec": 4.64
        },
        {
          "word": "de",
          "startSec": 4.68,
          "endSec": 4.72
        },
        {
          "word": "España.",
          "startSec": 4.8,
          "endSec": 5.68
        },
        {
          "word": "Y",
          "startSec": 5.72,
          "endSec": 5.76
        },
        {
          "word": "mucho",
          "startSec": 5.92,
          "endSec": 6.32
        },
        {
          "word": "ojo",
          "startSec": 6.4,
          "endSec": 6.56
        },
        {
          "word": "aquí...",
          "startSec": 6.64,
          "endSec": 7.52
        },
        {
          "word": "que",
          "startSec": 7.56,
          "endSec": 7.6
        },
        {
          "word": "los",
          "startSec": 7.68,
          "endSec": 7.76
        },
        {
          "word": "de",
          "startSec": 7.8,
          "endSec": 7.84
        },
        {
          "word": "tu",
          "startSec": 7.92,
          "endSec": 8.08
        },
        {
          "word": "país",
          "startSec": 8.16,
          "endSec": 8.64
        },
        {
          "word": "suelen",
          "startSec": 8.68,
          "endSec": 9.04
        },
        {
          "word": "caducar",
          "startSec": 9.12,
          "endSec": 9.52
        },
        {
          "word": "a",
          "startSec": 9.56,
          "endSec": 9.6
        },
        {
          "word": "los",
          "startSec": 9.72,
          "endSec": 9.84
        },
        {
          "word": "tres",
          "startSec": 9.92,
          "endSec": 10.16
        },
        {
          "word": "meses.",
          "startSec": 10.24,
          "endSec": 10.96
        }
      ]
    },
    {
      "audioFile": "voz/05-req-4.mp3",
      "durationSec": 2.62,
      "words": [
        {
          "word": "Tener",
          "startSec": 0,
          "endSec": 0.32
        },
        {
          "word": "tu",
          "startSec": 0.4,
          "endSec": 0.48
        },
        {
          "word": "empadronamiento",
          "startSec": 0.6,
          "endSec": 1.44
        },
        {
          "word": "actualizado.",
          "startSec": 1.64,
          "endSec": 2.48
        }
      ]
    },
    {
      "audioFile": "voz/06-req-5.mp3",
      "durationSec": 3.1,
      "words": [
        {
          "word": "Que",
          "startSec": 0,
          "endSec": 0.08
        },
        {
          "word": "tu",
          "startSec": 0.16,
          "endSec": 0.24
        },
        {
          "word": "tarjeta",
          "startSec": 0.32,
          "endSec": 0.72
        },
        {
          "word": "de",
          "startSec": 0.8,
          "endSec": 0.88
        },
        {
          "word": "residencia",
          "startSec": 0.96,
          "endSec": 1.68
        },
        {
          "word": "esté",
          "startSec": 1.76,
          "endSec": 2.16
        },
        {
          "word": "en",
          "startSec": 2.24,
          "endSec": 2.32
        },
        {
          "word": "vigor.",
          "startSec": 2.4,
          "endSec": 2.96
        }
      ]
    },
    {
      "audioFile": "voz/07-req-6.mp3",
      "durationSec": 8.86,
      "words": [
        {
          "word": "Aprobar",
          "startSec": 0,
          "endSec": 0.48
        },
        {
          "word": "el",
          "startSec": 0.52,
          "endSec": 0.56
        },
        {
          "word": "examen",
          "startSec": 0.64,
          "endSec": 1.04
        },
        {
          "word": "cultural",
          "startSec": 1.12,
          "endSec": 1.68
        },
        {
          "word": "CCSE",
          "startSec": 1.92,
          "endSec": 3.04
        },
        {
          "word": "del",
          "startSec": 3.2,
          "endSec": 3.28
        },
        {
          "word": "Instituto",
          "startSec": 3.36,
          "endSec": 3.92
        },
        {
          "word": "Cervantes...",
          "startSec": 4,
          "endSec": 5.04
        },
        {
          "word": "que",
          "startSec": 5.12,
          "endSec": 5.2
        },
        {
          "word": "por",
          "startSec": 5.28,
          "endSec": 5.36
        },
        {
          "word": "cierto,",
          "startSec": 5.44,
          "endSec": 6.08
        },
        {
          "word": "del",
          "startSec": 6.16,
          "endSec": 6.24
        },
        {
          "word": "examen",
          "startSec": 6.36,
          "endSec": 6.72
        },
        {
          "word": "de",
          "startSec": 6.76,
          "endSec": 6.8
        },
        {
          "word": "idioma",
          "startSec": 6.88,
          "endSec": 7.2
        },
        {
          "word": "DELE",
          "startSec": 7.36,
          "endSec": 7.68
        },
        {
          "word": "te",
          "startSec": 7.84,
          "endSec": 7.92
        },
        {
          "word": "libras.",
          "startSec": 8,
          "endSec": 8.72
        }
      ]
    },
    {
      "audioFile": "voz/08-req-7.mp3",
      "durationSec": 3.42,
      "words": [
        {
          "word": "Y",
          "startSec": 0,
          "endSec": 0.16
        },
        {
          "word": "claro,",
          "startSec": 0.28,
          "endSec": 0.8
        },
        {
          "word": "demostrar",
          "startSec": 0.88,
          "endSec": 1.44
        },
        {
          "word": "buena",
          "startSec": 1.68,
          "endSec": 1.92
        },
        {
          "word": "conducta",
          "startSec": 2.08,
          "endSec": 2.56
        },
        {
          "word": "cívica.",
          "startSec": 2.64,
          "endSec": 3.28
        }
      ]
    }
  ],
  "cierre": {
    "audioFile": "voz/09-cierre.mp3",
    "durationSec": 5.58,
    "words": [
      {
        "word": "¿No",
        "startSec": 0,
        "endSec": 0.16
      },
      {
        "word": "sabes",
        "startSec": 0.24,
        "endSec": 0.48
      },
      {
        "word": "muy",
        "startSec": 0.56,
        "endSec": 0.72
      },
      {
        "word": "bien",
        "startSec": 0.8,
        "endSec": 0.96
      },
      {
        "word": "por",
        "startSec": 1.04,
        "endSec": 1.12
      },
      {
        "word": "dónde",
        "startSec": 1.2,
        "endSec": 1.36
      },
      {
        "word": "empezar?",
        "startSec": 1.44,
        "endSec": 2.32
      },
      {
        "word": "Escríbeme",
        "startSec": 2.4,
        "endSec": 2.88
      },
      {
        "word": "al",
        "startSec": 2.92,
        "endSec": 2.96
      },
      {
        "word": "interno...",
        "startSec": 3.04,
        "endSec": 4.08
      },
      {
        "word": "y",
        "startSec": 4.12,
        "endSec": 4.16
      },
      {
        "word": "te",
        "startSec": 4.24,
        "endSec": 4.4
      },
      {
        "word": "cuento",
        "startSec": 4.507,
        "endSec": 4.72
      },
      {
        "word": "más.",
        "startSec": 4.76,
        "endSec": 5.28
      }
    ]
  }
};
