const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// ==========================================
// FFmpeg 多平台视频裁剪脚本
// ==========================================
// 用法:
//   npm run crop                    (裁剪 out/video.mp4)
//   node scripts/ffmpeg-crop.js <输入视频>
//
// 输出:
//   dist/视频名_douyin.mp4     (1080x1920, 9:16)
//   dist/视频名_xiaohongshu.mp4 (1080x1440, 3:4)
//   dist/视频名_shipinhao.mp4   (1920x1080, 16:9)
// ==========================================

const INPUT_DIR = path.join(__dirname, '..', 'out');
const OUTPUT_DIR = path.join(__dirname, '..', 'dist');

// 平台配置
const PLATFORMS = [
  {
    name: 'douyin',
    label: '抖音',
    width: 1080,
    height: 1920,
    ratio: '9:16',
    description: '竖屏全屏，适合抖音/视频号竖版',
    // 居中裁剪，保持比例，黑边填充
    filter(width, height) {
      return `scale=${this.width}:${this.height}:force_original_aspect_ratio=decrease,` +
             `pad=${this.width}:${this.height}:(ow-iw)/2:(oh-ih)/2:black`;
    }
  },
  {
    name: 'xiaohongshu',
    label: '小红书',
    width: 1080,
    height: 1440,
    ratio: '3:4',
    description: '适合小红书笔记视频',
    filter() {
      return `scale=${this.width}:${this.height}:force_original_aspect_ratio=decrease,` +
             `pad=${this.width}:${this.height}:(ow-iw)/2:(oh-ih)/2:black`;
    }
  },
  {
    name: 'shipinhao',
    label: '视频号横屏',
    width: 1920,
    height: 1080,
    ratio: '16:9',
    description: '适合视频号横屏/B站',
    filter() {
      return `scale=${this.width}:${this.height}:force_original_aspect_ratio=decrease,` +
             `pad=${this.width}:${this.height}:(ow-iw)/2:(oh-ih)/2:black`;
    }
  }
];

function checkFFmpeg() {
  try {
    const version = execSync('ffmpeg -version', { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
    const match = version.match(/ffmpeg version (\S+)/);
    console.log(`✅ FFmpeg 已安装: ${match ? match[1] : '未知版本'}\n`);
    return true;
  } catch {
    console.error('❌ 未检测到 FFmpeg，请先安装:');
    console.error('   Windows: winget install Gyan.FFmpeg');
    console.error('   Mac: brew install ffmpeg');
    console.error('   或访问 https://ffmpeg.org/download.html');
    return false;
  }
}

function processVideo(inputFile) {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const baseName = path.basename(inputFile, path.extname(inputFile));
  const results = [];

  for (const platform of PLATFORMS) {
    const outputFile = path.join(OUTPUT_DIR, `${baseName}_${platform.name}.mp4`);
    const filter = platform.filter();

    const cmd = [
      'ffmpeg',
      '-y', // 覆盖输出
      `-i "${inputFile}"`,
      `-vf "${filter}"`,
      '-c:v libx264',
      '-preset fast',      // 编码速度/质量平衡
      '-crf 23',           // 质量参数 (0=无损, 23=默认, 28=较小)
      '-pix_fmt yuv420p',  // 兼容性
      '-c:a aac',
      '-b:a 128k',
      '-ar 44100',
      '-movflags +faststart', // 网页播放优化
      `"${outputFile}"`
    ].join(' ');

    console.log(`🎬 [${platform.label}] ${platform.ratio}`);
    console.log(`   输出: ${outputFile}`);
    console.log(`   尺寸: ${platform.width}x${platform.height}`);

    try {
      execSync(cmd, { stdio: 'pipe', encoding: 'utf8' });

      const stats = fs.statSync(outputFile);
      const sizeMB = (stats.size / 1024 / 1024).toFixed(2);
      console.log(`   ✅ 完成 | ${sizeMB} MB\n`);

      results.push({
        platform: platform.name,
        label: platform.label,
        path: outputFile,
        size: `${sizeMB} MB`,
        width: platform.width,
        height: platform.height
      });
    } catch (err) {
      console.error(`   ❌ 失败: ${err.message}\n`);
    }
  }

  return results;
}

function printSummary(results, inputFile) {
  console.log('═══════════════════════════════════════');
  console.log('🎉 多平台裁剪完成！');
  console.log(`📁 输入: ${inputFile}`);
  console.log(`📂 输出目录: ${OUTPUT_DIR}\n`);

  results.forEach(r => {
    console.log(`   ${r.label.padEnd(8)} ${r.width}x${r.height}  ${r.size.padStart(8)}  ${path.basename(r.path)}`);
  });

  console.log('\n💡 提示:');
  console.log('   • 如需更高画质，修改 -crf 为 18 (文件更大)');
  console.log('   • 如需更小文件，修改 -crf 为 28');
  console.log('   • 如需 HEVC/H.265 编码，将 libx264 改为 libx265');
}

function main() {
  if (!checkFFmpeg()) {
    process.exit(1);
  }

  const args = process.argv.slice(2);
  const inputFile = args[0] || path.join(INPUT_DIR, 'video.mp4');

  if (!fs.existsSync(inputFile)) {
    console.error(`❌ 找不到输入文件: ${inputFile}`);
    console.error('\n用法:');
    console.error('  npm run crop');
    console.error('  node scripts/ffmpeg-crop.js <视频路径>');
    console.error('\n请先运行 npm run build 生成视频');
    process.exit(1);
  }

  console.log(`🚀 开始多平台裁剪\n输入: ${inputFile}\n`);

  const results = processVideo(inputFile);

  if (results.length > 0) {
    printSummary(results, inputFile);
  } else {
    console.error('❌ 所有平台裁剪均失败');
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { processVideo, PLATFORMS };
