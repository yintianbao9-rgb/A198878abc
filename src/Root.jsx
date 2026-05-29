import React from 'react';
import { Composition } from 'remotion';
import { Main } from './compositions';
import { CANVAS, DEFAULT_DURATION_IN_FRAMES, RATIOS } from './constants';

export const Root = () => {
  return (
    <>
      {/* 默认竖屏 9:16（抖音） */}
      <Composition
        id="Main"
        component={Main}
        durationInFrames={DEFAULT_DURATION_IN_FRAMES}
        fps={CANVAS.FPS}
        width={RATIOS.VERTICAL.width}
        height={RATIOS.VERTICAL.height}
      />

      {/* 3:4（小红书） */}
      <Composition
        id="MainSquare"
        component={Main}
        durationInFrames={DEFAULT_DURATION_IN_FRAMES}
        fps={CANVAS.FPS}
        width={RATIOS.SQUARE.width}
        height={RATIOS.SQUARE.height}
      />

      {/* 16:9（视频号横屏） */}
      <Composition
        id="MainWide"
        component={Main}
        durationInFrames={DEFAULT_DURATION_IN_FRAMES}
        fps={CANVAS.FPS}
        width={RATIOS.WIDE.width}
        height={RATIOS.WIDE.height}
      />
    </>
  );
};
