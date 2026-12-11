// Fiches de grammaire + exercices à trous (correction automatique). Données : exercices-data.js (window.EXO).
(function(){
const XL=s=>typeof locText==="function"?locText(s):s;
const H=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const EX=()=>window.EXO||[];
const KEY="jpb-exo";
const best=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const setBest=(id,p)=>{const b=best();if(!(b[id]>=p)){b[id]=p;try{localStorage.setItem(KEY,JSON.stringify(b))}catch(e){}}};
const norm=s=>String(s).normalize("NFC").replace(/[’ʼ`]/g,"'").replace(/\s+/g," ").replace(/\s*'\s*/g,"'").trim().toLowerCase().replace(/[.!?]+$/,"");
const STEP=n=>(typeof STEPS!=="undefined"&&STEPS[n-1])?STEPS[n-1][0]:"";
const A2N=17;

// Sert de fiches « de base » à la page Grammaire (Ressources) : un thème par chapitre.
window.GRAM_BASE=EX().slice().sort((a,b)=>(a.ch||99)-(b.ch||99)).map(f=>({id:f.id,lvl:f.lvl,order:f.ch||99,tfr:f.tfr,tzh:f.tzh,bfr:f.rfr,bzh:f.rzh,ex:[],
  theme:f.ch?(f.ch>A2N?"A2 · ch. "+(f.ch-A2N):"A1 · ch. "+f.ch)+" — "+STEP(f.ch).split(" · ")[0]:"B1 — Pour aller plus loin · 拓展"}));

// Tuiles dans les chapitres (n = index 0-based de STEPS)
window.exoTiles=function(n){return EX().filter(f=>f.ch===n+1).map(f=>{const p=best()[f.id]||0,ok=p>=80;
  return`<div class="hm-t${ok?" done":""}" style="--c:${f.img?"#e07a2f":"#2f6db5"}" onclick="ficheOpen('${f.id}','${n<A2N?"home":"a2page"}')"><div class="ic">${f.img?"🖼️":"✍️"}</div><div><b>${H(XL((f.img?"Fiche · 卡片":"Exercices · 练习")))} : ${H(f.tfr)}${f.tzh?` · ${H(f.tzh)}`:""}</b><div class="meta"><div class="hm-bar"><i style="width:${p}%"></i></div><span>${ok?"✓":p+"%"}</span></div></div></div>`}).join("")+picTile(n)};
// Règle enrichie : lignes « | a | b | » = tableau (1re ligne = en-tête), **gras**, {m:texte} bleu, {f:texte} rose, {p:texte} vert.
const RT=s=>{const L=String(s||"").split("\n"),o=[];let t=null;const fmt=x=>H(x).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\{([mfp]):(.+?)\}/g,'<span class="g-$1">$2</span>');
  for(const l of L){if(/^\s*\|/.test(l)){const c=l.trim().replace(/^\||\|$/g,"").split("|").map(x=>fmt(x.trim()));if(!t){t=[];o.push(t)}t.push(c)}else{t=null;o.push(fmt(l))}}
  return o.map(x=>Array.isArray(x)?`<div class="exo-tw"><table class="exo-t">${x.map((r,i)=>`<tr>${r.map(c=>i?`<td>${c}</td>`:`<th>${c}</th>`).join("")}</tr>`).join("")}</table></div>`:`<div>${x||"&nbsp;"}</div>`).join("")};
const TAG=s=>{const m=String(s||"").match(/^(.*?)\s*\[([^\]]+)\]\s*$/);if(!m)return[s,""];
  return[m[1],m[2].split("·").map(x=>x.trim()).map(x=>`<span class="tg ${/^m\./.test(x)?"g-m":/^f\./.test(x)?"g-f":/^pl\./.test(x)?"g-p":""}">${H(x)}</span>`).join("")]};

let F=null,FROM="home";
window.ficheOpen=function(id,from){const f=EX().find(x=>x.id===id);if(!f)return;F=f;FROM=from||FROM;cur=window.ficheOpen;cat=null;head();
  const back=FROM==="gram"?[["Grammaire · 语法","grammarPage"]]:FROM==="a2page"?[["🎓 A2","a2page"]]:[];
  crumb([[XL("🏠 Parcours · 路径"),"home"],...back.map(([t,g])=>[XL(t),g]),[H(f.tfr)]]);
  const zh=typeof UI!=="function"||UI()!=="fr";
  $.innerHTML=`<div class="hm exo">
   <div class="hm-card"><span class="cm-pill lv">${f.lvl}</span>${f.ch?` <small style="color:var(--mut)">${H(STEP(f.ch).split(" · ")[0])}</small>`:""}<h2 style="margin:6px 0 0">${H(f.tfr)}</h2>${zh&&f.tzh?`<div style="color:var(--mut)">${H(f.tzh)}</div>`:""}</div>
   ${f.img?`<div class="hm-card" style="padding:8px"><a href="img-fiches/${/\./.test(f.img)?f.img:f.img+".webp"}?v=1" target="_blank" rel="noopener"><img src="img-fiches/${/\./.test(f.img)?f.img:f.img+".webp"}?v=1" alt="${H(f.tfr)}" style="width:100%;display:block;border-radius:12px"></a><div style="text-align:center;color:var(--mut);font-size:.8rem;margin-top:4px">${XL("Touche l'image pour l'agrandir · 点击图片放大")}</div></div>`:""}
   ${f.rfr?`<div class="hm-card exo-rule"><h3 style="margin:0 0 6px">📌 ${XL("Le cours · 课程")}</h3>${RT(f.rfr)}${zh&&f.rzh?`<div class="zh">${RT(f.rzh)}</div>`:""}</div>`:""}
   <div class="hm-card"><h3 style="margin:0 0 4px">✍️ ${XL("Complète les phrases · 完成句子")}</h3><div style="color:var(--mut);font-size:.85rem;margin-bottom:6px">${XL("Écris le mot qui manque, puis touche « Vérifier ». · 填写缺少的词，然后点击“检查”。")}</div>
    ${f.exo.map((e,i)=>{const [q0,tg]=TAG(e.q),[a,b]=q0.split("___");return`<div class="exo-i" data-i="${i}"><span class="n">${i+1}</span><div class="t">${H(a)}<input autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" style="width:${q0.trim()==="___"?"100%":Math.max(4,Math.min(16,e.a.length+2))+"ch"}">${H(b||"")}${tg?` <span class="tgs">${tg}</span>`:""}${zh&&e.zh?`<div class="h">${H(e.zh)}</div>`:""}<div class="c"></div></div></div>`}).join("")}
    <div class="exo-res" id="exores"></div>
    <div class="exo-btns"><button class="cm-btn" onclick="ficheCheck()">✅ ${XL("Vérifier · 检查")}</button><button class="cm-btn alt" onclick="ficheCheck(1)">👀 ${XL("Correction · 答案")}</button><button class="cm-btn alt" onclick="ficheOpen('${f.id}')">🔁 ${XL("Recommencer · 重做")}</button></div></div></div>`;
  const ins=[...$.querySelectorAll(".exo-i input")];ins.forEach((x,k)=>x.addEventListener("keydown",ev=>{if(ev.key==="Enter"){ev.preventDefault();ins[k+1]?ins[k+1].focus():ficheCheck()}}))};

window.ficheCheck=function(show){if(!F)return;const zh=typeof UI!=="function"||UI()!=="fr";let ok=0;
  $.querySelectorAll(".exo-i").forEach(r=>{const e=F.exo[+r.dataset.i],x=r.querySelector("input"),c=r.querySelector(".c");
    if(show&&!norm(x.value))x.value=e.a;
    const good=[e.a].concat(e.alt||[]).some(a=>norm(a)===norm(x.value));if(good)ok++;
    x.classList.toggle("ok",good);x.classList.toggle("ko",!good);
    c.innerHTML=(good?"✓ ":`✗ <b>${H(e.a)}</b> · `)+`<span>${H(TAG(e.q)[0].replace("___",e.a))}</span>`;c.className="c "+(good?"ok":"ko")});
  const n=F.exo.length,p=Math.round(ok/n*100);if(!show)setBest(F.id,p);
  const r=document.getElementById("exores");r.innerHTML=show?`👀 ${XL("Voici la correction. · 这是答案。")}`:`${p>=80?"🎉":"💪"} ${ok}/${n} · ${p>=80?XL("Bravo ! · 太棒了！"):XL("Corrige les erreurs et réessaie. · 改正错误再试一次。")}`;r.style.display="block"};

// « Écoute et clique sur la bonne image » : vocabulaire du chapitre (emoji = dessin), 4 choix.
const POOL=n=>{if(typeof CATS==="undefined"||typeof STEPS==="undefined"||!STEPS[n])return[];const ids=STEPS[n][1],seen={},o=[];
  CATS.filter(c=>ids.includes(c.id)).forEach(c=>c.items.forEach(it=>{const e=it[4];if(e&&!seen[e]&&!/[?!]/.test(it[0])&&it[0].split(/\s+/).length<=3&&!/👉|👆|➡️/.test(e)){seen[e]=1;o.push({fr:it[0],zh:it[2],e})}}));return o};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let P=null;
window.picOpen=function(n,from){const pool=POOL(n);if(pool.length<4)return;FROM=from||(n<A2N?"home":"a2page");cur=window.ficheOpen;cat=null;head();
  crumb([[XL("🏠 Parcours · 路径"),"home"],...(FROM==="a2page"?[[XL("🎓 A2"),"a2page"]]:[]),[XL("Clique sur l'image · 点图片")]]);
  P={n,pool,q:mix(pool).slice(0,Math.min(10,pool.length)),i:0,ok:0,lock:0};picQ()};
function picQ(){const z=P.q[P.i];if(!z)return picEnd();const ch=mix([z].concat(mix(P.pool.filter(x=>x!==z)).slice(0,3)));P.ch=ch;P.lock=0;
  $.innerHTML=`<div class="hm exo"><div class="hm-card" style="text-align:center"><span class="cm-pill lv">${P.n<A2N?"A1":"A2"}</span> <small style="color:var(--mut)">${H(STEP(P.n+1).split(" · ")[0])}</small>
   <h3 style="margin:8px 0 2px">🎧 ${XL("Écoute et clique sur la bonne image · 听一听，点正确的图片")}</h3><div style="color:var(--mut);font-size:.85rem">${P.i+1} / ${P.q.length} · ✓ ${P.ok}</div>
   <button class="pic-w" onclick="say(${H(JSON.stringify(z.fr))})">🔊 ${H(z.fr)}</button>
   <div class="pic-g">${ch.map((x,k)=>`<button class="pic-c" data-k="${k}" onclick="picPick(${k})">${x.e}</button>`).join("")}</div><div class="pic-f" id="picf"></div></div></div>`;
  try{say(z.fr)}catch(e){}}
window.picPick=function(k){if(P.lock)return;P.lock=1;const z=P.q[P.i],good=P.ch[k]===z;if(good)P.ok++;
  $.querySelectorAll(".pic-c").forEach((b,j)=>{if(P.ch[j]===z)b.classList.add("ok");else if(j===k)b.classList.add("ko")});
  const zh=typeof UI!=="function"||UI()!=="fr";document.getElementById("picf").innerHTML=(good?"✓ ":"✗ ")+`<b>${H(z.fr)}</b> ${z.e}${zh?` · ${H(z.zh)}`:""}`;
  setTimeout(()=>{P.i++;picQ()},good?900:1800)};
function picEnd(){const p=Math.round(P.ok/P.q.length*100);setBest("pic-"+P.n,p);
  $.innerHTML=`<div class="hm exo"><div class="hm-card" style="text-align:center"><div style="font-size:3rem">${p>=80?"🎉":"💪"}</div><h2>${P.ok} / ${P.q.length}</h2><div>${p>=80?XL("Bravo ! · 太棒了！"):XL("Encore une fois ? · 再来一次？")}</div>
   <div class="exo-btns" style="justify-content:center"><button class="cm-btn" onclick="picOpen(${P.n})">🔁 ${XL("Recommencer · 重做")}</button><button class="cm-btn alt" onclick="ficheBack()">↩️ ${XL("Retour · 返回")}</button></div></div></div>`}
const picTile=n=>{if(POOL(n).length<4)return"";const p=best()["pic-"+n]||0,ok=p>=80;
  return`<div class="hm-t${ok?" done":""}" style="--c:#2b8a3e" onclick="picOpen(${n})"><div class="ic">🎧</div><div><b>${H(XL("Clique sur l'image · 点图片"))}</b><div class="meta"><div class="hm-bar"><i style="width:${p}%"></i></div><span>${ok?"✓":p+"%"}</span></div></div></div>`};

window.ficheBack=function(){(FROM==="gram"?grammarPage:FROM==="a2page"?a2page:home)()};
})();
