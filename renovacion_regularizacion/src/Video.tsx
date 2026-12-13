import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AUDIO_ASSETS } from "./audio-assets";
import {
  FPS,
  HAY_VOZ,
  cierre,
  gancho,
  requisitos,
  urgencia,
  type Requisito,
} from "./guion";
import {
  FONT_BODY,
  FONT_DISPLAY,
  FlashBurstEffect,
  IconBadge,
  KaraokeSubtitulo,
  KineticWords,
  PALETTE,
  ReelsBackground,
  SceneTransitionShell,
  SlashWipeTransition,
} from "./MotionPrimitives";
import { getSceneTimings } from "./timings";
import { VOZ_SYNC, type WordTiming } from "./voz-sync";

const REQUIREMENT_ICONS: Array<
  "calendar" | "upgrade" | "briefcase" | "doc" | "shield"
> = ["calendar", "upgrade", "briefcase", "doc", "shield"];

/**
 * Encuentra el frame exacto en que se pronuncia una palabra clave del bloque
 * para sincronizar entradas de tarjetas y efectos de sonido al habla real.
 */
function findWordFrame(
  words: WordTiming[] | undefined,
  regex: RegExp,
  fallbackFrame: number
): number {
  if (!words || words.length === 0) return fallbackFrame;
  const hit = words.find((w) => regex.test(w.word));
  if (!hit) return fallbackFrame;
  return Math.max(0, Math.round(hit.startSec * FPS));
}

