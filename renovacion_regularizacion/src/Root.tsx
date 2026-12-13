import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";
import { FPS } from "./guion";
import { getSceneTimings } from "./timings";

export const Root: React.FC = () => {
  const { totalFrames } = getSceneTimings();
  return (
    <Composition
      id="RenovacionRegularizacion"
      component={Video}
      durationInFrames={totalFrames}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
