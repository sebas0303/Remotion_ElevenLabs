import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { limpiarEtiquetasVoz } from "./guion";
import type { WordTiming } from "./voz-sync";

export const { fontFamily: FONT_DISPLAY } = loadMontserrat("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin"],
});

export const { fontFamily: FONT_BODY } = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const PALETTE = {
  bgDeep: "#060B18",
  bgMid: "#0E1A38",
  bgCard: "#F8FAFF",
  ink: "#0B132B",
  inkMuted: "#4A5878",
  paper: "#FFFFFF",
  muted: "#94A7CE",
  gold: "#FFC82C",
  goldBright: "#FFE066",
  goldDark: "#D99B00",
  crimson: "#FF2A4B",
  crimsonDark: "#C81E3A",
  emerald: "#10D98B",
  cyan: "#38BDF8",
};

/**
 * Animated Reels background: moving radial glows, perspective grid,
 * floating particles, and cinema vignette.
 */
export const ReelsBackground: React.FC<{
  accent?: "gold" | "crimson" | "emerald" | "mixed";
}> = ({ accent = "mixed" }) => {
  const frame = useCurrentFrame();

  const orb1X = 22 + Math.sin(frame / 42) * 15;
  const orb1Y = 18 + Math.cos(frame / 52) * 10;
  const orb2X = 80 + Math.cos(frame / 48) * 13;
  const orb2Y = 72 + Math.sin(frame / 38) * 12;
  const gridShift = (frame * 1.15) % 72;

  const primaryGlow =
    accent === "crimson"
      ? "rgba(255, 42, 75, 0.25)"
      : accent === "emerald"
      ? "rgba(16, 217, 139, 0.20)"
      : "rgba(255, 200, 44, 0.21)";
  const secondaryGlow =
    accent === "gold"
      ? "rgba(56, 189, 248, 0.15)"
      : accent === "emerald"
      ? "rgba(255, 200, 44, 0.18)"
      : "rgba(255, 42, 75, 0.20)";

  const particles = [
    { x: 115, y: 340, size: 8, speed: 1.45, phase: 0, color: PALETTE.gold },
    { x: 940, y: 270, size: 10, speed: 1.15, phase: 25, color: PALETTE.crimson },
    { x: 175, y: 1240, size: 7, speed: 1.7, phase: 50, color: PALETTE.emerald },
    { x: 895, y: 1120, size: 9, speed: 1.3, phase: 80, color: PALETTE.goldBright },
    { x: 540, y: 190, size: 6, speed: 1.6, phase: 110, color: "#FFFFFF" },
    { x: 830, y: 640, size: 8, speed: 1.25, phase: 140, color: PALETTE.cyan },
    { x: 260, y: 780, size: 6, speed: 1.5, phase: 175, color: PALETTE.gold },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 35%, ${PALETTE.bgMid} 0%, ${PALETTE.bgDeep} 78%)`,
        overflow: "hidden",
      }}
    >
      {/* Drifting ambient color orbs */}
      <div
        style={{
          position: "absolute",
          left: `${orb1X}%`,
          top: `${orb1Y}%`,
          width: 780,
          height: 780,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${primaryGlow} 0%, rgba(0,0,0,0) 70%)`,
          filter: "blur(22px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: `${orb2X}%`,
          top: `${orb2Y}%`,
          width: 840,
          height: 840,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${secondaryGlow} 0%, rgba(0,0,0,0) 70%)`,
          filter: "blur(24px)",
        }}
      />

      {/* Subtle moving architectural grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
          backgroundPosition: `0px ${gridShift}px`,
          maskImage:
            "radial-gradient(ellipse 82% 76% at 50% 48%, rgba(0,0,0,0.92) 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 82% 76% at 50% 48%, rgba(0,0,0,0.92) 25%, transparent 100%)",
        }}
      />

      {/* Floating ambient particles */}
      {particles.map((p, idx) => {
        const yOffset = ((frame * p.speed + p.phase * 4) % 1980) - 40;
        const xWobble = Math.sin((frame + p.phase) / 22) * 26;
        const pulse =
          0.25 + 0.38 * (0.5 + 0.5 * Math.sin((frame + p.phase) / 14));
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: p.x + xWobble,
              top: 1920 - yOffset,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: p.color,
              opacity: pulse,
              boxShadow: `0 0 ${p.size * 2.6}px ${p.color}`,
            }}
          />
        );
      })}

      {/* Edge vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 54%, rgba(3, 6, 15, 0.74) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Wraps a scene with punchy zoom/whip entrance and crisp dynamic exit.
 */
export const SceneTransitionShell: React.FC<{
  durationInFrames: number;
  children: React.ReactNode;
  enterFrom?: "zoom" | "bottom" | "right" | "left";
}> = ({ durationInFrames, children, enterFrom = "zoom" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 185, mass: 0.78 },
  });

  const exitStart = Math.max(0, durationInFrames - 10);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const enterScale =
    enterFrom === "zoom" ? interpolate(enter, [0, 1], [0.87, 1]) : 1;
  const enterY =
    enterFrom === "bottom" ? interpolate(enter, [0, 1], [125, 0]) : 0;
  const enterX =
    enterFrom === "right"
      ? interpolate(enter, [0, 1], [150, 0])
      : enterFrom === "left"
      ? interpolate(enter, [0, 1], [-150, 0])
      : 0;
  const enterRotate =
    enterFrom === "right"
      ? interpolate(enter, [0, 1], [2.2, 0])
      : enterFrom === "left"
      ? interpolate(enter, [0, 1], [-2.2, 0])
      : 0;

  const exitScale = interpolate(exitProgress, [0, 1], [1, 1.11]);
  const exitRotate = interpolate(exitProgress, [0, 1], [0, -1.2]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        transform: `translate(${enterX}px, ${enterY}px) scale(${
          enterScale * exitScale
        }) rotate(${enterRotate + exitRotate}deg)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Diagonal multi-ribbon slash wipe + optical flash bloom + kinetic speed streaks.
 */
