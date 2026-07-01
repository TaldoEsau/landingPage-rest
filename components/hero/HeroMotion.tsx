"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { HeroBackground } from "@/remotion/HeroBackground";
import { palette, motion } from "@/lib/design-system";

// The ONLY place the Remotion bundle enters the page. ssr:false keeps it out
// of the server payload; it loads after first paint.
// `typeof import(...)` is type-only (erased at runtime — the lazy load is
// preserved); the cast restores Player's generic typing that next/dynamic drops.
type PlayerComponent = (typeof import("@remotion/player"))["Player"];

const Player = dynamic(
  () => import("@remotion/player").then((m) => m.Player),
  { ssr: false, loading: () => null }
) as unknown as PlayerComponent;

export function HeroMotion() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Honour reduced motion — keep the static poster, never mount the Player.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Defer one frame so the CSS poster paints first (protects LCP).
    const id = requestAnimationFrame(() => setEnabled(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0">
      {/* Instant static poster (same palette as the composition). */}
      <div className="hero-poster absolute inset-0" />

      {enabled && (
        <Player
          component={HeroBackground}
          inputProps={{
            base: palette.ink,
            accent: palette.accent,
            accent2: palette.accent2,
          }}
          durationInFrames={motion.heroDurationInFrames}
          fps={motion.fps}
          compositionWidth={1920}
          compositionHeight={1080}
          loop
          autoPlay
          controls={false}
          clickToPlay={false}
          doubleClickToFullscreen={false}
          spaceKeyToPlayOrPause={false}
          className="hero-player absolute inset-0"
          style={{ width: "100%", height: "100%" }}
        />
      )}
    </div>
  );
}
