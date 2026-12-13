// node test_logic.js ./src/logic.js ./src/data.js  → phải in ALL PASS
const fs=require('fs'),path=require('path');
eval(fs.readFileSync(path.resolve(process.argv[2]||'./src/logic.js'),'utf8'));
eval(fs.readFileSync(path.resolve(process.argv[3]||'./src/data.js'),'utf8')+';globalThis.TOPICS=TOPICS;');
const L=globalThis.GameLogic; let fail=0;
function ok(c,m){ if(!c){ fail++; console.log('FAIL',m); } }
const R=L.rng(42);
// 1. Dữ liệu đủ và đúng mẫu
let n=0; TOPICS.forEach(t=>t.s.forEach(s=>{ n++; ok(s.length===4 && s.every(x=>typeof x==='string'&&x.trim()), 'mẫu câu '+s[0]); ok(!/[A-Za-z]/.test(s[2]),'câu Nhật có chữ Latin: '+s[2]); }));
ok(n>=100 && n<=200, 'số câu 100-200: '+n);
// 2. Mảnh ghép ghép lại = câu gốc (bỏ dấu câu)
TOPICS.forEach(t=>t.s.forEach(s=>{ ['en','ja'].forEach(lg=>{
  const tl=L.tiles(s,lg); ok(tl.list.length>=2,'ít mảnh: '+s[lg==='ja'?2:1]);
  const strip=x=>x.replace(/[。、！？!?.,\s]/g,'');
  ok(strip(tl.list.join(''))===strip(lg==='ja'?L.jaShow(s[2]):s[1]), 'ghép lại sai '+s[1]);
  ok(tl.list.length<=16,'quá nhiều mảnh '+s[1]);
});}));
ok(L.tiles(['','Hello.','こんにちは。',''],'en').chars===true,'Hello tách chữ');
ok(L.tiles(['','Good morning.','おはよう ございます。',''],'ja').list.length===9,'おはようございます 9 chữ');
ok(L.tiles(['','How are you?','',''],'en').list.join('|')==='How|are|you','tách từ');
// 3. Xáo không trùng
for(let i=0;i<50;i++){ const a=['a','b','c','d']; ok(!L.sameSeq(L.shuffleNew(a,R),a),'shuffleNew trùng'); }
ok(L.shuffleNew(['x','x'],R).join('')==='xx','toàn giống nhau');
// 4. Đáp án chọn
for(let i=0;i<50;i++){ const c=L.choices(3,[0,1,2,3,4,5,6],4,R); ok(c.length===4 && c.includes(3) && new Set(c).size===4,'choices'); }
ok(L.choices(1,[0,1],4,R).length===2,'choices ít câu');
// 5. Sao, chuỗi ngày, cấp
ok(L.stars(0,10)===3 && L.stars(2,10)===2 && L.stars(5,10)===1,'stars');
ok(L.streak({last:'2026-12-12',days:4},'2026-12-13').days===5,'streak +1');
ok(L.streak({last:'2026-12-10',days:4},'2026-12-13').days===1,'streak đứt');
ok(L.streak({last:'2026-12-13',days:4},'2026-12-13').days===4,'streak cùng ngày');
ok(L.streak({last:'2026-02-28',days:1},'2026-03-01').days===2,'streak qua tháng');
ok(L.level(0)===1 && L.level(50)===2 && L.level(200)===3,'level');
ok(L.goodPrefix(['a','b','c'],['a','b','x'])===2,'goodPrefix');
// 6. pick ưu tiên câu sai
const p=L.pick([0,1,2,3,4,5,6,7,8,9],4,{7:1,8:1},R); ok(p.length===4 && p.includes(7) && p.includes(8),'pick câu sai');
console.log(fail? fail+' FAIL' : 'ALL PASS ('+n+' câu)');
