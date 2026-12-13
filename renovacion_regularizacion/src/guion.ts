export const FPS = 30;

// Pon true solo si usas un public/voz.mp3 manual sin la API
export const HAY_VOZ = false;

export type Frase = { texto: string; seg: number };
export type Requisito = Frase & {
  titulo: string;
  nota?: string;
  sello?: string;
};

// Guion conversacional con etiquetas expresivas de actuación para ElevenLabs eleven_v4
// ([excited], [chuckles], [sighs], [warmly]) y muletillas reales para sonar 100% humano.
// Las etiquetas entre corchetes se interpretan por eleven_v4 y se filtran automáticamente del karaoke.
export const gancho: Frase = {
  texto:
    "[excited] Oye, si conseguiste tus papeles con la regularización de este año... ¡felicidades! [chuckles] Mmm, pero ojo: cuando cumpla el año, no se renueva sola... toca modificarla.",
  seg: 9,
};

export const urgencia: Frase = {
  texto:
    "[sighs] Y cuidado con esta trampa, que aquí cae muchísima gente: tu año no empieza cuando recogiste la tarjeta física... empieza desde el día que metiste la solicitud.",
  seg: 9,
};

export const requisitos: Requisito[] = [
  {
    titulo: "Presentar 60 días antes",
    nota: "Hasta 90 días después, pero con riesgo de multa",
    sello: "PLAZO CLAVE",
    texto:
      "A ver, apunta rápido. Primero: preséntalo en los sesenta días antes de que caduque, así tu permiso sigue activo mientras te responden.",
    seg: 7,
  },
  {
    titulo: "Salto a tarjeta de 4 años",
    nota: "Sin examen: pasas a residencia y trabajo ordinaria",
    sello: "¡4 AÑOS!",
    texto:
      "[warmly] Segundo: lo bueno es que no pides otro añito más... modificas a residencia y trabajo normal, ¡y te dan cuatro años!",
    seg: 7,
  },
  {
    titulo: "Contrato o alta de autónomo",
    nota: "Seguridad Social y Hacienda al corriente",
    sello: "ACTIVO",
    texto:
      "Tercero: necesitas estar trabajando con contrato o seguir dado de alta como autónomo, con tus pagos al día.",
    seg: 6,
  },
  {
    titulo: "Vida laboral y cotizaciones",
    nota: "Nóminas y certificado de cotización listos",
    sello: "REVISIÓN",
    texto:
      "Cuarto: ten a mano tu vida laboral y tus nóminas, porque Extranjería va a mirar que hayas cotizado este año.",
    seg: 6,
  },
  {
    titulo: "Plan B: Prórroga de 1 año",
    nota: "Si perdiste el empleo, inscríbete en el SEPE",
    sello: "SALVAVIDAS",
    texto:
      "[sighs] ¿Y si justo te quedaste sin trabajo? Tranquilo, quinto: puedes pedir prórroga de un año si estás apuntado al paro buscando empleo.",
    seg: 8,
  },
];

export const cierre: Frase = {
  texto:
    "[chuckles] Así que no lo dejes para el último día. ¿Quieres que miremos tu fecha y qué vía te toca? Escríbeme al interno... y lo vemos juntos.",
  seg: 8,
};

/** Limpia etiquetas actorales [chuckles], [sighs], etc. para mostrar texto limpio en pantalla */
export const limpiarEtiquetasVoz = (texto: string): string =>
  texto.replace(/\[[^\]]*\]\s*/g, "").replace(/\s+/g, " ").trim();

export const segRequisitos = requisitos.reduce((s, r) => s + r.seg, 0);
export const totalSeg = gancho.seg + urgencia.seg + segRequisitos + cierre.seg;
