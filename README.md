# 🎬 Remotion + MiniMax 短视频工作流

专为抖音/视频号/小红书设计的自动化视频生产管线。

## 📁 项目结构

```
remotion-project/
├── src/
│   ├── index.js          # Remotion 入口
│   ├── Root.jsx          # 合成定义（9:16, 3:4, 16:9）
│   └── Video.jsx         # 核心视频组件（文字动画+音频）
├── scripts/
│   ├── minimax-tts.js    # MiniMax 批量配音
│   └── ffmpeg-crop.js    # 多平台尺寸裁剪
├── prompts/
│   └── viral-copywriting.md  # 爆款文案生成模板
├── public/
│   ├── audio/            # 生成的配音文件
│   └── images/           # 背景图片素材
├── out/                  # Remotion 渲染输出
├── dist/                 # 多平台裁剪后的最终文件
├── package.json
└── remotion.config.js
```

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 MiniMax API

复制配置文件：
```bash
cp .env.example .env
```

编辑 `.env`，填入你的 MiniMax API Key：
```
MINIMAX_API_KEY=你的API_KEY
MINIMAX_GROUP_ID=你的GROUP_ID
```

### 3. 生成配音

批量模式（按 scripts/minimax-tts.js 中的 DEFAULT_SCRIPTS）：
```bash
npm run tts
```

单条交互模式：
```bash
npm run tts:single
```

配音文件会保存在 `public/audio/`。

### 4. 预览视频

```bash
npm start
```

浏览器打开 Remotion Studio，可实时预览和调整参数。

### 5. 渲染视频

```bash
# 默认 9:16 竖屏（抖音）
npm run build

# 或分别渲染各平台版本
npm run build:vertical   # 抖音 9:16
npm run build:square     # 小红书 3:4
npm run build:wide       # 视频号横屏 16:9
```

输出在 `out/` 目录。

### 6. 多平台裁剪

确保已安装 FFmpeg：
```bash
# Windows
winget install Gyan.FFmpeg

# Mac
brew install ffmpeg
```

执行裁剪：
```bash
npm run crop
```

一键生成抖音/小红书/视频号三种尺寸，输出在 `dist/`。

### 7. 完整流水线

```bash
npm run tts && npm run build && npm run crop
```

或：
```bash
npm run pipeline
```

## 📝 文案生成

参考 `prompts/viral-copywriting.md`，内含：
- 10大爆款文案公式
- 平台差异化指南（抖音/视频号/小红书）
- Remotion 视频分镜模板

在 Claude 对话中引用此文件，输入你的主题即可生成完整脚本。

## 🎨 自定义视频样式

修改 `src/Video.jsx` 中的 props：

```jsx
<ShortVideo
  title="你的标题"
  subtitle="你的副标题"
  audioUrl="audio/hook_01.mp3"
  coverImage="images/bg.jpg"
  bgColor="#1a1a2e"
  textColor="#ffffff"
  accentColor="#00d4ff"
/>
```

## 📌 注意事项

1. **MiniMax API**：需先在 [minimaxi.com](https://www.minimaxi.com/platform) 申请
2. **FFmpeg**：多平台裁剪必需，Windows 用户建议用 winget 安装
3. **Node.js**：要求 v18+
4. **字体**：默认使用系统字体（PingFang SC / Microsoft YaHei），如需自定义字体请将字体文件放入 `public/` 并在 CSS 中引用

## 🛠️ 进阶玩法

- 接入 **Remotion Player** 做在线视频编辑器
- 用 **@remotion/lottie** 添加 Lottie 动画
- 用 **@remotion/gif** 添加 GIF 素材
- 部署到 **AWS Lambda / Cloud Run** 云端渲染

---

Made with ❤️ for 自媒体创作者
