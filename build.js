// Ghép thành 1 file chạy được (không cần mạng):
//   node build.js <thư mục>   – nếu <thư mục>/src có: ghi dist/index.html; nếu không (để phẳng như trên Drive): ghi index.html cạnh các file
const fs=require('fs'),path=require('path');
const d=process.argv[2]||'.', hasSrc=fs.existsSync(path.join(d,'src','ui.html'));
const base=hasSrc?path.join(d,'src'):d, out=hasSrc?path.join(d,'dist','index.html'):path.join(d,'index.html');
const r=f=>fs.readFileSync(path.join(base,f),'utf8');
const ui=r('ui.html').replace('/*__DATA__*/',()=>r('data.js')+'\n'+r('modes_data.js')).replace('/*__GLYPH__*/',()=>r('glyph_kana.js')).replace('/*__LOGIC__*/',()=>r('logic.js')).replace('__LOGO__',()=>r('logo.txt').trim());
fs.mkdirSync(path.dirname(out),{recursive:true}); fs.writeFileSync(out, ui);
console.log('built', out, fs.statSync(out).size);
