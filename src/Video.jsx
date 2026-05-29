import React from 'react';
import {
  useVideoConfig,
  useCurrentFrame,
  Audio,
  staticFile,
  Img,
  interpolate,
  Easing,
  Sequence,
} from 'remotion';

// 文字动画组件
const AnimatedText = ({ text, style, delay = 0, duration = 30 }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [delay, delay + 10],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(
    frame,
    [delay, delay + duration],
    [50, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  return (
    <div style={{
      ...style,
      opacity,
      transform: `translateY(${translateY}px)`,
    }}>
      {text}
    </div>
  );
};

// 进度条组件
const ProgressBar = ({ color = '#00d4ff' }) => {
  const { durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();

  const progress = interpolate(
    frame,
    [0, durationInFrames],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
      height: 8,
      backgroundColor: 'rgba(255,255,255,0.1)',
      zIndex: 10,
    }}>
      <div style={{
        width: `${progress}%`,
        height: '100%',
        backgroundColor: color,
        transition: 'width 0.1s linear',
      }} />
    </div>
  );
};

export const ShortVideo = (props) => {
  const {
    title,
    subtitle,
    audioUrl,
    coverImage,
    bgColor = '#1a1a2e',
    textColor = '#ffffff',
    accentColor = '#00d4ff',
  } = props;

  const { width, height, durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();

  // 背景缩放动画
  const scale = interpolate(
    frame,
    [0, durationInFrames],
    [1, 1.1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // 装饰圆环旋转
  const rotate = interpolate(
    frame,
    [0, durationInFrames],
    [0, 360],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div style={{
      width,
      height,
      backgroundColor: bgColor,
      position: 'relative',
      overflow: 'hidden',
      fontFamily: '"PingFang SC", "Microsoft YaHei", system-ui, sans-serif',
    }}>
      {/* 背景图或视频 */}
      {coverImage ? (
        <Img
          src={staticFile(coverImage)}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
            opacity: 0.4,
          }}
        />
      ) : (
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `linear-gradient(135deg, ${bgColor} 0%, ${accentColor}22 100%)`,
        }} />
      )}

      {/* 装饰元素 */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '-10%',
        width: height * 0.6,
        height: height * 0.6,
        borderRadius: '50%',
        border: `2px solid ${accentColor}33`,
        transform: `rotate(${rotate}deg)`,
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-15%',
        left: '-15%',
        width: height * 0.8,
        height: height * 0.8,
        borderRadius: '50%',
        border: `1px solid ${accentColor}22`,
        transform: `rotate(${-rotate * 0.5}deg)`,
      }} />

      {/* 内容区域 */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 60px',
        boxSizing: 'border-box',
      }}>
        {/* 标签 */}
        <Sequence from={0} durationInFrames={durationInFrames}>
          <AnimatedText
            text="🔥 热门推荐"
            delay={5}
            duration={20}
            style={{
              fontSize: Math.min(width, height) * 0.035,
              color: accentColor,
              fontWeight: 600,
              letterSpacing: 4,
              textTransform: 'uppercase',
              marginBottom: 30,
            }}
          />
        </Sequence>

        {/* 主标题 */}
        <Sequence from={0} durationInFrames={durationInFrames}>
          <AnimatedText
            text={title}
            delay={15}
            duration={25}
            style={{
              fontSize: Math.min(width, height) * 0.08,
              color: textColor,
              fontWeight: 'bold',
              textAlign: 'center',
              lineHeight: 1.3,
              marginBottom: 40,
              textShadow: '0 4px 30px rgba(0,0,0,0.3)',
            }}
          />
        </Sequence>

        {/* 分割线 */}
        <Sequence from={0} durationInFrames={durationInFrames}>
          <div style={{
            width: 80,
            height: 4,
            backgroundColor: accentColor,
            borderRadius: 2,
            marginBottom: 40,
            transform: `scaleX(${interpolate(frame, [30, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
          }} />
        </Sequence>

        {/* 副标题 */}
        <Sequence from={0} durationInFrames={durationInFrames}>
          <AnimatedText
            text={subtitle}
            delay={35}
            duration={25}
            style={{
              fontSize: Math.min(width, height) * 0.045,
              color: textColor,
              opacity: 0.85,
              textAlign: 'center',
              lineHeight: 1.5,
              maxWidth: '80%',
            }}
          />
        </Sequence>

        {/* CTA 按钮 */}
        <Sequence from={60} durationInFrames={durationInFrames - 60}>
          <div style={{
            marginTop: 60,
            padding: '18px 50px',
            backgroundColor: accentColor,
            borderRadius: 50,
            fontSize: Math.min(width, height) * 0.035,
            fontWeight: 'bold',
            color: '#fff',
            boxShadow: `0 10px 40px ${accentColor}66`,
            transform: `translateY(${interpolate(frame, [60, 80], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.7)) })}px)`,
            opacity: interpolate(frame, [60, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}>
            👉 点击关注，下期更精彩
          </div>
        </Sequence>
      </div>

      {/* 音频 */}
      {audioUrl && (
        <Audio src={staticFile(audioUrl)} volume={0.8} />
      )}

      {/* 进度条 */}
      <ProgressBar color={accentColor} />

      {/* 平台水印 */}
      <div style={{
        position: 'absolute',
        bottom: 30,
        right: 30,
        fontSize: 20,
        color: `${textColor}66`,
        zIndex: 10,
      }}>
        @你的账号名
      </div>
    </div>
  );
};
