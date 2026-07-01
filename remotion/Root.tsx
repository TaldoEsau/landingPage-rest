import React from "react";
import { Composition } from "remotion";
import { HeroBackground } from "./HeroBackground";
import { palette, motion } from "../lib/design-system";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HeroBackground"
      component={HeroBackground}
      durationInFrames={motion.heroDurationInFrames}
      fps={motion.fps}
      width={1920}
      height={1080}
      defaultProps={{
        base: palette.ink,
        accent: palette.accent,
        accent2: palette.accent2,
      }}
    />
  );
};
