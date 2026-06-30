const fs = require('fs');
const dir = String.raw`D:\downlond\mimocode-windows-x64\Mineradio-KG-main\Mineradio-KG-main\音源\音源`;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
for (const f of files) {
  const c = fs.readFileSync(dir + '\\' + f, 'utf8');
  const awaitCount = (c.match(/await\s+lx\.request/g) || []).length;
  const fetchCount = (c.match(/\bfetch\b/g) || []).length;
  const xhrCount = (c.match(/XMLHttpRequest|xhr/gi) || []).length;
  const axiosCount = (c.match(/axios/gi) || []).length;
  const requireCount = (c.match(/require\s*\(/g) || []).length;
  const httpCount = (c.match(/\bhttp\b|\bhttps\b/g) || []).length;
  console.log(f.substring(0, 30).padEnd(32) + '| await_lx:' + awaitCount + ' fetch:' + fetchCount + ' xhr:' + xhrCount + ' axios:' + axiosCount + ' require:' + requireCount + ' http:' + httpCount);
}
