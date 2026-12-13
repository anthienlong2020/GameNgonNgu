// Trò Chơi Ngôn Ngữ (chế độ Giao tiếp mỗi ngày) – phần LOGIC thuần (không đụng giao diện), test bằng: node test_logic.js ./src/logic.js
(function(root){
'use strict';
var PUNCT = /[。、！？!?.,，「」…~〜：:]/g;

function rng(seed){ // mulberry32: số ngẫu nhiên có hạt giống (để test lặp lại được)
  var a = (seed>>>0) || 1;
  return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
}
function shuffle(arr, R){ R=R||Math.random; var a=arr.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(R()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
// Xáo nhưng không để y như cũ (nếu có thể)
function shuffleNew(arr, R){
  var same=function(x){ for(var i=0;i<x.length;i++) if(x[i]!==arr[i]) return false; return true; };
  var uniq={}; arr.forEach(function(x){uniq[x]=1;}); if(Object.keys(uniq).length<2) return arr.slice();
  for(var k=0;k<20;k++){ var s=shuffle(arr,R); if(!same(s)) return s; }
  var s2=arr.slice(); s2.push(s2.shift()); return s2;
}
// Câu Nhật để hiện (bỏ dấu cách chia mảnh)
function jaShow(s){ return String(s).replace(/ /g,''); }
// Chữ của câu theo ngôn ngữ đang học
var COL={en:1, ja:2, zh:4}, READ={ja:3, zh:5};
function cjk(lang){ return lang==='ja' || lang==='zh'; }
function target(sen, lang){ var t=sen[COL[lang]]; return cjk(lang) ? jaShow(t) : t; }
// Cách đọc: Romaji (Nhật), Pinyin (Hoa)
function reading(sen, lang){ return READ[lang]!==undefined ? (sen[READ[lang]]||'') : ''; }
// Mảnh ghép: EN theo từ, JA/ZH theo cụm. Câu quá ngắn (<3 mảnh) thì tách từng chữ (tối đa 16 chữ).
function tiles(sen, lang){
  var raw = sen[COL[lang]];
  var words = raw.split(/\s+/).map(function(w){ return w.replace(PUNCT,''); }).filter(Boolean);
  if(cjk(lang) ? words.length<3 : words.length<2){
    var chars = Array.from(words.join('')).filter(function(c){ return cjk(lang) ? true : /[A-Za-z']/.test(c); });
    if(chars.length>=2 && chars.length<=16) return {list:chars, chars:true};
  }
  return {list:words, chars:false};
}
function sameSeq(a,b){ if(a.length!==b.length) return false; for(var i=0;i<a.length;i++) if(a[i]!==b[i]) return false; return true; }
// Bao nhiêu mảnh đầu tiên đã đúng (để tô xanh / gợi ý)
function goodPrefix(ans, picked){ var n=0; while(n<picked.length && n<ans.length && picked[n]===ans[n]) n++; return n; }
// Câu hỏi chọn đáp án: idx là câu đúng, pool là danh sách chỉ số có thể làm nhiễu
function choices(idx, pool, n, R){
  var others = shuffle(pool.filter(function(x){ return x!==idx; }), R).slice(0, n-1);
  return shuffle(others.concat([idx]), R);
}
function stars(errors, total){ if(errors<=0) return 3; if(errors<=Math.max(1,Math.ceil(total/5))) return 2; return 1; }
function dayKey(d){ d=d||new Date(); var m=d.getMonth()+1, dd=d.getDate(); return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(dd<10?'0':'')+dd; }
// Chuỗi ngày học liên tiếp
function streak(st, today){
  st = st || {last:'', days:0}; if(st.last===today) return {last:today, days:st.days||1};
  var t=new Date(today+'T12:00:00'), y=new Date(t.getTime()-864e5);
  return {last:today, days: (st.last===dayKey(y)) ? (st.days||0)+1 : 1};
}
// Chọn n câu cho 1 lượt, ưu tiên câu hay sai
function pick(list, n, weak, R){
  var w = shuffle(list.filter(function(x){ return weak && weak[x]; }), R);
  var rest = shuffle(list.filter(function(x){ return !(weak && weak[x]); }), R);
  return w.slice(0, Math.ceil(n/2)).concat(rest).concat(w.slice(Math.ceil(n/2))).slice(0, n);
}

// ---- Chế độ 3 (gõ) & 4 (nói): so sánh câu trả lời ----
function stripMarks(t){ return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC'); }
// Chuẩn hóa để so: bỏ dấu câu, khoảng trắng, hoa/thường; Latin bỏ dấu thanh (pinyin, romaji ō)
function fold(t){
  t=String(t).toLowerCase().replace(/[’‘`´]/g,"'").replace(/[。、！？!?.,，「」…~〜：:;"\-\s]/g,'').replace(/'/g,'');
  t=stripMarks(t);
  return t.replace(/ou/g,'o').replace(/oo/g,'o').replace(/uu/g,'u');
}
// Đúng nếu khớp câu gốc, hoặc khớp cách đọc (romaji/pinyin) với tiếng Nhật/Hoa
function typedOk(input, sen, lang){
  var a=fold(input); if(!a) return false;
  if(a===fold(target(sen,lang))) return true;
  var rd=reading(sen,lang); return !!rd && a===fold(rd);
}
function lev(a,b){ a=Array.from(a); b=Array.from(b); var m=a.length,n=b.length; if(!m) return n; if(!n) return m;
  var prev=[],cur=[],i,j; for(j=0;j<=n;j++) prev[j]=j;
  for(i=1;i<=m;i++){ cur=[i]; for(j=1;j<=n;j++){ cur[j]=Math.min(prev[j]+1, cur[j-1]+1, prev[j-1]+(a[i-1]===b[j-1]?0:1)); } prev=cur; } return prev[n]; }
// Độ giống (0..1) giữa câu nghe được và câu gốc
function similar(heard, sen, lang){
  var a=fold(heard), best=0; [target(sen,lang), reading(sen,lang)].forEach(function(t){ if(!t) return; var b=fold(t); if(!b) return; var v=1-lev(a,b)/Math.max(a.length,b.length); if(v>best) best=v; });
  return Math.max(0,best);
}
// Gợi ý gõ: hiện vài chữ đầu
function hintText(sen, lang, n){ var t=Array.from(target(sen,lang)); return t.slice(0,n).join('')+(n<t.length?'…':''); }

function level(xp){ return Math.floor(Math.sqrt((xp||0)/50))+1; }

root.GameLogic = {rng:rng, shuffle:shuffle, shuffleNew:shuffleNew, jaShow:jaShow, target:target, reading:reading, cjk:cjk, tiles:tiles, sameSeq:sameSeq,
  goodPrefix:goodPrefix, choices:choices, stars:stars, dayKey:dayKey, streak:streak, pick:pick, level:level, fold:fold, typedOk:typedOk, lev:lev, similar:similar, hintText:hintText};
})(typeof window!=='undefined' ? window : globalThis);
