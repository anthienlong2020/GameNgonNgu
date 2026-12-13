// node test_logic.js ./src/logic.js ./src/data.js  → phải in ALL PASS
const fs=require('fs'),path=require('path');
eval(fs.readFileSync(path.resolve(process.argv[2]||'./src/logic.js'),'utf8'));
eval(fs.readFileSync(path.resolve(process.argv[3]||'./src/data.js'),'utf8')+';globalThis.TOPICS=TOPICS;');
const MD=process.argv[4]||path.join(path.dirname(path.resolve(process.argv[3]||'./src/data.js')),'modes_data.js');
eval(fs.readFileSync(MD,'utf8')+';globalThis.DIALOGS=DIALOGS;globalThis.VOCAB=VOCAB;');
const L=globalThis.GameLogic; let fail=0;
function ok(c,m){ if(!c){ fail++; console.log('FAIL',m); } }
const R=L.rng(42);
// 1. Dữ liệu đủ và đúng mẫu
let n=0; TOPICS.forEach(t=>t.s.forEach(s=>{ n++; ok(s.length===6 && s.every(x=>typeof x==='string'&&x.trim()), 'mẫu câu '+s[0]); ok(!/[A-Za-z]/.test(s[2]),'câu Nhật có chữ Latin: '+s[2]); ok(!/[A-Za-z]/.test(s[4]),'câu Hoa có chữ Latin: '+s[4]); ok(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(s[5]),'pinyin thiếu dấu: '+s[5]); }));
ok(n>=100 && n<=200, 'số câu 100-200: '+n);
// 2. Mảnh ghép ghép lại = câu gốc (bỏ dấu câu)
TOPICS.forEach(t=>t.s.forEach(s=>{ ['en','ja','zh'].forEach(lg=>{
  const tl=L.tiles(s,lg); ok(tl.list.length>=2,'ít mảnh: '+L.target(s,lg));
  const strip=x=>x.replace(/[。、！？!?.,，\s]/g,'');
  ok(strip(tl.list.join(''))===strip(L.target(s,lg)), 'ghép lại sai '+L.target(s,lg));
  ok(tl.list.length<=16,'quá nhiều mảnh '+s[1]);
});}));
ok(L.tiles(['','Hello.','こんにちは。',''],'en').chars===true,'Hello tách chữ');
ok(L.tiles(['','Good morning.','おはよう ございます。',''],'ja').list.length===9,'おはようございます 9 chữ');
ok(L.tiles(['','How are you?','',''],'en').list.join('|')==='How|are|you','tách từ');
ok(L.target(TOPICS[0].s[3],'zh')==='你好吗？' && L.reading(TOPICS[0].s[3],'zh')==='Nǐ hǎo ma?' && L.reading(TOPICS[0].s[3],'en')==='','target/reading zh');
// không có 2 câu trùng nhau trong cùng ngôn ngữ (để câu hỏi chọn không bị 2 đáp án giống)
['en','ja','zh'].forEach(lg=>{ const seen={}; TOPICS.forEach(t=>t.s.forEach(s=>{ const x=L.target(s,lg); ok(!seen[x],'trùng câu '+lg+': '+x); seen[x]=1; })); });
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
// 7. Gõ câu (chế độ 3)
const s0=TOPICS[0].s[4]; // Tôi khỏe, cảm ơn
ok(L.typedOk("i'm fine thank you",s0,'en') && L.typedOk("I’m fine, thank you!",s0,'en') && !L.typedOk("im fine",s0,'en'),'typed en');
ok(L.typedOk('元気です、ありがとう',s0,'ja') && L.typedOk('genki desu arigato',s0,'ja') && L.typedOk('Genki desu, arigatou',s0,'ja'),'typed ja (chữ / romaji)');
ok(L.typedOk('我很好谢谢',s0,'zh') && L.typedOk('wo hen hao xiexie',s0,'zh') && !L.typedOk('wo hen hao',s0,'zh'),'typed zh (chữ / pinyin)');
ok(L.typedOk('o genki desu ka',TOPICS[0].s[3],'ja'),'romaji có gạch nối');
// 8. Nói theo (chế độ 4)
ok(L.similar('how are you',TOPICS[0].s[3],'en')===1 && L.similar('how are',TOPICS[0].s[3],'en')<1 && L.similar('how are',TOPICS[0].s[3],'en')>0.5,'similar');
ok(L.similar('你好吗',TOPICS[0].s[3],'zh')===1,'similar zh'); ok(L.lev('abc','abd')===1,'lev');
// 9. Hội thoại & từ vựng (chế độ 2, 5)
ok(DIALOGS.length>=10,'đủ hội thoại');
DIALOGS.forEach(d=>{ ok(d.l.length>=4 && d.l.some(x=>x[0]==='B'),'hội thoại ngắn quá '+d.vi); d.l.forEach(([w,k])=>{ const p=k.split('-').map(Number); ok((w==='A'||w==='B') && TOPICS[p[0]] && TOPICS[p[0]].s[p[1]],'mã câu sai '+k); }); });
let nw=0; VOCAB.forEach(v=>v.w.forEach(w=>{ nw++; ok(w.length===7 && w.every(x=>x&&x.trim()),'từ vựng sai mẫu '+w[1]); ok(!/[A-Za-z]/.test(w[3]+w[5]),'từ Nhật/Hoa có chữ Latin '+w[1]); }));
ok(nw>=60,'đủ 60 từ: '+nw);
console.log(fail? fail+' FAIL' : 'ALL PASS ('+n+' câu)');