/* -------------------------------------------------------------------------- */
/* ESCENA 1: GANCHO                                                           */
/* -------------------------------------------------------------------------- */
const Gancho: React.FC<{
  congratsFrame: number;
  heroFrame: number;
}> = ({ congratsFrame, heroFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgePop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const congratsPop = spring({
    frame: frame - congratsFrame,
    fps,
    config: { damping: 13, stiffness: 210, mass: 0.7 },
  });

  const heroSlam = spring({
    frame: frame - heroFrame,
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.8 },
  });

  const ojoSticker = spring({
    frame: frame - (heroFrame + 10),
    fps,
    config: { damping: 9, stiffness: 260, mass: 0.6 },
  });

  const upgradePop = spring({
    frame: frame - (heroFrame + 24),
    fps,
    config: { damping: 13, stiffness: 195 },
  });

  const shimmerX = interpolate(
    frame,
    [congratsFrame + 6, congratsFrame + 66],
    [-120, 220],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const arrowPulse = Math.sin(frame / 5) * 8;

  return (
    <AbsoluteFill style={{ padding: "125px 72px 0" }}>
      {/* Top topic badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          alignSelf: "flex-start",
          gap: 16,
          background: "rgba(255, 255, 255, 0.08)",
          border: "2px solid rgba(255, 200, 44, 0.48)",
          borderRadius: 999,
          padding: "14px 28px",
          transform: `scale(${badgePop})`,
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.35)",
        }}
      >
        <IconBadge type="spain" size={34} />
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 27,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: PALETTE.goldBright,
            textTransform: "uppercase",
          }}
        >
          Regularización 2026
        </span>
      </div>

      {/* Kinetic Hook Title */}
      <div style={{ marginTop: 40 }}>
        <KineticWords
          text="¿Conseguiste tus papeles?"
          startFrame={4}
          stagger={4}
          fontSize={88}
          uppercase
          highlightWords={["papeles?"]}
          highlightColor={PALETTE.gold}
        />
      </div>

      {/* Celebration Pill synced to "¡felicidades!" */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          marginTop: 34,
          borderRadius: 26,
          padding: "22px 32px",
          background: "rgba(255, 255, 255, 0.96)",
          color: PALETTE.ink,
          display: "flex",
          alignItems: "center",
          gap: 20,
          boxShadow: "0 18px 46px rgba(0, 0, 0, 0.42)",
          transform: `translateY(${interpolate(
            congratsPop,
            [0, 1],
            [45, 0]
          )}px) scale(${interpolate(congratsPop, [0, 1], [0.9, 1])})`,
          opacity: congratsPop,
        }}
      >
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: 16,
            background: "rgba(16, 217, 139, 0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconBadge type="check" size={32} color="#068A58" />
        </div>
        <div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 23,
              fontWeight: 700,
              color: "#068A58",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            ¡Felicidades por tu permiso!
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 35,
              fontWeight: 900,
              color: PALETTE.ink,
              letterSpacing: "-0.02em",
            }}
          >
            Tienes 1 año de residencia inicial
          </div>
        </div>

        {/* Light sweep shimmer */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${shimmerX}%`,
            width: "35%",
            background:
              "linear-gradient(90deg, transparent, rgba(255, 200, 44, 0.45), transparent)",
            transform: "skewX(-20deg)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Centerpiece Hero Impact Box synced to "ojo / no se renueva sola / modificarla" */}
      <div
        style={{
          position: "relative",
          marginTop: 46,
          borderRadius: 40,
          padding: "44px 48px 42px",
          background:
            "linear-gradient(135deg, rgba(255, 200, 44, 0.17) 0%, rgba(255, 42, 75, 0.14) 100%)",
          border: "3px solid rgba(255, 200, 44, 0.6)",
          boxShadow:
            "0 28px 70px rgba(0, 0, 0, 0.58), inset 0 0 40px rgba(255, 200, 44, 0.12)",
          transform: `scale(${interpolate(
            heroSlam,
            [0, 1],
            [0.58, 1]
          )}) rotate(${interpolate(heroSlam, [0, 1], [-4, 0])}deg)`,
          opacity: interpolate(frame, [heroFrame - 1, heroFrame + 5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <FlashBurstEffect
          startFrame={heroFrame + 1}
          durationInFrames={30}
          color={PALETTE.gold}
          borderRadius={40}
        />

        {/* Tilted "¡NO SE RENUEVA SOLA!" sticker */}
        <div
          style={{
            position: "absolute",
            top: -28,
            right: 34,
            background: PALETTE.crimson,
            color: PALETTE.paper,
            fontFamily: FONT_DISPLAY,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: "0.05em",
            padding: "10px 26px",
            borderRadius: 18,
            boxShadow: "0 12px 28px rgba(255, 42, 75, 0.55)",
            transform: `scale(${ojoSticker}) rotate(5deg)`,
          }}
        >
          ¡NO ES AUTOMÁTICA!
        </div>

        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 30,
            fontWeight: 700,
            color: PALETTE.goldBright,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}
        >
          Al cumplir el primer año toca:
        </div>

        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_DISPLAY,
            fontSize: 112,
            fontWeight: 900,
            lineHeight: 0.96,
            letterSpacing: "-0.04em",
            background: `linear-gradient(180deg, #FFF3B0 0%, ${PALETTE.gold} 55%, #FF9F1C 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 12px 28px rgba(255, 200, 44, 0.35))",
          }}
        >
          MODIFICARLA
        </div>

        {/* Visual Jump Pill: 1 AÑO -> 4 AÑOS */}
        <div
          style={{
            marginTop: 28,
            display: "flex",
            alignItems: "center",
            gap: 20,
            transform: `scale(${interpolate(upgradePop, [0, 1], [0.85, 1])})`,
            opacity: upgradePop,
          }}
        >
          <div
            style={{
              background: "rgba(255, 255, 255, 0.12)",
              border: "2px solid rgba(255, 255, 255, 0.25)",
              borderRadius: 18,
              padding: "12px 24px",
              fontFamily: FONT_DISPLAY,
              fontSize: 34,
              fontWeight: 800,
              color: PALETTE.paper,
            }}
          >
            1 AÑO
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 44,
              fontWeight: 900,
              color: PALETTE.gold,
              transform: `translateX(${arrowPulse}px)`,
            }}
          >
            →
          </div>
          <div
            style={{
              background: PALETTE.emerald,
              borderRadius: 18,
              padding: "12px 28px",
              fontFamily: FONT_DISPLAY,
              fontSize: 36,
              fontWeight: 900,
              color: PALETTE.ink,
              boxShadow: "0 10px 28px rgba(16, 217, 139, 0.4)",
            }}
          >
            TARJETA DE 4 AÑOS
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* ESCENA 2: URGENCIA (LA TRAMPA DEL CALENDARIO)                              */
/* -------------------------------------------------------------------------- */
const Urgencia: React.FC<{
  card1Frame: number;
  card2Frame: number;
  ctaFrame: number;
}> = ({ card1Frame, card2Frame, ctaFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const alertPop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });
  const card1 = spring({
    frame: frame - card1Frame,
    fps,
    config: { damping: 13, stiffness: 190 },
  });
  const card2 = spring({
    frame: frame - card2Frame,
    fps,
    config: { damping: 13, stiffness: 190 },
  });
  const ctaSlam = spring({
    frame: frame - ctaFrame,
    fps,
    config: { damping: 11, stiffness: 230 },
  });

  const arrowNudge = Math.sin(frame / 5) * 10;

  return (
    <AbsoluteFill style={{ padding: "140px 72px 0" }}>
      {/* Pulsing Warning Pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          alignSelf: "flex-start",
          gap: 14,
          background: "rgba(255, 42, 75, 0.18)",
          border: `2px solid ${PALETTE.crimson}`,
          borderRadius: 999,
          padding: "12px 28px",
          transform: `scale(${alertPop})`,
          boxShadow: "0 0 32px rgba(255, 42, 75, 0.35)",
        }}
      >
        <IconBadge type="alert" size={32} color={PALETTE.crimson} />
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 27,
            fontWeight: 900,
            letterSpacing: "0.06em",
            color: "#FF8FA3",
            textTransform: "uppercase",
          }}
        >
          ¡La trampa de la fecha!
        </span>
      </div>

      {/* Big Headline */}
      <div style={{ marginTop: 38 }}>
        <KineticWords
          text="¿Desde cuándo cuenta tu año?"
          startFrame={6}
          stagger={3}
          fontSize={84}
          uppercase
          highlightWords={["cuándo"]}
          highlightColor={PALETTE.gold}
        />
      </div>

      {/* Alternating Slide-in Comparison Cards */}
      <div
        style={{
          marginTop: 54,
          display: "flex",
          flexDirection: "column",
          gap: 30,
        }}
      >
        {/* Wrong assumption card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 26,
            background: "rgba(255, 42, 75, 0.09)",
            border: "2px solid rgba(255, 42, 75, 0.45)",
            borderLeft: `14px solid ${PALETTE.crimson}`,
            borderRadius: 28,
            padding: "30px 34px",
            boxShadow: "0 20px 44px rgba(0, 0, 0, 0.4)",
            transform: `translateX(${interpolate(card1, [0, 1], [-150, 0])}px)`,
            opacity: card1,
          }}
        >
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 22,
              background: "rgba(255, 42, 75, 0.22)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconBadge type="id" size={44} color={PALETTE.crimson} />
          </div>
          <div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 44,
                fontWeight: 800,
                color: PALETTE.paper,
                lineHeight: 1.12,
              }}
            >
              NO al recoger la tarjeta
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 27,
                fontWeight: 600,
                color: "#FF8FA3",
                marginTop: 6,
              }}
            >
              La entrega física de tu TIE no inicia el año
            </div>
          </div>
        </div>

        {/* True rule card */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 26,
            background: "rgba(16, 217, 139, 0.10)",
            border: `2px solid ${PALETTE.emerald}`,
            borderLeft: `14px solid ${PALETTE.emerald}`,
            borderRadius: 28,
            padding: "30px 34px",
            boxShadow: "0 20px 44px rgba(0, 0, 0, 0.4)",
            transform: `translateX(${interpolate(card2, [0, 1], [150, 0])}px)`,
            opacity: card2,
          }}
        >
          <FlashBurstEffect
            startFrame={card2Frame + 2}
            durationInFrames={24}
            color={PALETTE.emerald}
            borderRadius={28}
          />
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 22,
              background: "rgba(16, 217, 139, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconBadge type="calendar" size={44} color={PALETTE.emerald} />
          </div>
          <div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 44,
                fontWeight: 800,
                color: PALETTE.paper,
                lineHeight: 1.12,
              }}
            >
              SÍ desde tu solicitud
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 27,
                fontWeight: 600,
                color: "#6EE7B7",
                marginTop: 6,
              }}
            >
              Se retrotrae al día en que metiste papeles
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Punch Banner */}
      <div
        style={{
          marginTop: 52,
          borderRadius: 28,
          background: `linear-gradient(90deg, ${PALETTE.gold} 0%, ${PALETTE.goldBright} 100%)`,
          padding: "28px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 20px 50px rgba(255, 200, 44, 0.35)",
          transform: `scale(${interpolate(ctaSlam, [0, 1], [0.72, 1])})`,
          opacity: ctaSlam,
        }}
      >
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 42,
            fontWeight: 900,
            color: PALETTE.ink,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          Mira la validez en tu TIE
        </span>
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 50,
            fontWeight: 900,
            color: PALETTE.ink,
            transform: `translateX(${arrowNudge}px)`,
          }}
        >
          →
        </span>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* ESCENA 3: LAS 5 CLAVES (HERO CARD + LIVE CHECKLIST)                        */
