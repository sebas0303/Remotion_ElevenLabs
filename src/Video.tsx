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
import {
  HAY_VOZ,
  gancho,
  requisitos,
  urgencia,
  type Requisito,
} from "./guion";
import {
  FONT_BODY,
  FONT_DISPLAY,
  IconBadge,
  KaraokeSubtitulo,
  KineticWords,
  PALETTE,
  ReelsBackground,
  SceneTransitionShell,
  SlashWipeTransition,
} from "./MotionPrimitives";
import { getSceneTimings } from "./timings";
import { VOZ_SYNC } from "./voz-sync";

const REQUIREMENT_ICONS: Array<
  "clock" | "doc" | "alert" | "home" | "id" | "book" | "star"
> = ["clock", "doc", "alert", "home", "id", "book", "star"];

/* -------------------------------------------------------------------------- */
/* ESCENA 1: GANCHO                                                           */
/* -------------------------------------------------------------------------- */
const Gancho: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgePop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const heroSlam = spring({
    frame: frame - 36,
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.8 },
  });

  const soloSticker = spring({
    frame: frame - 46,
    fps,
    config: { damping: 9, stiffness: 260, mass: 0.6 },
  });

  const ringExpand = interpolate(frame, [38, 72], [0.6, 1.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringOpacity = interpolate(frame, [38, 72], [0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pillPop = spring({
    frame: frame - 98,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const shimmerX = interpolate(frame, [105, 165], [-120, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ padding: "145px 72px 0" }}>
      {/* Top topic badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          alignSelf: "flex-start",
          gap: 16,
          background: "rgba(255, 255, 255, 0.08)",
          border: "2px solid rgba(255, 200, 44, 0.45)",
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
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: PALETTE.goldBright,
            textTransform: "uppercase",
          }}
        >
          Nacionalidad Española
        </span>
      </div>

      {/* Kinetic Hook Title */}
      <div style={{ marginTop: 48 }}>
        <KineticWords
          text="¿Sabías que...?"
          startFrame={4}
          stagger={4}
          fontSize={106}
          uppercase
          highlightWords={["que..."]}
          highlightColor={PALETTE.gold}
        />
      </div>

      <div style={{ marginTop: 28 }}>
        <KineticWords
          text="Puedes solicitarla con tan solo"
          startFrame={18}
          stagger={2}
          fontSize={48}
          fontWeight={700}
          color={PALETTE.muted}
        />
      </div>

      {/* Centerpiece Hero Impact Box: 2 AÑOS */}
      <div
        style={{
          position: "relative",
          marginTop: 58,
          borderRadius: 40,
          padding: "46px 52px 44px",
          background:
            "linear-gradient(135deg, rgba(255, 200, 44, 0.16) 0%, rgba(255, 42, 75, 0.12) 100%)",
          border: "3px solid rgba(255, 200, 44, 0.55)",
          boxShadow:
            "0 28px 70px rgba(0, 0, 0, 0.55), inset 0 0 40px rgba(255, 200, 44, 0.12)",
          transform: `scale(${interpolate(heroSlam, [0, 1], [0.55, 1])}) rotate(${interpolate(
            heroSlam,
            [0, 1],
            [-4, 0]
          )}deg)`,
          opacity: interpolate(frame, [35, 41], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {/* Shockwave burst ring */}
        {frame >= 38 && frame <= 74 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 40,
              border: `4px solid ${PALETTE.gold}`,
              transform: `scale(${ringExpand})`,
              opacity: ringOpacity,
              pointerEvents: "none",
            }}
          />
        )}

        {/* Tilted "¡SOLO!" sticker */}
        <div
          style={{
            position: "absolute",
            top: -30,
            right: 42,
            background: PALETTE.crimson,
            color: PALETTE.paper,
            fontFamily: FONT_DISPLAY,
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: "0.05em",
            padding: "10px 28px",
            borderRadius: 18,
            boxShadow: "0 12px 28px rgba(255, 42, 75, 0.55)",
            transform: `scale(${soloSticker}) rotate(7deg)`,
          }}
        >
          ¡SOLO!
        </div>

        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 215,
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
            background: `linear-gradient(180deg, #FFF3B0 0%, ${PALETTE.gold} 55%, #FF9F1C 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 12px 28px rgba(255, 200, 44, 0.35))",
          }}
        >
          2 AÑOS
        </div>

        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_DISPLAY,
            fontSize: 40,
            fontWeight: 800,
            color: PALETTE.paper,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
          }}
        >
          de residencia legal y continuada
        </div>
      </div>

      {/* Shimmering Hispanoamérica Tag */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          marginTop: 52,
          borderRadius: 26,
          padding: "24px 36px",
          background: "rgba(255, 255, 255, 0.95)",
          color: PALETTE.ink,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
          transform: `translateY(${interpolate(pillPop, [0, 1], [60, 0])}px) scale(${interpolate(
            pillPop,
            [0, 1],
            [0.9, 1]
          )})`,
          opacity: pillPop,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              background: PALETTE.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconBadge type="star" size={30} color={PALETTE.gold} />
          </div>
          <div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 24,
                fontWeight: 700,
                color: PALETTE.inkMuted,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Beneficio especial
            </div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 38,
                fontWeight: 900,
                color: PALETTE.ink,
                letterSpacing: "-0.02em",
              }}
            >
              Países Hispanoamericanos
            </div>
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
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* ESCENA 2: URGENCIA                                                         */
/* -------------------------------------------------------------------------- */
const Urgencia: React.FC<{ sceneFrames: number }> = ({ sceneFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCard1 = Math.min(55, Math.round(sceneFrames * 0.23));
  const fCard2 = Math.min(105, Math.round(sceneFrames * 0.44));
  const fCta = Math.min(160, Math.round(sceneFrames * 0.67));

  const alertPop = spring({ frame, fps, config: { damping: 12, stiffness: 200 } });
  const card1 = spring({
    frame: frame - fCard1,
    fps,
    config: { damping: 13, stiffness: 190 },
  });
  const card2 = spring({
    frame: frame - fCard2,
    fps,
    config: { damping: 13, stiffness: 190 },
  });
  const ctaSlam = spring({
    frame: frame - fCta,
    fps,
    config: { damping: 11, stiffness: 230 },
  });

  const arrowNudge = Math.sin(frame / 5) * 10;

  return (
    <AbsoluteFill style={{ padding: "150px 72px 0" }}>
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
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: "0.06em",
            color: "#FF8FA3",
            textTransform: "uppercase",
          }}
        >
          ¡Atención a los plazos!
        </span>
      </div>

      {/* Big Headline */}
      <div style={{ marginTop: 42 }}>
        <KineticWords
          text="Reunir los documentos lleva tiempo"
          startFrame={6}
          stagger={3}
          fontSize={86}
          uppercase
          highlightWords={["tiempo"]}
          highlightColor={PALETTE.gold}
        />
      </div>

      {/* Alternating Slide-in Feature Cards */}
      <div style={{ marginTop: 64, display: "flex", flexDirection: "column", gap: 32 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            background: "rgba(255, 255, 255, 0.08)",
            border: "2px solid rgba(255, 200, 44, 0.4)",
            borderLeft: `14px solid ${PALETTE.gold}`,
            borderRadius: 28,
            padding: "32px 36px",
            boxShadow: "0 20px 44px rgba(0, 0, 0, 0.4)",
            transform: `translateX(${interpolate(card1, [0, 1], [-140, 0])}px)`,
            opacity: card1,
          }}
        >
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 22,
              background: "rgba(255, 200, 44, 0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconBadge type="stamp" size={44} color={PALETTE.gold} />
          </div>
          <div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 46,
                fontWeight: 800,
                color: PALETTE.paper,
                lineHeight: 1.12,
              }}
            >
              Algunos hay que legalizarlos
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 28,
                fontWeight: 600,
                color: PALETTE.goldBright,
                marginTop: 6,
              }}
            >
              Apostilla de La Haya y traducciones
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            background: "rgba(255, 255, 255, 0.08)",
            border: "2px solid rgba(255, 42, 75, 0.45)",
            borderLeft: `14px solid ${PALETTE.crimson}`,
            borderRadius: 28,
            padding: "32px 36px",
            boxShadow: "0 20px 44px rgba(0, 0, 0, 0.4)",
            transform: `translateX(${interpolate(card2, [0, 1], [140, 0])}px)`,
            opacity: card2,
          }}
        >
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 22,
              background: "rgba(255, 42, 75, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconBadge type="clock" size={44} color={PALETTE.crimson} />
          </div>
          <div>
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 46,
                fontWeight: 800,
                color: PALETTE.paper,
                lineHeight: 1.12,
              }}
            >
              Otros documentos caducan
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 28,
                fontWeight: 600,
                color: "#FF8FA3",
                marginTop: 6,
              }}
            >
              Si vencen, toca pedirlos de nuevo
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Punch Banner */}
      <div
        style={{
          marginTop: 58,
          borderRadius: 28,
          background: `linear-gradient(90deg, ${PALETTE.gold} 0%, ${PALETTE.goldBright} 100%)`,
          padding: "30px 42px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 20px 50px rgba(255, 200, 44, 0.35)",
          transform: `scale(${interpolate(ctaSlam, [0, 1], [0.7, 1])})`,
          opacity: ctaSlam,
        }}
      >
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 46,
            fontWeight: 900,
            color: PALETTE.ink,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          Empieza a prepararlo ya
        </span>
        <span
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 52,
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
/* ESCENA 3: REQUISITOS (HERO CARD + LIVE CHECKLIST)                          */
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
    config: { damping: 14, stiffness: 210, mass: 0.75 },
  });

  const stampSlam = spring({
    frame: frame - 16,
    fps,
    config: { damping: 9, stiffness: 260, mass: 0.6 },
  });

  const barProgress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isWarning = req.nota?.toLowerCase().includes("caduca");
  const isBonus = req.nota?.toLowerCase().includes("sin examen");
  const iconType = REQUIREMENT_ICONS[index % REQUIREMENT_ICONS.length];

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 34,
        background: PALETTE.bgCard,
        color: PALETTE.ink,
        padding: "36px 42px 40px",
        boxShadow: "0 26px 65px rgba(0, 0, 0, 0.55)",
        transform: `translateY(${interpolate(cardEnter, [0, 1], [50, 0])}px) scale(${interpolate(
          cardEnter,
          [0, 1],
          [0.9, 1]
        )})`,
        opacity: cardEnter,
      }}
    >
      {/* Top Row: Step Number + Icon + Stamp */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 22,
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
            PASO 0{index + 1}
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
            border: `5px solid ${PALETTE.crimson}`,
            borderRadius: 16,
            padding: "6px 22px",
            fontFamily: FONT_DISPLAY,
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: "0.06em",
            color: PALETTE.crimson,
            textTransform: "uppercase",
            opacity: interpolate(frame, [15, 19], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `rotate(-8deg) scale(${interpolate(stampSlam, [0, 1], [2.1, 1])})`,
            background: "rgba(255, 42, 75, 0.06)",
          }}
        >
          ✓ CLAVE
        </div>
      </div>

      {/* Requirement Title */}
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 50,
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: "-0.025em",
          color: PALETTE.ink,
        }}
      >
        {req.titulo}
      </div>

      {/* Optional Highlighted Note Chip */}
      {req.nota && (
        <div
          style={{
            marginTop: 18,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 22px",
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
          height: 10,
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
    <AbsoluteFill style={{ padding: "105px 68px 0" }}>
      {/* Header + Live Counter */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <KineticWords
          text="Lo que necesitas"
          startFrame={0}
          stagger={3}
          fontSize={66}
          uppercase
          highlightWords={["necesitas"]}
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
          }}
        >
          0{activeIndex + 1} / 0{requisitos.length}
        </div>
      </div>

      {/* Segmented Step Bar */}
      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 22,
          marginBottom: 28,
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
                height: 12,
                borderRadius: 999,
                background: isDone
                  ? PALETTE.emerald
                  : isCurrent
                  ? PALETTE.gold
                  : "rgba(255, 255, 255, 0.16)",
                boxShadow: isCurrent
                  ? "0 0 16px rgba(255, 200, 44, 0.7)"
                  : "none",
              }}
            />
          );
        })}
      </div>

      {/* Featured Active Requirement Hero Card */}
      <div style={{ minHeight: 335 }}>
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

      {/* Live Compact 7-Item Checklist Tracker */}
      <div
        style={{
          marginTop: 26,
          display: "flex",
          flexDirection: "column",
          gap: 13,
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
                padding: "16px 26px",
                borderRadius: 20,
                background: isCurrent
                  ? "rgba(255, 200, 44, 0.16)"
                  : isDone
                  ? "rgba(16, 217, 139, 0.10)"
                  : "rgba(255, 255, 255, 0.04)",
                border: isCurrent
                  ? `2.5px solid ${PALETTE.gold}`
                  : isDone
                  ? "2px solid rgba(16, 217, 139, 0.35)"
                  : "2px solid rgba(255, 255, 255, 0.07)",
                opacity: isCurrent ? 1 : isDone ? 0.9 : 0.38,
                transform: `scale(${isCurrent ? 1.02 : 1})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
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
                    fontSize: 22,
                    fontWeight: 900,
                    color: PALETTE.ink,
                    flexShrink: 0,
                  }}
                >
                  {isDone ? (
                    <IconBadge type="check" size={22} color={PALETTE.ink} />
                  ) : (
                    i + 1
                  )}
                </div>
                <span
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 32,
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
                    padding: "6px 14px",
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

      {/* Synced Karaoke Captions & per-requirement ElevenLabs Audio */}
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
const Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const iconBounce = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 200 },
  });

  const cardSlam = spring({
    frame: frame - 22,
    fps,
    config: { damping: 12, stiffness: 210 },
  });

  const buttonPop = spring({
    frame: frame - 58,
    fps,
    config: { damping: 11, stiffness: 240 },
  });

  const pulseScale = 1 + Math.sin(frame / 7) * 0.025;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 72px",
      }}
    >
      {/* Floating Glowing Chat Icon */}
      <div
        style={{
          width: 140,
          height: 140,
          borderRadius: 40,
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
          marginBottom: 48,
        }}
      >
        <IconBadge type="chat" size={74} color={PALETTE.ink} />
      </div>

      <KineticWords
        text="¿No sabes por dónde empezar?"
        startFrame={6}
        stagger={3}
        fontSize={62}
        fontWeight={800}
        align="center"
        color={PALETTE.muted}
      />

      {/* Giant CTA Card */}
      <div
        style={{
          marginTop: 44,
          width: "100%",
          borderRadius: 42,
          padding: "54px 48px",
          background:
            "linear-gradient(145deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.04) 100%)",
          border: `3px solid rgba(255, 200, 44, 0.6)`,
          boxShadow: "0 30px 80px rgba(0, 0, 0, 0.6)",
          textAlign: "center",
          transform: `scale(${interpolate(cardSlam, [0, 1], [0.7, 1])})`,
          opacity: cardSlam,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 106,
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
            marginTop: 44,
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
            padding: "24px 48px",
            borderRadius: 999,
            boxShadow: "0 18px 45px rgba(255, 42, 75, 0.55)",
            transform: `scale(${buttonPop * pulseScale})`,
            opacity: buttonPop,
          }}
        >
          <span>Y te cuento más</span>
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

  const progressPct = (frame / durationInFrames) * 100;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bgDeep,
        color: PALETTE.paper,
        fontFamily: FONT_BODY,
      }}
    >
      {/* Fallback manual a public/voz.mp3 solo cuando no se ha corrido npm run voz */}
      {!VOZ_SYNC && HAY_VOZ && <Audio src={staticFile("voz.mp3")} />}

      {/* Animated dynamic background */}
      <ReelsBackground
        accent={
          frame < inicioUrgencia
            ? "gold"
            : frame < inicioRequisitos
            ? "crimson"
            : "mixed"
        }
      />

      {/* ESCENA 1: GANCHO */}
      <Sequence durationInFrames={durGancho}>
        {VOZ_SYNC?.gancho && (
          <Audio src={staticFile(VOZ_SYNC.gancho.audioFile)} />
        )}
        <SceneTransitionShell durationInFrames={durGancho} enterFrom="zoom">
          <Gancho />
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
        <SceneTransitionShell durationInFrames={durUrgencia} enterFrom="right">
          <Urgencia sceneFrames={durUrgencia} />
        </SceneTransitionShell>
        <KaraokeSubtitulo
          texto={urgencia.texto}
          durationInFrames={durUrgencia}
          wordsTiming={VOZ_SYNC?.urgencia.words}
        />
      </Sequence>

      {/* ESCENA 3: REQUISITOS */}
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
        <SceneTransitionShell durationInFrames={durCierre} enterFrom="zoom">
          <Cierre />
        </SceneTransitionShell>
      </Sequence>

      {/* TRANSICIONES DIAGONALES (SLASH WIPES) EN CADA CORTE */}
      <Sequence from={inicioUrgencia - 8} durationInFrames={16}>
        <SlashWipeTransition durationInFrames={16} />
      </Sequence>
      <Sequence from={inicioRequisitos - 8} durationInFrames={16}>
        <SlashWipeTransition durationInFrames={16} />
      </Sequence>
      <Sequence from={inicioCierre - 8} durationInFrames={16}>
        <SlashWipeTransition durationInFrames={16} />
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
