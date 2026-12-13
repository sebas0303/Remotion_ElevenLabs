import { FPS, cierre, gancho, requisitos, urgencia } from "./guion";
import { VOZ_SYNC } from "./voz-sync";

const toFrames = (seg: number) => Math.max(15, Math.round(seg * FPS));

export const getSceneTimings = () => {
  const durGancho = toFrames(VOZ_SYNC?.gancho.durationSec ?? gancho.seg);
  const durUrgencia = toFrames(VOZ_SYNC?.urgencia.durationSec ?? urgencia.seg);
  const durRequisitosList = requisitos.map((r, i) =>
    toFrames(VOZ_SYNC?.requisitos[i]?.durationSec ?? r.seg)
  );
  const durRequisitos = durRequisitosList.reduce((acc, d) => acc + d, 0);
  const durCierre = toFrames(VOZ_SYNC?.cierre.durationSec ?? cierre.seg);

  const totalFrames = durGancho + durUrgencia + durRequisitos + durCierre;

  return {
    durGancho,
    durUrgencia,
    durRequisitosList,
    durRequisitos,
    durCierre,
    totalFrames,
  };
};
