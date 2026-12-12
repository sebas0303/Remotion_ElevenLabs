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
};

/**
 * Animated Reels background: moving radial glows, perspective grid,
 * floating particles, and vignette.
 */
export const ReelsBackground: React.FC<{ accent?: "gold" | "crimson" | "mixed" }> = ({
  accent = "mixed",
}) => {
  const frame = useCurrentFrame();

  const orb1X = 20 + Math.sin(frame / 45) * 14;
  const orb1Y = 18 + Math.cos(frame / 55) * 10;
  const orb2X = 82 + Math.cos(frame / 50) * 12;
  const orb2Y = 72 + Math.sin(frame / 40) * 12;
  const gridShift = (frame * 1.1) % 72;

  const primaryGlow =
    accent === "crimson"
      ? "rgba(255, 42, 75, 0.24)"
      : "rgba(255, 200, 44, 0.20)";
  const secondaryGlow =
    accent === "gold"
      ? "rgba(255, 200, 44, 0.16)"
      : "rgba(255, 42, 75, 0.20)";

  const particles = [
    { x: 120, y: 340, size: 8, speed: 1.4, phase: 0, color: PALETTE.gold },
    { x: 940, y: 280, size: 10, speed: 1.1, phase: 25, color: PALETTE.crimson },
    { x: 180, y: 1240, size: 7, speed: 1.7, phase: 50, color: PALETTE.goldBright },
    { x: 890, y: 1120, size: 9, speed: 1.3, phase: 80, color: PALETTE.gold },
    { x: 540, y: 190, size: 6, speed: 1.6, phase: 110, color: "#FFFFFF" },
    { x: 820, y: 620, size: 7, speed: 1.2, phase: 140, color: PALETTE.crimson },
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
          width: 760,
          height: 760,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${primaryGlow} 0%, rgba(0,0,0,0) 70%)`,
          filter: "blur(20px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: `${orb2X}%`,
          top: `${orb2Y}%`,
          width: 820,
          height: 820,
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
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
          backgroundPosition: `0px ${gridShift}px`,
          maskImage:
            "radial-gradient(ellipse 80% 75% at 50% 48%, rgba(0,0,0,0.9) 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 50% 48%, rgba(0,0,0,0.9) 25%, transparent 100%)",
        }}
      />

      {/* Floating ambient particles */}
      {particles.map((p, idx) => {
        const yOffset = ((frame * p.speed + p.phase * 4) % 1980) - 40;
        const xWobble = Math.sin((frame + p.phase) / 22) * 24;
        const pulse = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin((frame + p.phase) / 14));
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
              boxShadow: `0 0 ${p.size * 2.5}px ${p.color}`,
            }}
          />
        );
      })}

      {/* Edge vignette for focus */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 55%, rgba(3, 6, 15, 0.72) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Wraps a scene with punchy zoom/slide entrance and crisp whip-out exit.
 */
export const SceneTransitionShell: React.FC<{
  durationInFrames: number;
  children: React.ReactNode;
  enterFrom?: "zoom" | "bottom" | "right";
}> = ({ durationInFrames, children, enterFrom = "zoom" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 170, mass: 0.8 },
  });

  const exitStart = Math.max(0, durationInFrames - 10);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const enterScale = enterFrom === "zoom" ? interpolate(enter, [0, 1], [0.88, 1]) : 1;
  const enterY = enterFrom === "bottom" ? interpolate(enter, [0, 1], [110, 0]) : 0;
  const enterX = enterFrom === "right" ? interpolate(enter, [0, 1], [140, 0]) : 0;

  const exitScale = interpolate(exitProgress, [0, 1], [1, 1.1]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        transform: `translate(${enterX}px, ${enterY}px) scale(${enterScale * exitScale})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Diagonal dual-color ribbon slash wipe triggered at scene cut points.
 */
export const SlashWipeTransition: React.FC<{ durationInFrames?: number }> = ({
  durationInFrames = 16,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (frame < 0 || frame > durationInFrames) {
    return null;
  }

  const xCrimson = interpolate(progress, [0, 1], [-160, 160]);
  const xGold = interpolate(progress, [0.08, 1], [-170, 170], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", zIndex: 50 }}>
      <div
        style={{
          position: "absolute",
          top: -300,
          left: "-40%",
          width: "180%",
          height: 2600,
          background: `linear-gradient(90deg, transparent 0%, ${PALETTE.crimson} 35%, ${PALETTE.crimson} 65%, transparent 100%)`,
          transform: `translateX(${xCrimson}%) rotate(-14deg)`,
          opacity: 0.9,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -300,
          left: "-40%",
          width: "180%",
          height: 2600,
          background: `linear-gradient(90deg, transparent 0%, ${PALETTE.gold} 40%, ${PALETTE.goldBright} 60%, transparent 100%)`,
          transform: `translateX(${xGold}%) rotate(-14deg)`,
          opacity: 0.95,
        }}
      />
    </AbsoluteFill>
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
 * Viral Reels Karaoke Captions: chunks phrase into 3-4 word pages and highlights
 * the currently spoken word with a pop bounce & gold pill highlight.
 */
export const KaraokeSubtitulo: React.FC<{
  texto: string;
  durationInFrames: number;
  wordsTiming?: WordTiming[];
}> = ({ texto, durationInFrames, wordsTiming }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hasExactTimings = Boolean(wordsTiming && wordsTiming.length > 0);
  const words = hasExactTimings
    ? wordsTiming!.map((w) => w.word)
    : texto.trim().split(/\s+/);
  const totalWords = words.length;
  if (totalWords === 0) return null;

  let activeWordIndex = 0;
  let wordStartFrame = 0;

  if (hasExactTimings) {
    const currentSec = frame / fps;
    for (let i = 0; i < wordsTiming!.length; i++) {
      if (currentSec >= wordsTiming![i].startSec) {
        activeWordIndex = i;
      } else {
        break;
      }
    }
    wordStartFrame = Math.round(wordsTiming![activeWordIndex].startSec * fps);
  } else {
    const speakWindow = Math.max(1, durationInFrames * 0.92);
    const rawIndex = Math.floor((frame / speakWindow) * totalWords);
    activeWordIndex = Math.max(0, Math.min(totalWords - 1, rawIndex));
    const framesPerWord = speakWindow / totalWords;
    wordStartFrame = activeWordIndex * framesPerWord;
  }

  // Group into chunks of 4 words for fast, punchy Reels readability
  const CHUNK_SIZE = 4;
  const chunkIndex = Math.floor(activeWordIndex / CHUNK_SIZE);
  const chunkStart = chunkIndex * CHUNK_SIZE;
  const chunkWords = words.slice(chunkStart, chunkStart + CHUNK_SIZE);

  // Entrance pop of the caption container
  const boxPop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 200 },
  });

  // Per-word pop animation when active word changes
  const activeBounce = spring({
    frame: Math.max(0, frame - wordStartFrame),
    fps,
    config: { damping: 11, stiffness: 280, mass: 0.5 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        bottom: 130,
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
          background: "rgba(7, 13, 29, 0.84)",
          border: "2px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 18px 44px rgba(0, 0, 0, 0.6)",
          backdropFilter: "blur(14px)",
          borderRadius: 28,
          padding: "20px 34px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "12px 16px",
          maxWidth: 940,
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
                transform: `scale(${wordScale}) rotate(${isActive ? "-1.5deg" : "0deg"})`,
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
 * Clean vector icons so we never depend on platform emoji rendering.
 */
export const IconBadge: React.FC<{
  type: "spain" | "clock" | "stamp" | "alert" | "check" | "chat" | "doc" | "id" | "book" | "star" | "home";
  size?: number;
  color?: string;
}> = ({ type, size = 44, color = PALETTE.gold }) => {
  if (type === "spain") {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" style={{ borderRadius: 8, flexShrink: 0 }}>
        <rect width="36" height="36" rx="8" fill="#C60B1E" />
        <rect y="9" width="36" height="18" fill="#FFC400" />
      </svg>
    );
  }
  if (type === "clock") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9.5" />
        <polyline points="12 7 12 12 15.5 14" />
      </svg>
    );
  }
  if (type === "stamp") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 21h14" />
        <path d="M19 17H5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" />
        <path d="M10 15V9a2 2 0 1 1 4 0v6" />
      </svg>
    );
  }
  if (type === "alert") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    );
  }
  if (type === "chat") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      </svg>
    );
  }
  if (type === "doc") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </svg>
    );
  }
  if (type === "id") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2.5" />
        <circle cx="8.5" cy="11" r="2.2" />
        <path d="M5.5 16c.8-1.5 2-2.2 3-2.2s2.2.7 3 2.2" />
        <line x1="14" y1="10" x2="18.5" y2="10" />
        <line x1="14" y1="14" x2="17.5" y2="14" />
      </svg>
    );
  }
  if (type === "book") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    );
  }
  if (type === "home") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    );
  }
  if (type === "star") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
};