export const SlashWipeTransition: React.FC<{
  durationInFrames?: number;
  variant?: "gold-crimson" | "emerald-gold";
}> = ({ durationInFrames = 16, variant = "gold-crimson" }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (frame < 0 || frame > durationInFrames) {
    return null;
  }

  const xPrimary = interpolate(progress, [0, 1], [-165, 165]);
  const xSecondary = interpolate(progress, [0.06, 1], [-175, 175], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const xCore = interpolate(progress, [0.1, 0.95], [-180, 180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Optical flash bloom right at the cut midpoint
  const flashOpacity = interpolate(
    progress,
    [0, 0.45, 0.5, 0.6, 1],
    [0, 0.12, 0.3, 0.1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const primaryColor =
    variant === "emerald-gold" ? PALETTE.emerald : PALETTE.crimson;

  const streaks = [
    { top: 280, delay: 0.02, width: 520, color: PALETTE.goldBright },
    { top: 620, delay: 0.08, width: 680, color: "#FFFFFF" },
    { top: 980, delay: 0.04, width: 600, color: primaryColor },
    { top: 1340, delay: 0.1, width: 540, color: PALETTE.gold },
    { top: 1640, delay: 0.06, width: 460, color: "#FFFFFF" },
  ];

  return (
    <AbsoluteFill
      style={{ pointerEvents: "none", overflow: "hidden", zIndex: 50 }}
    >
      {/* Optical flash bloom */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(255, 240, 180, ${flashOpacity}) 0%, rgba(255, 200, 44, ${
            flashOpacity * 0.45
          }) 55%, transparent 100%)`,
          mixBlendMode: "screen",
        }}
      />

      {/* Primary angled ribbon */}
      <div
        style={{
          position: "absolute",
          top: -320,
          left: "-42%",
          width: "184%",
          height: 2650,
          background: `linear-gradient(90deg, transparent 0%, ${primaryColor} 34%, ${primaryColor} 66%, transparent 100%)`,
          transform: `translateX(${xPrimary}%) rotate(-14deg)`,
          opacity: 0.92,
        }}
      />

      {/* Gold angled ribbon */}
      <div
        style={{
          position: "absolute",
          top: -320,
          left: "-42%",
          width: "184%",
          height: 2650,
          background: `linear-gradient(90deg, transparent 0%, ${PALETTE.gold} 39%, ${PALETTE.goldBright} 61%, transparent 100%)`,
          transform: `translateX(${xSecondary}%) rotate(-14deg)`,
          opacity: 0.96,
        }}
      />

      {/* Bright white razor core */}
      <div
        style={{
          position: "absolute",
          top: -320,
          left: "-42%",
          width: "184%",
          height: 2650,
          background:
            "linear-gradient(90deg, transparent 44%, rgba(255,255,255,0.92) 50%, transparent 56%)",
          transform: `translateX(${xCore}%) rotate(-14deg)`,
        }}
      />

      {/* Kinetic diagonal spark streaks */}
      {streaks.map((s, idx) => {
        const sp = interpolate(progress, [s.delay, s.delay + 0.65], [-60, 160], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const op = interpolate(
          progress,
          [s.delay, s.delay + 0.2, s.delay + 0.65],
          [0, 0.95, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              top: s.top,
              left: `${sp}%`,
              width: s.width,
              height: 8,
              borderRadius: 999,
              background: `linear-gradient(90deg, transparent, ${s.color}, #FFFFFF)`,
              boxShadow: `0 0 24px ${s.color}`,
              transform: "rotate(-14deg)",
              opacity: op,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Radial shockwave ring + glow burst for hero reveals and card transitions.
 */
export const FlashBurstEffect: React.FC<{
  startFrame?: number;
  durationInFrames?: number;
  color?: string;
  borderRadius?: number;
}> = ({
  startFrame = 0,
  durationInFrames = 28,
  color = PALETTE.gold,
  borderRadius = 40,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  if (local < 0 || local > durationInFrames) return null;

  const p = local / durationInFrames;
  const scale1 = interpolate(p, [0, 1], [0.85, 1.38]);
  const scale2 = interpolate(p, [0.12, 1], [0.9, 1.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op1 = interpolate(p, [0, 0.2, 1], [0, 0.85, 0]);
  const op2 = interpolate(p, [0.12, 0.3, 1], [0, 0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius,
          border: `4px solid ${color}`,
          transform: `scale(${scale1})`,
          opacity: op1,
          boxShadow: `0 0 36px ${color}`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius,
          border: `2px solid #FFFFFF`,
          transform: `scale(${scale2})`,
          opacity: op2,
          pointerEvents: "none",
        }}
      />
    </>
  );
};

/**
 * Kinetic word-by-word masked reveal line (slides words up with spring overshoot).
 */
export const KineticWords: React.FC<{
  text: string;
  startFrame?: number;
  stagger?: number;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  highlightWords?: string[];
  highlightColor?: string;
  uppercase?: boolean;
  align?: "left" | "center";
  lineHeight?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  startFrame = 0,
  stagger = 3,
  fontSize = 72,
  fontWeight = 900,
  color = PALETTE.paper,
  highlightWords = [],
  highlightColor = PALETTE.gold,
  uppercase = false,
  align = "left",
  lineHeight = 1.08,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  const normalizedHighlights = highlightWords.map((w) =>
    w.toLowerCase().replace(/[.,?!¿¡:]/g, "")
  );

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        columnGap: Math.round(fontSize * 0.26),
        rowGap: Math.round(fontSize * 0.1),
        fontFamily: FONT_DISPLAY,
        fontSize,
        fontWeight,
        lineHeight,
        letterSpacing: "-0.03em",
        textTransform: uppercase ? "uppercase" : "none",
        ...style,
      }}
    >
      {words.map((word, i) => {
        const clean = word.toLowerCase().replace(/[.,?!¿¡:]/g, "");
        const isHighlighted = normalizedHighlights.includes(clean);
        const s = spring({
          frame: frame - (startFrame + i * stagger),
          fps,
          config: { damping: 13, stiffness: 210, mass: 0.7 },
        });
        const y = interpolate(s, [0, 1], [fontSize * 1.15, 0]);
        const opacity = interpolate(s, [0, 0.4, 1], [0, 1, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const scale = isHighlighted ? interpolate(s, [0, 1], [0.75, 1.04]) : 1;

        return (
          <span
            key={`${word}-${i}`}
            style={{
              display: "inline-block",
              overflow: "hidden",
              padding: "4px 4px 10px",
              margin: "-4px -4px -10px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                opacity,
                transform: `translateY(${y}px) scale(${scale})`,
                color: isHighlighted ? highlightColor : color,
                textShadow: isHighlighted
                  ? `0 6px 26px rgba(255, 200, 44, 0.38)`
                  : "0 6px 20px rgba(0, 0, 0, 0.45)",
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/**
 * Viral Reels Karaoke Captions: chunks phrase into 4-word pages and highlights
 * the currently spoken word with millisecond sync, pop bounce & gold pill highlight.
 */
export const KaraokeSubtitulo: React.FC<{
  texto: string;
  durationInFrames: number;
  wordsTiming?: WordTiming[];
}> = ({ texto, durationInFrames, wordsTiming }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const filteredTimings = React.useMemo(
    () =>
      (wordsTiming || [])
        .map((w) => ({
          ...w,
          word: w.word.replace(/\[[^\]]*\]/g, "").trim(),
        }))
        .filter((w) => w.word.length > 0),
    [wordsTiming]
  );

  const hasExactTimings = filteredTimings.length > 0;
  const cleanText = limpiarEtiquetasVoz(texto);
  const words = hasExactTimings
    ? filteredTimings.map((w) => w.word)
    : cleanText.split(/\s+/).filter(Boolean);
  const totalWords = words.length;
  if (totalWords === 0) return null;

  let activeWordIndex = 0;
  let wordStartFrame = 0;

  if (hasExactTimings) {
    const currentSec = frame / fps;
    for (let i = 0; i < filteredTimings.length; i++) {
      if (currentSec >= filteredTimings[i].startSec) {
        activeWordIndex = i;
      } else {
        break;
      }
    }
    wordStartFrame = Math.round(filteredTimings[activeWordIndex].startSec * fps);
  } else {
    const speakWindow = Math.max(1, durationInFrames * 0.92);
    const rawIndex = Math.floor((frame / speakWindow) * totalWords);
    activeWordIndex = Math.max(0, Math.min(totalWords - 1, rawIndex));
    const framesPerWord = speakWindow / totalWords;
    wordStartFrame = activeWordIndex * framesPerWord;
  }

  const CHUNK_SIZE = 4;
  const chunkIndex = Math.floor(activeWordIndex / CHUNK_SIZE);
  const chunkStart = chunkIndex * CHUNK_SIZE;
  const chunkWords = words.slice(chunkStart, chunkStart + CHUNK_SIZE);

  const boxPop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 200 },
  });

  const activeBounce = spring({
    frame: Math.max(0, frame - wordStartFrame),
    fps,
    config: { damping: 11, stiffness: 280, mass: 0.5 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom: 120,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 30,
        transform: `scale(${interpolate(boxPop, [0, 1], [0.85, 1])})`,
        opacity: interpolate(boxPop, [0, 1], [0, 1]),
      }}
    >
      <div
        style={{
          background: "rgba(7, 13, 29, 0.86)",
          border: "2px solid rgba(255, 255, 255, 0.15)",
          boxShadow: "0 18px 44px rgba(0, 0, 0, 0.65)",
          backdropFilter: "blur(14px)",
          borderRadius: 28,
          padding: "20px 34px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "12px 16px",
          maxWidth: 950,
        }}
      >
        {chunkWords.map((w, idx) => {
          const globalIdx = chunkStart + idx;
          const isActive = globalIdx === activeWordIndex;
          const isPast = globalIdx < activeWordIndex;

          const wordScale = isActive
            ? interpolate(activeBounce, [0, 1], [0.86, 1.12])
            : 1;

          return (
            <span
              key={`${globalIdx}-${w}`}
              style={{
                display: "inline-block",
                fontFamily: FONT_DISPLAY,
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                padding: isActive ? "4px 16px" : "4px 4px",
                borderRadius: 14,
                background: isActive ? PALETTE.gold : "transparent",
                color: isActive
                  ? PALETTE.ink
                  : isPast
                  ? PALETTE.paper
                  : "rgba(255, 255, 255, 0.62)",
                transform: `scale(${wordScale}) rotate(${
                  isActive ? "-1.5deg" : "0deg"
                })`,
                boxShadow: isActive
                  ? "0 8px 24px rgba(255, 200, 44, 0.45)"
                  : "none",
                textShadow: isActive
                  ? "none"
                  : "0 4px 14px rgba(0, 0, 0, 0.85)",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Clean vector icons so rendering never depends on OS emoji fonts.
 */
export const IconBadge: React.FC<{
  type:
    | "spain"
    | "clock"
    | "calendar"
    | "stamp"
    | "alert"
    | "check"
    | "chat"
    | "doc"
    | "id"
    | "briefcase"
    | "shield"
    | "star"
    | "upgrade";
  size?: number;
  color?: string;
}> = ({ type, size = 44, color = PALETTE.gold }) => {
  if (type === "spain") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        style={{ borderRadius: 8, flexShrink: 0 }}
      >
        <rect width="36" height="36" rx="8" fill="#C60B1E" />
        <rect y="9" width="36" height="18" fill="#FFC400" />
      </svg>
    );
  }
  if (type === "clock") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9.5" />
        <polyline points="12 7 12 12 15.5 14" />
      </svg>
    );
  }
  if (type === "calendar") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="18" rx="2.5" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="m9 16 2 2 4-4" />
      </svg>
    );
  }
  if (type === "upgrade") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    );
  }
  if (type === "briefcase") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="7" width="20" height="14" rx="2.5" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    );
  }
  if (type === "shield") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (type === "stamp") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 21h14" />
        <path d="M19 17H5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" />
        <path d="M10 15V9a2 2 0 1 1 4 0v6" />
      </svg>
    );
  }
  if (type === "alert") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    );
  }
  if (type === "chat") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      </svg>
    );
  }
  if (type === "doc") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </svg>
    );
  }
  if (type === "id") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="5" width="20" height="14" rx="2.5" />
        <circle cx="8.5" cy="11" r="2.2" />
        <path d="M5.5 16c.8-1.5 2-2.2 3-2.2s2.2.7 3 2.2" />
        <line x1="14" y1="10" x2="18.5" y2="10" />
        <line x1="14" y1="14" x2="17.5" y2="14" />
      </svg>
    );
  }
  if (type === "star") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
};