/* -------------------------------------------------------------------------- */
const ActiveRequirementHero: React.FC<{
  req: Requisito;
  index: number;
  durationInFrames: number;
}> = ({ req, index, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEnter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 215, mass: 0.75 },
  });

  const stampSlam = spring({
    frame: frame - 15,
    fps,
    config: { damping: 9, stiffness: 260, mass: 0.6 },
  });

  const barProgress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle internal shimmer flash on card switch
  const switchFlash = interpolate(frame, [0, 10], [0.35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isWarning = req.nota?.toLowerCase().includes("multa");
  const isBonus =
    req.nota?.toLowerCase().includes("sin examen") ||
    req.sello?.includes("4 AÑOS");
  const iconType = REQUIREMENT_ICONS[index % REQUIREMENT_ICONS.length];
  const stampColor = isBonus ? "#059669" : PALETTE.crimson;

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 36,
        background: PALETTE.bgCard,
        color: PALETTE.ink,
        padding: "38px 42px 44px",
        boxShadow: "0 26px 65px rgba(0, 0, 0, 0.55)",
        transform: `translateY(${interpolate(
          cardEnter,
          [0, 1],
          [55, 0]
        )}px) scale(${interpolate(cardEnter, [0, 1], [0.9, 1])})`,
        opacity: cardEnter,
      }}
    >
      {/* Entry highlight flash */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(135deg, rgba(255, 200, 44, ${switchFlash}), transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Top Row: Step Number + Icon + Elastic Stamp */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              background: PALETTE.ink,
              color: PALETTE.gold,
              fontFamily: FONT_DISPLAY,
              fontSize: 30,
              fontWeight: 900,
              padding: "10px 22px",
              borderRadius: 16,
              letterSpacing: "0.04em",
            }}
          >
            CLAVE 0{index + 1}
          </div>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 16,
              background: "rgba(11, 19, 43, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconBadge type={iconType} size={34} color={PALETTE.ink} />
          </div>
        </div>

        {/* Elastic Stamp Slam */}
        <div
          style={{
            border: `5px solid ${stampColor}`,
            borderRadius: 16,
            padding: "6px 22px",
            fontFamily: FONT_DISPLAY,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: "0.06em",
            color: stampColor,
            textTransform: "uppercase",
            opacity: interpolate(frame, [14, 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `rotate(-7deg) scale(${interpolate(
              stampSlam,
              [0, 1],
              [2.1, 1]
            )})`,
            background: isBonus
              ? "rgba(16, 217, 139, 0.1)"
              : "rgba(255, 42, 75, 0.06)",
          }}
        >
          ✓ {req.sello || "CLAVE"}
        </div>
      </div>

      {/* Requirement Title */}
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 52,
          fontWeight: 900,
          lineHeight: 1.08,
          letterSpacing: "-0.025em",
          color: PALETTE.ink,
        }}
      >
        {req.titulo}
      </div>

      {/* Highlighted Note Chip */}
      {req.nota && (
        <div
          style={{
            marginTop: 20,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 22px",
            borderRadius: 16,
            background: isWarning
              ? "rgba(255, 42, 75, 0.13)"
              : isBonus
              ? "rgba(16, 217, 139, 0.16)"
              : "rgba(11, 19, 43, 0.08)",
            color: isWarning
              ? PALETTE.crimsonDark
              : isBonus
              ? "#067A4F"
              : PALETTE.inkMuted,
            fontFamily: FONT_BODY,
            fontSize: 29,
            fontWeight: 700,
          }}
        >
          <IconBadge
            type={isWarning ? "alert" : isBonus ? "check" : "star"}
            size={28}
            color={
              isWarning
                ? PALETTE.crimsonDark
                : isBonus
                ? "#067A4F"
                : PALETTE.inkMuted
            }
          />
          <span>{req.nota}</span>
        </div>
      )}

      {/* Bottom per-card timer bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 11,
          background: "rgba(11, 19, 43, 0.1)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${barProgress}%`,
            background: `linear-gradient(90deg, ${PALETTE.crimson}, ${PALETTE.gold})`,
          }}
        />
      </div>
    </div>
  );
};

const Requisitos: React.FC<{ durList: number[] }> = ({ durList }) => {
  const frame = useCurrentFrame();
  const inicios = durList.map((_, i) =>
    durList.slice(0, i).reduce((acc, d) => acc + d, 0)
  );

  let activeIndex = 0;
  for (let i = 0; i < inicios.length; i++) {
    if (frame >= inicios[i]) {
      activeIndex = i;
    }
  }

  return (
    <AbsoluteFill style={{ padding: "110px 68px 0" }}>
      {/* Header + Live Counter */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <KineticWords
          text="5 claves para renovar"
          startFrame={0}
          stagger={3}
          fontSize={62}
          uppercase
          highlightWords={["claves"]}
          highlightColor={PALETTE.gold}
        />
        <div
          style={{
            background: PALETTE.gold,
            color: PALETTE.ink,
            fontFamily: FONT_DISPLAY,
            fontSize: 36,
            fontWeight: 900,
            padding: "10px 26px",
            borderRadius: 999,
            boxShadow: "0 10px 28px rgba(255, 200, 44, 0.4)",
            flexShrink: 0,
          }}
        >
          0{activeIndex + 1} / 0{requisitos.length}
        </div>
      </div>

      {/* Segmented Step Bar */}
      <div
        style={{
          display: "flex",
          gap: 14,
          marginTop: 24,
          marginBottom: 30,
        }}
      >
        {requisitos.map((r, i) => {
          const isDone = i < activeIndex;
          const isCurrent = i === activeIndex;
          return (
            <div
              key={r.titulo}
              style={{
                flex: 1,
                height: 13,
                borderRadius: 999,
                background: isDone
                  ? PALETTE.emerald
                  : isCurrent
                  ? PALETTE.gold
                  : "rgba(255, 255, 255, 0.16)",
                boxShadow: isCurrent
                  ? "0 0 18px rgba(255, 200, 44, 0.75)"
                  : "none",
              }}
            />
          );
        })}
      </div>

      {/* Featured Active Requirement Hero Card */}
      <div style={{ minHeight: 355 }}>
        {requisitos.map((r, i) => (
          <Sequence
            key={r.titulo}
            from={inicios[i]}
            durationInFrames={durList[i]}
            layout="none"
          >
            <ActiveRequirementHero
              req={r}
              index={i}
              durationInFrames={durList[i]}
            />
          </Sequence>
        ))}
      </div>

      {/* Live 5-Item Checklist Tracker */}
      <div
        style={{
          marginTop: 34,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {requisitos.map((r, i) => {
          const isDone = i < activeIndex;
          const isCurrent = i === activeIndex;

          return (
            <div
              key={r.titulo}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 28px",
                borderRadius: 22,
                background: isCurrent
                  ? "rgba(255, 200, 44, 0.17)"
                  : isDone
                  ? "rgba(16, 217, 139, 0.11)"
                  : "rgba(255, 255, 255, 0.045)",
                border: isCurrent
                  ? `2.5px solid ${PALETTE.gold}`
                  : isDone
                  ? "2px solid rgba(16, 217, 139, 0.38)"
                  : "2px solid rgba(255, 255, 255, 0.08)",
                opacity: isCurrent ? 1 : isDone ? 0.92 : 0.4,
                transform: `scale(${isCurrent ? 1.02 : 1})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: isDone
                      ? PALETTE.emerald
                      : isCurrent
                      ? PALETTE.gold
                      : "rgba(255, 255, 255, 0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_DISPLAY,
                    fontSize: 23,
                    fontWeight: 900,
                    color: PALETTE.ink,
                    flexShrink: 0,
                  }}
                >
                  {isDone ? (
                    <IconBadge type="check" size={24} color={PALETTE.ink} />
                  ) : (
                    i + 1
                  )}
                </div>
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 34,
                    fontWeight: isCurrent ? 800 : 600,
                    color: PALETTE.paper,
                  }}
                >
                  {r.titulo}
                </span>
              </div>

              {isCurrent && (
                <span
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 20,
                    fontWeight: 900,
                    letterSpacing: "0.08em",
                    background: PALETTE.gold,
                    color: PALETTE.ink,
                    padding: "7px 16px",
                    borderRadius: 999,
                  }}
                >
                  AHORA
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Synced Karaoke Captions, Voiceover & Micro-Transition SFX */}
      {requisitos.map((r, i) => {
        const reqSync = VOZ_SYNC?.requisitos[i];
        return (
          <Sequence
            key={`sub-${r.titulo}`}
            from={inicios[i]}
            durationInFrames={durList[i]}
            layout="none"
          >
            {reqSync && <Audio src={staticFile(reqSync.audioFile)} />}
            {i > 0 && AUDIO_ASSETS.step && (
              <Audio src={staticFile(AUDIO_ASSETS.step)} volume={0.16} />
            )}
            {AUDIO_ASSETS.stamp && (
              <Sequence from={15} durationInFrames={25} layout="none">
                <Audio src={staticFile(AUDIO_ASSETS.stamp)} volume={0.13} />
              </Sequence>
            )}
            <KaraokeSubtitulo
              texto={r.texto}
              durationInFrames={durList[i]}
              wordsTiming={reqSync?.words}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* ESCENA 4: CIERRE (CTA EXPLOSIVO)                                           */
/* -------------------------------------------------------------------------- */
const Cierre: React.FC<{ cardFrame: number; buttonFrame: number }> = ({
  cardFrame,
  buttonFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const iconBounce = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 200 },
  });

  const cardSlam = spring({
    frame: frame - cardFrame,
    fps,
    config: { damping: 12, stiffness: 210 },
  });

  const buttonPop = spring({
    frame: frame - buttonFrame,
    fps,
    config: { damping: 11, stiffness: 240 },
  });

  const pulseScale = 1 + Math.sin(frame / 7) * 0.025;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 72px 170px",
      }}
    >
      {/* Floating Glowing Chat Icon */}
      <div
        style={{
          width: 136,
          height: 136,
          borderRadius: 38,
          background: `linear-gradient(135deg, ${PALETTE.gold} 0%, #FF9F1C 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 24px 60px rgba(255, 200, 44, 0.45)",
          transform: `scale(${iconBounce}) rotate(${interpolate(
            iconBounce,
            [0, 1],
            [-18, -4]
          )}deg)`,
          marginBottom: 42,
        }}
      >
        <IconBadge type="chat" size={72} color={PALETTE.ink} />
      </div>

      <KineticWords
        text="¿Revisamos tu fecha y qué vía te toca?"
        startFrame={6}
        stagger={3}
        fontSize={58}
        fontWeight={800}
        align="center"
        color={PALETTE.paper}
        highlightWords={["fecha", "vía"]}
        highlightColor={PALETTE.gold}
      />

      {/* Giant CTA Card */}
      <div
        style={{
          position: "relative",
          marginTop: 42,
          width: "100%",
          borderRadius: 42,
          padding: "50px 46px",
          background:
            "linear-gradient(145deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.04) 100%)",
          border: `3px solid rgba(255, 200, 44, 0.65)`,
          boxShadow: "0 30px 80px rgba(0, 0, 0, 0.6)",
          textAlign: "center",
          transform: `scale(${interpolate(cardSlam, [0, 1], [0.7, 1])})`,
          opacity: cardSlam,
        }}
      >
        <FlashBurstEffect
          startFrame={cardFrame + 1}
          durationInFrames={28}
          color={PALETTE.gold}
          borderRadius={42}
        />

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 102,
            fontWeight: 900,
            lineHeight: 0.98,
            letterSpacing: "-0.035em",
            textTransform: "uppercase",
            color: PALETTE.paper,
          }}
        >
          Escríbeme
          <br />
          <span style={{ color: PALETTE.gold }}>al interno</span>
        </div>

        {/* Pulsing DM Button */}
        <div
          style={{
            marginTop: 40,
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            background: `linear-gradient(90deg, ${PALETTE.crimson} 0%, #FF5773 100%)`,
            color: PALETTE.paper,
            fontFamily: FONT_DISPLAY,
            fontSize: 38,
            fontWeight: 900,
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            padding: "22px 46px",
            borderRadius: 999,
            boxShadow: "0 18px 45px rgba(255, 42, 75, 0.55)",
            transform: `scale(${buttonPop * pulseScale})`,
            opacity: buttonPop,
          }}
        >
          <span>Y lo vemos juntos</span>
          <span>→</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* COMPOSICIÓN PRINCIPAL                                                      */
/* -------------------------------------------------------------------------- */
export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const {
    durGancho,
    durUrgencia,
    durRequisitosList,
    durRequisitos,
    durCierre,
  } = getSceneTimings();

  const inicioUrgencia = durGancho;
  const inicioRequisitos = inicioUrgencia + durUrgencia;
  const inicioCierre = inicioRequisitos + durRequisitos;

  // Frames internos sincronizados a palabras reales de VOZ_SYNC
  const ganchoCongratsFrame = findWordFrame(
    VOZ_SYNC?.gancho.words,
    /felicidades/i,
    95
  );
  const ganchoHeroFrame = findWordFrame(
    VOZ_SYNC?.gancho.words,
    /^ojo/i,
    Math.round(durGancho * 0.52)
  );

  const urgCard1Frame = findWordFrame(
    VOZ_SYNC?.urgencia.words,
    /empieza|recogiste/i,
    Math.round(durUrgencia * 0.34)
  );
  const urgCard2Frame = findWordFrame(
    VOZ_SYNC?.urgencia.words,
    /día|metiste|solicitud/i,
    Math.round(durUrgencia * 0.65)
  );
  const urgCtaFrame = Math.min(durUrgencia - 28, urgCard2Frame + 32);

  const cierreCardFrame = findWordFrame(
    VOZ_SYNC?.cierre.words,
    /escríbeme/i,
    Math.round(durCierre * 0.55)
  );
  const cierreButtonFrame = findWordFrame(
    VOZ_SYNC?.cierre.words,
    /vemos|juntos/i,
    Math.min(durCierre - 22, cierreCardFrame + 30)
  );

  const progressPct = (frame / durationInFrames) * 100;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bgDeep,
        color: PALETTE.paper,
        fontFamily: FONT_BODY,
      }}
    >
      {/* Música instrumental de fondo MUY BAJA con fade-in/fade-out suave */}
      {AUDIO_ASSETS.bgm && (
        <Audio
          src={staticFile(AUDIO_ASSETS.bgm)}
          loop
          volume={(f) => {
            const baseVol = 0.055;
            const fadeIn = interpolate(f, [0, 24], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const fadeOut = interpolate(
              f,
              [Math.max(0, durationInFrames - 40), durationInFrames],
              [1, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            );
            return baseVol * fadeIn * fadeOut;
          }}
        />
      )}

      {/* Fallback manual a public/voz.mp3 solo si no existe VOZ_SYNC */}
      {!VOZ_SYNC && HAY_VOZ && <Audio src={staticFile("voz.mp3")} />}

      {/* Fondo animado dinámico */}
      <ReelsBackground
        accent={
          frame < inicioUrgencia
            ? "gold"
            : frame < inicioRequisitos
            ? "crimson"
            : frame < inicioCierre
            ? "mixed"
            : "emerald"
        }
      />

      {/* ESCENA 1: GANCHO */}
      <Sequence durationInFrames={durGancho}>
        {VOZ_SYNC?.gancho && (
          <Audio src={staticFile(VOZ_SYNC.gancho.audioFile)} />
        )}
        {AUDIO_ASSETS.step && (
          <Sequence from={ganchoCongratsFrame} durationInFrames={25} layout="none">
            <Audio src={staticFile(AUDIO_ASSETS.step)} volume={0.15} />
          </Sequence>
        )}
        {AUDIO_ASSETS.impact && (
          <Sequence from={ganchoHeroFrame} durationInFrames={40} layout="none">
            <Audio src={staticFile(AUDIO_ASSETS.impact)} volume={0.2} />
          </Sequence>
        )}
        <SceneTransitionShell durationInFrames={durGancho} enterFrom="zoom">
          <Gancho
            congratsFrame={ganchoCongratsFrame}
            heroFrame={ganchoHeroFrame}
          />
        </SceneTransitionShell>
        <KaraokeSubtitulo
          texto={gancho.texto}
          durationInFrames={durGancho}
          wordsTiming={VOZ_SYNC?.gancho.words}
        />
      </Sequence>

      {/* ESCENA 2: URGENCIA */}
      <Sequence from={inicioUrgencia} durationInFrames={durUrgencia}>
        {VOZ_SYNC?.urgencia && (
          <Audio src={staticFile(VOZ_SYNC.urgencia.audioFile)} />
        )}
        {AUDIO_ASSETS.step && (
          <Sequence from={urgCard1Frame} durationInFrames={25} layout="none">
            <Audio src={staticFile(AUDIO_ASSETS.step)} volume={0.15} />
          </Sequence>
        )}
        {AUDIO_ASSETS.step && (
          <Sequence from={urgCard2Frame} durationInFrames={25} layout="none">
            <Audio src={staticFile(AUDIO_ASSETS.step)} volume={0.17} />
          </Sequence>
        )}
        <SceneTransitionShell durationInFrames={durUrgencia} enterFrom="right">
          <Urgencia
            card1Frame={urgCard1Frame}
            card2Frame={urgCard2Frame}
            ctaFrame={urgCtaFrame}
          />
        </SceneTransitionShell>
        <KaraokeSubtitulo
          texto={urgencia.texto}
          durationInFrames={durUrgencia}
          wordsTiming={VOZ_SYNC?.urgencia.words}
        />
      </Sequence>

      {/* ESCENA 3: REQUISITOS / 5 CLAVES */}
      <Sequence from={inicioRequisitos} durationInFrames={durRequisitos}>
        <SceneTransitionShell durationInFrames={durRequisitos} enterFrom="bottom">
          <Requisitos durList={durRequisitosList} />
        </SceneTransitionShell>
      </Sequence>

      {/* ESCENA 4: CIERRE */}
      <Sequence from={inicioCierre} durationInFrames={durCierre}>
        {VOZ_SYNC?.cierre && (
          <Audio src={staticFile(VOZ_SYNC.cierre.audioFile)} />
        )}
        {AUDIO_ASSETS.impact && (
          <Sequence from={cierreCardFrame} durationInFrames={40} layout="none">
            <Audio src={staticFile(AUDIO_ASSETS.impact)} volume={0.19} />
          </Sequence>
        )}
        <SceneTransitionShell durationInFrames={durCierre} enterFrom="zoom">
          <Cierre
            cardFrame={cierreCardFrame}
            buttonFrame={cierreButtonFrame}
          />
        </SceneTransitionShell>
        <KaraokeSubtitulo
          texto={cierre.texto}
          durationInFrames={durCierre}
          wordsTiming={VOZ_SYNC?.cierre.words}
        />
      </Sequence>

      {/* TRANSICIONES DIAGONALES + SONIDOS WHOOSH EN CADA CORTE */}
      <Sequence from={inicioUrgencia - 8} durationInFrames={16}>
        {AUDIO_ASSETS.whoosh && (
          <Audio src={staticFile(AUDIO_ASSETS.whoosh)} volume={0.24} />
        )}
        <SlashWipeTransition durationInFrames={16} variant="gold-crimson" />
      </Sequence>

      <Sequence from={inicioRequisitos - 8} durationInFrames={16}>
        {AUDIO_ASSETS.whoosh && (
          <Audio src={staticFile(AUDIO_ASSETS.whoosh)} volume={0.24} />
        )}
        <SlashWipeTransition durationInFrames={16} variant="emerald-gold" />
      </Sequence>

      <Sequence from={inicioCierre - 8} durationInFrames={16}>
        {AUDIO_ASSETS.whoosh && (
          <Audio src={staticFile(AUDIO_ASSETS.whoosh)} volume={0.24} />
        )}
        <SlashWipeTransition durationInFrames={16} variant="gold-crimson" />
      </Sequence>

      {/* Barra de progreso superior con brillo */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 12,
          background: "rgba(255, 255, 255, 0.12)",
          zIndex: 60,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progressPct}%`,
            background: `linear-gradient(90deg, ${PALETTE.crimson} 0%, ${PALETTE.gold} 70%, ${PALETTE.goldBright} 100%)`,
            boxShadow: `0 0 20px ${PALETTE.gold}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
