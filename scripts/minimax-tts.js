const fs = require('fs');
const path = require('path');

// 加载 .env 文件
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// ==========================================
// MiniMax TTS 批量配音脚本
// ==========================================
// 用法:
//   npm run tts              (批量模式)
//   npm run tts:single       (单条交互模式)
//
// 环境变量配置（推荐放 .env 文件或用系统环境变量）:
//   MINIMAX_API_KEY=你的API_KEY
//   MINIMAX_GROUP_ID=你的GROUP_ID
// ==========================================

const MINIMAX_API_KEY = process.env.MINIMAX_API_KEY || 'YOUR_MINIMAX_API_KEY';
const MINIMAX_GROUP_ID = process.env.MINIMAX_GROUP_ID || 'YOUR_MINIMAX_GROUP_ID';
const API_URL = 'https://api.minimaxi.com/v1/t2a_v2';

// 默认批量配音文案（可修改）
const DEFAULT_SCRIPTS = [
  {
    text: '你知道吗？人工智能正在彻底改变短视频行业，今天我用30秒告诉你，普通人如何用AI做出百万播放的爆款视频。',
    output: 'hook_01.mp3',
    voice_id: 'ttv-voice-2026052611162826-DGjcPqn8',
    speed: 1.1
  },
  {
    text: '第一步，用Remotion写代码做视频，不用学PR也能做出电影级动画。第二步，接MiniMax配音，声音比真人还好听。第三步，一键分发到抖音、视频号、小红书。',
    output: 'content_01.mp3',
    voice_id: 'ttv-voice-2026052611162826-DGjcPqn8',
    speed: 1.0
  },
  {
    text: '关注我，下期教你如何用AI一天做出100条短视频，真正实现睡后收入！',
    output: 'cta_01.mp3',
    voice_id: 'ttv-voice-2026052611162826-DGjcPqn8',
    speed: 1.0
  }
];

// 可用音色参考
const VOICES = {
  'ttv-voice-2026052611162826-DGjcPqn8': '你的专属克隆音色（默认）',
  'male-qn-qingse': '青涩男声',
  'male-qn-jingying': '精英男声',
  'male-qn-badao': '霸道男声',
  'female-shaonv': '少女声',
  'female-chengshu': '成熟女声',
  'female-yujie': '御姐声',
  'presenter_male': '解说男声',
  'audiobook_male_1': '磁性男声'
};

async function generateTTS({ text, output, voice_id = 'male-qn-qingse', speed = 1.0, vol = 1.0 }) {
  const payload = {
    model: 'speech-01-turbo',
    text: text,
    stream: false,
    voice_setting: {
      voice_id,
      speed,
      vol,
      pitch: 0
    },
    audio_setting: {
      sample_rate: 32000,
      bitrate: 128000,
      format: 'mp3',
      channel: 1
    }
  };

  try {
    console.log(`\n🎙️ 正在生成: ${output}`);
    console.log(`   音色: ${VOICES[voice_id] || voice_id} | 语速: ${speed}x`);
    console.log(`   文案: ${text.slice(0, 50)}...`);

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${MINIMAX_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ...payload,
        group_id: MINIMAX_GROUP_ID
      })
    });

    const data = await response.json();

    if (data.base_resp && data.base_resp.status_code !== 0) {
      throw new Error(`${data.base_resp.status_msg} (code: ${data.base_resp.status_code})`);
    }

    // MiniMax 返回 hex 编码的音频数据
    const audioHex = data.data.audio;
    const audioBuffer = Buffer.from(audioHex, 'hex');

    const outputPath = path.join(__dirname, '..', 'public', 'audio', output);
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, audioBuffer);

    // 计算音频时长（估算：MP3 128kbps 约为 16KB/秒）
    const durationSec = Math.round(audioBuffer.length / 16000);
    console.log(`✅ 成功 | 大小: ${(audioBuffer.length / 1024).toFixed(1)}KB | 约${durationSec}秒`);

    return {
      path: outputPath,
      duration: durationSec,
      text
    };
  } catch (err) {
    console.error(`❌ 失败: ${output}`, err.message);
    throw err;
  }
}

async function batchMode() {
  console.log('🚀 MiniMax 批量配音开始...\n');
  console.log('═══════════════════════════════════════');

  const results = [];
  for (const script of DEFAULT_SCRIPTS) {
    try {
      const result = await generateTTS(script);
      results.push(result);
    } catch (err) {
      console.error('跳过该条，继续下一条...');
    }
  }

  console.log('\n═══════════════════════════════════════');
  console.log('🎉 批量配音完成！');
  console.log(`📁 输出目录: public/audio/`);
  console.log(`📊 总计: ${results.length}/${DEFAULT_SCRIPTS.length} 条成功`);

  // 生成 Remotion 可用的音频清单
  const manifestPath = path.join(__dirname, '..', 'public', 'audio', 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(results, null, 2));
  console.log(`📝 已生成 manifest.json，可直接导入 Remotion`);

  return results;
}

async function singleMode() {
  const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const ask = (q) => new Promise(resolve => readline.question(q, resolve));

  console.log('🎙️ MiniMax 单条配音模式\n');
  console.log('可用音色:');
  Object.entries(VOICES).forEach(([id, name]) => console.log(`  ${id} - ${name}`));

  const text = await ask('\n请输入文案: ');
  const voice_id = await ask('选择音色 (默认 male-qn-qingse): ') || 'male-qn-qingse';
  const speed = parseFloat(await ask('语速 (0.5-2.0, 默认1.0): ') || '1.0');
  const filename = await ask('输出文件名 (默认 output.mp3): ') || 'output.mp3';

  readline.close();

  const result = await generateTTS({
    text,
    output: filename,
    voice_id,
    speed
  });

  console.log(`\n✅ 完成！文件保存在: ${result.path}`);
  return result;
}

function main() {
  // 检查 API 配置
  if (MINIMAX_API_KEY.includes('YOUR_') || MINIMAX_GROUP_ID.includes('YOUR_')) {
    console.error('❌ 请先配置 MiniMax API 密钥！');
    console.error('   方法1: 设置环境变量 MINIMAX_API_KEY 和 MINIMAX_GROUP_ID');
    console.error('   方法2: 修改 scripts/minimax-tts.js 开头的配置');
    process.exit(1);
  }

  const isSingle = process.argv.includes('--single');

  if (isSingle) {
    singleMode().catch(console.error);
  } else {
    batchMode().catch(console.error);
  }
}

if (require.main === module) {
  main();
}

module.exports = { generateTTS, batchMode, VOICES };
