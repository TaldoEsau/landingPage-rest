import React from "react";
import {
  AbsoluteFill,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type HeroBackgroundProps = {
  base: string;
  accent: string;
  accent2: string;
};

const FIREFLY_COUNT = 26;

/**
 * Pure, deterministic composition. Every value derives from useCurrentFrame()
 * (Remotion's core rule — no Math.random()/Date.now()/CSS transitions; use
 * random(seed), interpolate, and frame math) so it renders identically and
 * loops seamlessly when played by <Player loop />.
 */
export const HeroBackground: React.FC<HeroBackgroundProps> = ({
  base,
  accent,
  accent2,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  // Normalised 0..1 loop position — all motion derives from this.
  const angle = ((frame % durationInFrames) / durationInFrames) * Math.PI * 2;

  // Slow aurora: two radial blobs orbiting the canvas.
  const bx = 50 + Math.sin(angle) * 18;
  const by = 42 + Math.cos(angle * 0.8) * 12;
  const cx = 60 - Math.cos(angle * 1.2) * 20;
  const cy = 60 + Math.sin(angle) * 14;

  return (
    <AbsoluteFill style={{ backgroundColor: base, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background:
            `radial-gradient(40% 50% at ${bx}% ${by}%, ${accent}33 0%, transparent 70%),` +
            `radial-gradient(45% 55% at ${cx}% ${cy}%, ${accent2}22 0%, transparent 72%)`,
          filter: "blur(40px)",
        }}
      />

      {Array.from({ length: FIREFLY_COUNT }, (_, i) => {
        const sx = random(`x-${i}`);
        const sy = random(`y-${i}`);
        const size = 2 + random(`s-${i}`) * 4;
        const phase = random(`p-${i}`) * Math.PI * 2;
        const speed = 0.6 + random(`v-${i}`) * 0.8;

        const x = sx * width + Math.sin(angle * speed + phase) * 30;
        const y = sy * height + Math.cos(angle * speed + phase) * 24;

        // Flicker opacity, never fully off.
        const opacity = interpolate(
          Math.sin(angle * (2 + speed) + phase),
          [-1, 1],
          [0.15, 0.95]
        );

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor: accent,
              opacity,
              boxShadow: `0 0 ${size * 4}px ${size}px ${accent}`,
            }}
          />
        );
      })}

      {/* Vignette so headline copy always sits on contrast. */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 100% at 50% 0%, transparent 40%, ${base} 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
