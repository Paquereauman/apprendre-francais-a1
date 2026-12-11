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
  return`<div class="hm-t${ok?" done":""}" style="--c:${f.img?"#e07a2f":"#2f6db5"}" onclick="ficheOpen('${f.id}','${n<A2N?"home":"a2page"}')"><div class="ic">${f.img?"🖼️":"✍️"}</div><div><b>${H(XL((f.img?"Fiche · 卡片":"Exercices · 练习")))} : ${H(f.tfr)}${f.tzh?` · ${H(f.tzh)}`:""}</b><div class="meta"><div class="hm-bar"><i style="width:${p}%"></i></div><span>${ok?"✓":p+"%"}</span></div></div></div>`}).join("")};

let F=null,FROM="home";
window.ficheOpen=function(id,from){const f=EX().find(x=>x.id===id);if(!f)return;F=f;FROM=from||FROM;cur=window.ficheOpen;cat=null;head();
  const back=FROM==="gram"?[["Ressources · 资源","resourcesPage"],["Grammaire · 语法","grammarPage"]]:FROM==="a2page"?[["🎓 A2","a2page"]]:[];
  crumb([["🏠 Parcours · 路径","home"],...back.map(([t,g])=>[XL(t),g]),[H(f.tfr)]]);
  const zh=typeof UI!=="function"||UI()!=="fr";
  $.innerHTML=`<div class="hm exo">
   <div class="hm-card"><span class="cm-pill lv">${f.lvl}</span>${f.ch?` <small style="color:var(--mut)">${H(STEP(f.ch).split(" · ")[0])}</small>`:""}<h2 style="margin:6px 0 0">${H(f.tfr)}</h2>${zh&&f.tzh?`<div style="color:var(--mut)">${H(f.tzh)}</div>`:""}</div>
   ${f.img?`<div class="hm-card" style="padding:8px"><a href="img-fiches/${/\./.test(f.img)?f.img:f.img+".webp"}?v=1" target="_blank" rel="noopener"><img src="img-fiches/${/\./.test(f.img)?f.img:f.img+".webp"}?v=1" alt="${H(f.tfr)}" style="width:100%;display:block;border-radius:12px"></a><div style="text-align:center;color:var(--mut);font-size:.8rem;margin-top:4px">${XL("Touche l'image pour l'agrandir · 点击图片放大")}</div></div>`:""}
   ${f.rfr?`<div class="hm-card exo-rule">📌 ${H(f.rfr)}${zh&&f.rzh?`<div class="zh">${H(f.rzh)}</div>`:""}</div>`:""}
   <div class="hm-card"><h3 style="margin:0 0 4px">✍️ ${XL("Complète les phrases · 完成句子")}</h3><div style="color:var(--mut);font-size:.85rem;margin-bottom:6px">${XL("Écris le mot qui manque, puis touche « Vérifier ». · 填写缺少的词，然后点击“检查”。")}</div>
    ${f.exo.map((e,i)=>{const [a,b]=e.q.split("___");return`<div class="exo-i" data-i="${i}"><span class="n">${i+1}</span><div class="t">${H(a)}<input autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" style="width:${Math.max(4,Math.min(16,e.a.length+2))}ch">${H(b||"")}<div class="c"></div></div></div>`}).join("")}
    <div class="exo-res" id="exores"></div>
    <div class="exo-btns"><button class="cm-btn" onclick="ficheCheck()">✅ ${XL("Vérifier · 检查")}</button><button class="cm-btn alt" onclick="ficheCheck(1)">👀 ${XL("Correction · 答案")}</button><button class="cm-btn alt" onclick="ficheOpen('${f.id}')">🔁 ${XL("Recommencer · 重做")}</button></div></div></div>`;
  const ins=[...$.querySelectorAll(".exo-i input")];ins.forEach((x,k)=>x.addEventListener("keydown",ev=>{if(ev.key==="Enter"){ev.preventDefault();ins[k+1]?ins[k+1].focus():ficheCheck()}}))};

window.ficheCheck=function(show){if(!F)return;const zh=typeof UI!=="function"||UI()!=="fr";let ok=0;
  $.querySelectorAll(".exo-i").forEach(r=>{const e=F.exo[+r.dataset.i],x=r.querySelector("input"),c=r.querySelector(".c");
    if(show&&!norm(x.value))x.value=e.a;
    const good=[e.a].concat(e.alt||[]).some(a=>norm(a)===norm(x.value));if(good)ok++;
    x.classList.toggle("ok",good);x.classList.toggle("ko",!good);
    c.innerHTML=(good?"✓ ":`✗ <b>${H(e.a)}</b> · `)+`<span>${H(e.q.replace("___",e.a))}</span>${zh&&e.zh?`<i>${H(e.zh)}</i>`:""}`;c.className="c "+(good?"ok":"ko")});
  const n=F.exo.length,p=Math.round(ok/n*100);if(!show)setBest(F.id,p);
  const r=document.getElementById("exores");r.innerHTML=show?`👀 ${XL("Voici la correction. · 这是答案。")}`:`${p>=80?"🎉":"💪"} ${ok}/${n} · ${p>=80?XL("Bravo ! · 太棒了！"):XL("Corrige les erreurs et réessaie. · 改正错误再试一次。")}`;r.style.display="block"};

window.ficheBack=function(){(FROM==="gram"?grammarPage:FROM==="a2page"?a2page:home)()};
})();
