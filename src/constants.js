/**
 * 全局常量定义
 * 后续 T2（主题）和 T11（Config 数据结构）会在此基础上扩展
 */

// 画布尺寸（竖屏 9:16 为默认基准）
export const CANVAS = {
  WIDTH: 1080,
  HEIGHT: 1920,
  FPS: 30,
};

// 平台预设比例
export const RATIOS = {
  VERTICAL: { width: 1080, height: 1920, label: '9:16' },   // 抖音
  SQUARE:   { width: 1080, height: 1440, label: '3:4' },    // 小红书
  WIDE:     { width: 1920, height: 1080, label: '16:9' },   // 视频号横屏
};

// 默认视频时长（帧）
export const DEFAULT_DURATION_IN_FRAMES = 900; // 30s
