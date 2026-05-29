/**
 * T10: Scene 编排器
 * 负责根据配置数据编排多个 Scene 的切换、转场与整体时间线。
 * T1 阶段仅提供最小可运行的占位 Composition。
 */

import React from 'react';

/**
 * Main — 视频主入口
 * T1 阶段：纯色画布占位，确保 remotion studio 可正常预览。
 * T10 阶段：将替换为真正的 Scene 编排逻辑。
 */
export const Main = () => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#0a0a0f',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '"PingFang SC", "Microsoft YaHei", system-ui, sans-serif',
      }}
    >
      <div
        style={{
          color: '#ffffff',
          fontSize: 48,
          fontWeight: 'bold',
          opacity: 0.3,
        }}
      >
        T1 Initialized
      </div>
    </div>
  );
};
