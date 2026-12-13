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
  "generatedAt": "2026-12-12T22:44:13.161Z",
  "gancho": {
    "audioFile": "voz/00-gancho.mp3",
    "durationSec": 12.14,
    "words": [
      {
        "word": "Oye,",
        "startSec": 0.08,
        "endSec": 0.6
      },
      {
        "word": "si",
        "startSec": 0.72,
        "endSec": 0.8
      },
      {
        "word": "conseguiste",
        "startSec": 0.88,
        "endSec": 1.36
      },
      {
        "word": "tus",
        "startSec": 1.44,
        "endSec": 1.6
      },
      {
        "word": "papeles",
        "startSec": 1.64,
        "endSec": 2
      },
      {
        "word": "con",
        "startSec": 2.08,
        "endSec": 2.16
      },
      {
        "word": "la",
        "startSec": 2.2,
        "endSec": 2.24
      },
      {
        "word": "regularización",
        "startSec": 2.32,
        "endSec": 3.04
      },
      {
        "word": "de",
        "startSec": 3.08,
        "endSec": 3.12
      },
      {
        "word": "este",
        "startSec": 3.24,
        "endSec": 3.36
      },
      {
        "word": "año...",
        "startSec": 3.44,
        "endSec": 3.84
      },
      {
        "word": "¡felicidades!",
        "startSec": 4,
        "endSec": 5.2
      },
      {
        "word": "Mmm,",
        "startSec": 6.08,
        "endSec": 6.48
      },
      {
        "word": "pero",
        "startSec": 6.56,
        "endSec": 6.8
      },
      {
        "word": "ojo:",
        "startSec": 6.88,
        "endSec": 7.4
      },
      {
        "word": "cuando",
        "startSec": 7.6,
        "endSec": 7.92
      },
      {
        "word": "cumpla",
        "startSec": 8,
        "endSec": 8.24
      },
      {
        "word": "el",
        "startSec": 8.28,
        "endSec": 8.32
      },
      {
        "word": "año,",
        "startSec": 8.4,
        "endSec": 8.84
      },
      {
        "word": "no",
        "startSec": 8.96,
        "endSec": 9.04
      },
      {
        "word": "se",
        "startSec": 9.2,
        "endSec": 9.28
      },
      {
        "word": "renueva",
        "startSec": 9.36,
        "endSec": 9.76
      },
      {
        "word": "sola...",
        "startSec": 9.8,
        "endSec": 10.36
      },
      {
        "word": "toca",
        "startSec": 10.56,
        "endSec": 10.88
      },
      {
        "word": "modificarla.",
        "startSec": 10.96,
        "endSec": 11.92
      }
    ]
  },
  "urgencia": {
    "audioFile": "voz/01-urgencia.mp3",
    "durationSec": 12.46,
    "words": [
      {
        "word": "Y",
        "startSec": 0.96,
        "endSec": 1.04
      },
      {
        "word": "cuidado",
        "startSec": 1.12,
        "endSec": 1.6
      },
      {
        "word": "con",
        "startSec": 1.68,
        "endSec": 1.84
      },
      {
        "word": "esta",
        "startSec": 1.96,
        "endSec": 2.08
      },
      {
        "word": "trampa,",
        "startSec": 2.16,
        "endSec": 2.8
      },
      {
        "word": "que",
        "startSec": 2.84,
        "endSec": 2.88
      },
      {
        "word": "aquí",
        "startSec": 3,
        "endSec": 3.16
      },
      {
        "word": "cae",
        "startSec": 3.2,
        "endSec": 3.44
      },
      {
        "word": "muchísima",
        "startSec": 3.52,
        "endSec": 4.24
      },
      {
        "word": "gente:",
        "startSec": 4.4,
        "endSec": 5.2
      },
      {
        "word": "tu",
        "startSec": 5.28,
        "endSec": 5.36
      },
      {
        "word": "año",
        "startSec": 5.44,
        "endSec": 5.68
      },
      {
        "word": "no",
        "startSec": 5.84,
        "endSec": 5.92
      },
      {
        "word": "empieza",
        "startSec": 6,
        "endSec": 6.48
      },
      {
        "word": "cuando",
        "startSec": 6.56,
        "endSec": 6.8
      },
      {
        "word": "recogiste",
        "startSec": 6.88,
        "endSec": 7.44
      },
      {
        "word": "la",
        "startSec": 7.52,
        "endSec": 7.6
      },
      {
        "word": "tarjeta",
        "startSec": 7.68,
        "endSec": 8.08
      },
      {
        "word": "física...",
        "startSec": 8.16,
        "endSec": 9.04
      },
      {
        "word": "empieza",
        "startSec": 9.2,
        "endSec": 9.68
      },
      {
        "word": "desde",
        "startSec": 9.8,
        "endSec": 10
      },
      {
        "word": "el",
        "startSec": 10.08,
        "endSec": 10.16
      },
      {
        "word": "día",
        "startSec": 10.24,
        "endSec": 10.48
      },
      {
        "word": "que",
        "startSec": 10.56,
        "endSec": 10.64
      },
      {
        "word": "metiste",
        "startSec": 10.72,
        "endSec": 11.2
      },
      {
        "word": "la",
        "startSec": 11.28,
        "endSec": 11.36
      },
      {
        "word": "solicitud.",
        "startSec": 11.44,
        "endSec": 12.24
      }
    ]
  },
  "requisitos": [
    {
      "audioFile": "voz/02-req-1.mp3",
      "durationSec": 9.19,
      "words": [
        {
          "word": "A",
          "startSec": 0,
          "endSec": 0.08
        },
        {
          "word": "ver,",
          "startSec": 0.16,
          "endSec": 0.56
        },
        {
          "word": "apunta",
          "startSec": 0.64,
          "endSec": 0.96
        },
        {
          "word": "rápido.",
          "startSec": 1.04,
          "endSec": 1.44
        },
        {
          "word": "Primero:",
          "startSec": 1.76,
          "endSec": 2.56
        },
        {
          "word": "preséntalo",
          "startSec": 2.68,
          "endSec": 3.12
        },
        {
          "word": "en",
          "startSec": 3.16,
          "endSec": 3.2
        },
        {
          "word": "los",
          "startSec": 3.28,
          "endSec": 3.36
        },
        {
          "word": "sesenta",
          "startSec": 3.44,
          "endSec": 3.92
        },
        {
          "word": "días",
          "startSec": 4,
          "endSec": 4.4
        },
        {
          "word": "antes",
          "startSec": 4.48,
          "endSec": 4.8
        },
        {
          "word": "de",
          "startSec": 4.88,
          "endSec": 4.96
        },
        {
          "word": "que",
          "startSec": 5,
          "endSec": 5.04
        },
        {
          "word": "caduque,",
          "startSec": 5.12,
          "endSec": 5.92
        },
        {
          "word": "así",
          "startSec": 6.04,
          "endSec": 6.24
        },
        {
          "word": "tu",
          "startSec": 6.32,
          "endSec": 6.4
        },
        {
          "word": "permiso",
          "startSec": 6.52,
          "endSec": 6.88
        },
        {
          "word": "sigue",
          "startSec": 6.96,
          "endSec": 7.2
        },
        {
          "word": "activo",
          "startSec": 7.44,
          "endSec": 7.68
        },
        {
          "word": "mientras",
          "startSec": 7.76,
          "endSec": 8.08
        },
        {
          "word": "te",
          "startSec": 8.16,
          "endSec": 8.24
        },
        {
          "word": "responden.",
          "startSec": 8.48,
          "endSec": 9.04
        }
      ]
    },
    {
      "audioFile": "voz/03-req-2.mp3",
      "durationSec": 8.47,
      "words": [
        {
          "word": "Segundo:",
          "startSec": 0.16,
          "endSec": 0.88
        },
        {
          "word": "lo",
          "startSec": 1.12,
          "endSec": 1.2
        },
        {
          "word": "bueno",
          "startSec": 1.28,
          "endSec": 1.52
        },
        {
          "word": "es",
          "startSec": 1.6,
          "endSec": 1.68
        },
        {
          "word": "que",
          "startSec": 1.76,
          "endSec": 1.84
        },
        {
          "word": "no",
          "startSec": 1.92,
          "endSec": 2.08
        },
        {
          "word": "pides",
          "startSec": 2.187,
          "endSec": 2.4
        },
        {
          "word": "otro",
          "startSec": 2.48,
          "endSec": 2.64
        },
        {
          "word": "añito",
          "startSec": 2.72,
          "endSec": 3.04
        },
        {
          "word": "más...",
          "startSec": 3.08,
          "endSec": 3.56
        },
        {
          "word": "modificas",
          "startSec": 3.76,
          "endSec": 4.32
        },
        {
          "word": "a",
          "startSec": 4.36,
          "endSec": 4.4
        },
        {
          "word": "residencia",
          "startSec": 4.52,
          "endSec": 5.12
        },
        {
          "word": "y",
          "startSec": 5.2,
          "endSec": 5.28
        },
        {
          "word": "trabajo",
          "startSec": 5.36,
          "endSec": 5.76
        },
        {
          "word": "normal,",
          "startSec": 5.84,
          "endSec": 6.48
        },
        {
          "word": "¡y",
          "startSec": 6.507,
          "endSec": 6.56
        },
        {
          "word": "te",
          "startSec": 6.64,
          "endSec": 6.72
        },
        {
          "word": "dan",
          "startSec": 6.8,
          "endSec": 7.04
        },
        {
          "word": "cuatro",
          "startSec": 7.12,
          "endSec": 7.52
        },
        {
          "word": "años!",
          "startSec": 7.68,
          "endSec": 8.32
        }
      ]
    },
    {
      "audioFile": "voz/04-req-3.mp3",
      "durationSec": 8.31,
      "words": [
        {
          "word": "Tercero:",
          "startSec": 0,
          "endSec": 0.64
        },
        {
          "word": "necesitas",
          "startSec": 1.04,
          "endSec": 1.6
        },
        {
          "word": "estar",
          "startSec": 1.68,
          "endSec": 1.92
        },
        {
          "word": "trabajando",
          "startSec": 2,
          "endSec": 2.56
        },
        {
          "word": "con",
          "startSec": 2.64,
          "endSec": 2.8
        },
        {
          "word": "contrato",
          "startSec": 2.88,
          "endSec": 3.52
        },
        {
          "word": "o",
          "startSec": 3.68,
          "endSec": 3.76
        },
        {
          "word": "seguir",
          "startSec": 3.84,
          "endSec": 4.16
        },
        {
          "word": "dado",
          "startSec": 4.32,
          "endSec": 4.56
        },
        {
          "word": "de",
          "startSec": 4.64,
          "endSec": 4.72
        },
        {
          "word": "alta",
          "startSec": 4.8,
          "endSec": 5.04
        },
        {
          "word": "como",
          "startSec": 5.2,
          "endSec": 5.36
        },
        {
          "word": "autónomo,",
          "startSec": 5.48,
          "endSec": 6.32
        },
        {
          "word": "con",
          "startSec": 6.4,
          "endSec": 6.48
        },
        {
          "word": "tus",
          "startSec": 6.56,
          "endSec": 6.72
        },
        {
          "word": "pagos",
          "startSec": 6.8,
          "endSec": 7.2
        },
        {
          "word": "al",
          "startSec": 7.36,
          "endSec": 7.52
        },
        {
          "word": "día.",
          "startSec": 7.6,
          "endSec": 8.16
        }
      ]
    },
    {
      "audioFile": "voz/05-req-4.mp3",
      "durationSec": 7.99,
      "words": [
        {
          "word": "Cuarto:",
          "startSec": 0,
          "endSec": 0.96
        },
        {
          "word": "ten",
          "startSec": 1.04,
          "endSec": 1.2
        },
        {
          "word": "a",
          "startSec": 1.24,
          "endSec": 1.28
        },
        {
          "word": "mano",
          "startSec": 1.4,
          "endSec": 1.6
        },
        {
          "word": "tu",
          "startSec": 1.68,
          "endSec": 1.76
        },
        {
          "word": "vida",
          "startSec": 1.88,
          "endSec": 2
        },
        {
          "word": "laboral",
          "startSec": 2.08,
          "endSec": 2.64
        },
        {
          "word": "y",
          "startSec": 2.68,
          "endSec": 2.72
        },
        {
          "word": "tus",
          "startSec": 2.8,
          "endSec": 2.96
        },
        {
          "word": "nóminas,",
          "startSec": 3.04,
          "endSec": 3.84
        },
        {
          "word": "porque",
          "startSec": 3.96,
          "endSec": 4.16
        },
        {
          "word": "Extranjería",
          "startSec": 4.28,
          "endSec": 5.04
        },
        {
          "word": "va",
          "startSec": 5.2,
          "endSec": 5.28
        },
        {
          "word": "a",
          "startSec": 5.36,
          "endSec": 5.4
        },
        {
          "word": "mirar",
          "startSec": 5.44,
          "endSec": 5.76
        },
        {
          "word": "que",
          "startSec": 5.84,
          "endSec": 6
        },
        {
          "word": "hayas",
          "startSec": 6.12,
          "endSec": 6.32
        },
        {
          "word": "cotizado",
          "startSec": 6.4,
          "endSec": 6.96
        },
        {
          "word": "este",
          "startSec": 7.12,
          "endSec": 7.28
        },
        {
          "word": "año.",
          "startSec": 7.36,
          "endSec": 7.84
        }
      ]
    },
    {
      "audioFile": "voz/06-req-5.mp3",
      "durationSec": 9.83,
      "words": [
        {
          "word": "¿Y",
          "startSec": 0.96,
          "endSec": 1.04
        },
        {
          "word": "si",
          "startSec": 1.12,
          "endSec": 1.2
        },
        {
          "word": "justo",
          "startSec": 1.36,
          "endSec": 1.68
        },
        {
          "word": "te",
          "startSec": 1.76,
          "endSec": 1.84
        },
        {
          "word": "quedaste",
          "startSec": 1.92,
          "endSec": 2.32
        },
        {
          "word": "sin",
          "startSec": 2.4,
          "endSec": 2.48
        },
        {
          "word": "trabajo?",
          "startSec": 2.56,
          "endSec": 3.12
        },
        {
          "word": "Tranquilo,",
          "startSec": 3.6,
          "endSec": 4.16
        },
        {
          "word": "quinto:",
          "startSec": 4.2,
          "endSec": 4.96
        },
        {
          "word": "puedes",
          "startSec": 5.013,
          "endSec": 5.28
        },
        {
          "word": "pedir",
          "startSec": 5.36,
          "endSec": 5.6
        },
        {
          "word": "prórroga",
          "startSec": 5.68,
          "endSec": 6.16
        },
        {
          "word": "de",
          "startSec": 6.24,
          "endSec": 6.32
        },
        {
          "word": "un",
          "startSec": 6.4,
          "endSec": 6.48
        },
        {
          "word": "año",
          "startSec": 6.56,
          "endSec": 6.88
        },
        {
          "word": "si",
          "startSec": 6.96,
          "endSec": 7.04
        },
        {
          "word": "estás",
          "startSec": 7.12,
          "endSec": 7.44
        },
        {
          "word": "apuntado",
          "startSec": 7.52,
          "endSec": 7.92
        },
        {
          "word": "al",
          "startSec": 8,
          "endSec": 8.08
        },
        {
          "word": "paro",
          "startSec": 8.16,
          "endSec": 8.48
        },
        {
          "word": "buscando",
          "startSec": 8.6,
          "endSec": 8.96
        },
        {
          "word": "empleo.",
          "startSec": 9.16,
          "endSec": 9.68
        }
      ]
    }
  ],
  "cierre": {
    "audioFile": "voz/07-cierre.mp3",
    "durationSec": 9.84,
    "words": [
      {
        "word": "Así",
        "startSec": 0.8,
        "endSec": 1.04
      },
      {
        "word": "que",
        "startSec": 1.12,
        "endSec": 1.28
      },
      {
        "word": "no",
        "startSec": 1.52,
        "endSec": 1.6
      },
      {
        "word": "lo",
        "startSec": 1.68,
        "endSec": 1.76
      },
      {
        "word": "dejes",
        "startSec": 1.84,
        "endSec": 2.08
      },
      {
        "word": "para",
        "startSec": 2.16,
        "endSec": 2.24
      },
      {
        "word": "el",
        "startSec": 2.32,
        "endSec": 2.4
      },
      {
        "word": "último",
        "startSec": 2.44,
        "endSec": 2.72
      },
      {
        "word": "día.",
        "startSec": 2.8,
        "endSec": 3.12
      },
      {
        "word": "¿Quieres",
        "startSec": 3.6,
        "endSec": 3.84
      },
      {
        "word": "que",
        "startSec": 3.92,
        "endSec": 4
      },
      {
        "word": "miremos",
        "startSec": 4.04,
        "endSec": 4.4
      },
      {
        "word": "tu",
        "startSec": 4.48,
        "endSec": 4.56
      },
      {
        "word": "fecha",
        "startSec": 4.64,
        "endSec": 4.96
      },
      {
        "word": "y",
        "startSec": 5.04,
        "endSec": 5.12
      },
      {
        "word": "qué",
        "startSec": 5.2,
        "endSec": 5.36
      },
      {
        "word": "vía",
        "startSec": 5.4,
        "endSec": 5.6
      },
      {
        "word": "te",
        "startSec": 5.68,
        "endSec": 5.76
      },
      {
        "word": "toca?",
        "startSec": 5.8,
        "endSec": 6.16
      },
      {
        "word": "Escríbeme",
        "startSec": 6.56,
        "endSec": 7.04
      },
      {
        "word": "al",
        "startSec": 7.08,
        "endSec": 7.12
      },
      {
        "word": "interno...",
        "startSec": 7.2,
        "endSec": 8.24
      },
      {
        "word": "y",
        "startSec": 8.28,
        "endSec": 8.32
      },
      {
        "word": "lo",
        "startSec": 8.4,
        "endSec": 8.48
      },
      {
        "word": "vemos",
        "startSec": 8.56,
        "endSec": 8.72
      },
      {
        "word": "juntos.",
        "startSec": 8.8,
        "endSec": 9.52
      }
    ]
  }
};
