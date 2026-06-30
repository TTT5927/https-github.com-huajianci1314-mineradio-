const { loadSourceDirectory, getMusicUrl } = require('./lx-source-bridge');
const path = require('path');
const fs = require('fs');

async function test() {
  await loadSourceDirectory(path.join(__dirname, '音源', '音源'));
  const dir2 = path.join(__dirname, '音源2026.6.17');
  if (fs.existsSync(dir2)) await loadSourceDirectory(dir2);
  
  // 测试一首WY歌曲 - 用更完整的musicInfo
  const wyInfo = { 
    songmid: '1901371647', id: '1901371647', 
    name: '孤勇者', artist: '陈奕迅',
    copyrightId: '', albumId: '', hash: '',
    source: 'wy', type: 'wy'
  };
  
  console.log('=== WY 播放测试 ===');
  const start = Date.now();
  try {
    const url = await getMusicUrl('wy', wyInfo, '320k');
    console.log('成功! 耗时:', Date.now()-start+'ms');
    console.log('URL:', url ? url.substring(0,100) : 'null');
  } catch(e) {
    console.log('失败! 耗时:', Date.now()-start+'ms');
    console.log('错误:', e.message.substring(0,200));
  }
}
test();
