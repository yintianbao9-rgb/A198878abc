const { Config } = require('@remotion/cli/config');

// 视频编码与输出配置
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

// 明确指定入口与静态资源目录
Config.setEntryPoint('./src/index.js');
Config.setPublicDir('./public');
