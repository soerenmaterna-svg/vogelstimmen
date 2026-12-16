/* ---------- Grundlagen ---------- */
const KEY='fs-theorie-v1';
const $=s=>document.querySelector(s);
const app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
FR.forEach((q,i)=>{q.i=i;q.id=hash(q.t+'|'+q.q+'|'+(q.a?q.a.join('|'):q.num))});
const BYID=Object.fromEntries(FR.map(q=>[q.id,q]));
const COLORS=['#0a7a3d','#0057a8','#c8102e','#d47500','#6b3fa0','#2f6f8f','#8a5a00','#b0306a'];

let DB;try{DB=JSON.parse(localStorage.getItem(KEY))||{profiles:[]}}catch(e){DB={profiles:[]}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}};
let cur=sessionStorage.getItem('fs-cur')||(DB.profiles.length===1?DB.profiles[0].id:null);
const me=()=>DB.profiles.find(p=>p.id===cur)||null;
function setCur(id){cur=id;if(id)sessionStorage.setItem('fs-cur',id);else sessionStorage.removeItem('fs-cur')}

/* ---------- Lernstand ---------- */
const st=(p,q)=>p.st[q.id]||{r:0,w:0,s:0,last:0};
const sure=(p,q)=>st(p,q).s>=2;
const seen=(p,q)=>!!p.st[q.id];
const nSure=(p,list=FR)=>list.filter(q=>sure(p,q)).length;
const ready=p=>Math.round(FR.reduce((a,q)=>a+Math.min(st(p,q).s,2)*q.p,0)/FR.reduce((a,q)=>a+2*q.p,0)*100);
const exams=p=>p.sessions.filter(s=>s.m==='pruefung');
const passed=p=>exams(p).filter(s=>s.pass).length;
const errList=p=>FR.filter(q=>{const x=p.st[q.id];return x&&x.w>0&&x.s<2});
function record(p,q,ok){const x=p.st[q.id]||(p.st[q.id]={r:0,w:0,s:0,last:0});if(ok){x.r++;x.s++}else{x.w++;x.s=0}x.last=Date.now();
  const d=new Date().toISOString().slice(0,10);if(!p.days)p.days={};p.days[d]=(p.days[d]||0)+1}
function streak(p){if(!p.days)return 0;let n=0;const d=new Date();for(;;){const k=d.toISOString().slice(0,10);if(p.days[k]){n++;d.setDate(d.getDate()-1)}else{if(n===0&&k===new Date().toISOString().slice(0,10)){d.setDate(d.getDate()-1);if(p.days[d.toISOString().slice(0,10)])continue}break}}return n}

/* ---------- Bilder: Verkehrszeichen und Kreuzungen ---------- */
const sign=n=>`<svg class="sg" viewBox="0 0 100 100" role="img" aria-label="Verkehrszeichen ${esc(n)}">${OFF[n]||''}</svg>`;
const CARCOL={rot:'#d4202c',blau:'#1f63c6',gelb:'#f2b705',grün:'#1d9a4a'};
const ROT={S:0,W:90,N:180,E:270};
const ARROW={S:'M115 138V40',R:'M115 138V128Q115 115 128 115H168',L:'M115 138V110Q115 85 90 85H32'};
function crossing(c){
  let s=`<svg class="sg kr" viewBox="0 0 200 200" role="img" aria-label="Kreuzung"><rect width="200" height="200" fill="#9ccf7a"/>
  <rect x="70" width="60" height="200" fill="#8a8f96"/><rect y="70" width="200" height="60" fill="#8a8f96"/>
  <path d="M100 0V66M100 134V200M0 100H66M134 100H200" stroke="#fff" stroke-width="1.6" stroke-dasharray="7 6"/>`;
  for(const [d,col,turn] of c.k){const r=ROT[d];
    s+=`<g transform="rotate(${r} 100 100)"><path d="${ARROW[turn]}" fill="none" stroke="${CARCOL[col]}" stroke-width="3.2" stroke-linecap="round" opacity=".9"/>
    <path d="${ARROW[turn]}" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="2 5" opacity=".7"/>
    <rect x="106" y="140" width="18" height="30" rx="4" fill="${CARCOL[col]}" stroke="#222" stroke-width="1.2"/><rect x="108.5" y="145" width="13" height="7" rx="1.5" fill="#cfe7ff"/>
    ${d===c.k[0][0]&&col===c.k[0][1]?'<circle cx="115" cy="160" r="4" fill="#fff"/>':''}</g>`}
  for(const [d,n] of Object.entries(c.s||{})){const r=ROT[d];
    s+=`<g transform="rotate(${r} 100 100)"><g transform="rotate(${-r} 148 150)"><svg x="134" y="136" width="28" height="28" viewBox="0 0 100 100">${OFF[n]||''}</svg></g></g>`}
  return s+'</svg>';
}
const img=q=>!q.img?'':typeof q.img==='string'?sign(q.img.slice(3)):crossing(q.img);

/* ---------- Fragen auswählen ---------- */
function weighted(p,pool,n){
  const now=Date.now();
  const w=q=>{const x=st(p,q);if(!seen(p,q))return 6;return (x.s>=2?0.4:x.s===1?2:5)*(1+x.w)+Math.min((now-x.last)/864e5,14)*.3};
  const items=pool.map(q=>({q,k:Math.pow(Math.random(),1/w(q))}));
  return items.sort((a,b)=>b.k-a.k).slice(0,n).map(x=>x.q);
}
const PLAN_G={gef:6,verh:5,vorf:4,vz:3,umw:1,eig:1},PLAN_B={verh:3,betr:3,tech:2,gef:1,vz:1};
function examPick(){
  const take=(stoff,plan,total)=>{let out=[];for(const [t,n] of Object.entries(plan))out=out.concat(shuffle(FR.filter(q=>q.s===stoff&&q.t===t)).slice(0,n));
    const rest=shuffle(FR.filter(q=>q.s===stoff&&!out.includes(q)));while(out.length<total&&rest.length)out.push(rest.pop());return out};
  return take('G',PLAN_G,20).concat(take('B',PLAN_B,10));
}

/* ---------- Quiz ---------- */
let view='start',Q=null,prefs={t:'alle',s:'alle',mode:'lernen',n:20},lbT='gef';
function poolFor(o){return FR.filter(q=>(o.t==='alle'||q.t===o.t)&&(o.s==='alle'||q.s===o.s))}
function startQuiz(o){
  const p=me();let list,mode=o.mode;
  if(mode==='pruefung')list=examPick();
  else{let pool=poolFor(o);if(mode==='fehler'){pool=pool.filter(q=>errList(p).includes(q));if(!pool.length){toast('Keine offenen Fehler – super!');return}}
    if(mode==='runde')list=shuffle(pool);else list=weighted(p,pool,o.n==='alle'?pool.length:Math.min(o.n,pool.length))}
  Q={list,i:0,res:[],sel:[],mode,total:list.length,start:Date.now(),exam:mode==='pruefung'};
  go('quiz');
}
function check(q,sel){if(q.a)return sel.length===q.c.length&&q.c.every(i=>sel.includes(i));
  const v=parseFloat(String(sel[0]??'').replace(',','.'));return Math.abs(v-q.num)<1e-9}
function answer(){
  const q=Q.list[Q.i];let sel=Q.sel;
  if(!q.a){const v=$('#numin')?.value.trim();if(!v)return;sel=[v]}else if(!sel.length)return;
  const ok=check(q,sel);Q.res[Q.i]={ok,sel};
  if(!Q.exam){record(me(),q,ok);save();
    if(Q.mode==='runde'&&!ok){const at=Math.min(Q.list.length,Q.i+3+Math.floor(Math.random()*3));Q.list.splice(at,0,q);Q.res.splice(at,0,undefined)}}
  if(Q.exam)next();else render();
}
function next(){Q.sel=[];if(Q.exam){if(Q.i+1<Q.list.length)Q.i++;else{const j=Q.list.findIndex((q,k)=>!Q.res[k]);if(j>=0)Q.i=j;else{render();return document.querySelector('[data-act=submit]').click()}}}else Q.i++;
  if(!Q.exam&&Q.i>=Q.list.length)return finish();render()}
function finish(){
  const p=me();
  if(Q.exam){Q.list.forEach((q,k)=>{const r=Q.res[k]||{ok:false,sel:[]};Q.res[k]=r;record(p,q,r.ok)});
    const wrong=Q.list.filter((q,k)=>!Q.res[k].ok);const fp=wrong.reduce((a,q)=>a+q.p,0),five=wrong.filter(q=>q.p===5).length;
    Q.fp=fp;Q.pass=fp<=10&&five<2;Q.five=five;p.sessions.push({t:Date.now(),m:'pruefung',n:30,ok:30-wrong.length,fp,pass:Q.pass,dur:Math.round((Date.now()-Q.start)/1000)})}
  else{const ok=Q.res.filter(r=>r&&r.ok).length;p.sessions.push({t:Date.now(),m:Q.mode,n:Q.res.filter(Boolean).length,ok})}
  save();Q.done=true;render();
}

/* ---------- Ansichten ---------- */
const NAV=[['start','Start'],['lernbuch','Lernbuch'],['ueben','Üben'],['pruefung','Prüfung'],['auswertung','Auswertung'],['vergleich','Vergleich'],['profil','Profil']];
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
function modal(h){$('#modal').innerHTML=`<div class="mask"><div class="dlg" role="dialog" aria-modal="true">${h}</div></div>`;const m=$('#modal .mask');m.addEventListener('click',e=>{if(e.target===m)closeModal()});const f=m.querySelector('input,button.pri');f&&f.focus()}
function closeModal(){$('#modal').innerHTML=''}
function go(v){if(Q&&!Q.done&&v!=='quiz'&&Q.exam&&Q.res.some(Boolean)){modal(`<h3>Prüfung abbrechen?</h3><p>Die Prüfung wird nicht gewertet.</p><div class="actions"><button class="red" data-act="abort" data-to="${v}">Abbrechen</button><button data-act="close">Weiter prüfen</button></div>`);return}
  if(v!=='quiz'&&Q&&!Q.done)Q=null;view=v;if(location.hash.slice(1)!==v)history.replaceState(null,'','#'+v);render();window.scrollTo(0,0)}
function header(){const p=me();
  $('#nav').innerHTML=p?NAV.map(([k,l])=>`<button data-go="${k}" class="${view===k||(view==='quiz'&&k===(Q&&Q.exam?'pruefung':'ueben'))?'on':''}">${l}</button>`).join(''):'';
  $('#who').innerHTML=p?`<span class="av" style="background:${p.color}">${esc(p.name[0]||'?').toUpperCase()}</span><span class="nm">${esc(p.name)}</span><button data-act="logout">Wechseln</button>`:''}
function fitQ(){const h=document.querySelector('header').offsetHeight;document.documentElement.style.setProperty('--qh',(window.innerHeight-h)+'px')}
window.addEventListener('resize',fitQ);
function render(){
  document.body.classList.toggle('inquiz',view==='quiz'&&!!Q&&!Q.done);
  if(!me()&&view!=='personen')view='personen';if(me()&&view==='personen')view='start';
  header();app.innerHTML=({personen:vPersonen,start:vStart,lernbuch:vLernbuch,ueben:vUeben,quiz:vQuiz,pruefung:vPruefung,auswertung:vAuswertung,vergleich:vVergleich,profil:vProfil}[view]||vStart)(me());fitQ();
}

function vPersonen(){
  return `<section class="intro"><div class="wrap"><div class="wall5">${['gef','vorf','vz','eig','tech'].map(t=>`<div class="tball" style="background:${TH[t].c}">${{gef:'⚠',vorf:'⇄',vz:'◆',eig:'✓',tech:'⚙'}[t]}</div>`).join('')}</div>
  <h1>Wer lernt heute?</h1><p class="muted">Theorie Klasse B – Übungsfragen, Lernbuch und Prüfungssimulation.</p>
  <div class="plist">${DB.profiles.map(p=>`<button class="pbtn" data-login="${p.id}"><span class="av" style="background:${p.color}">${esc(p.name[0]||'?').toUpperCase()}</span><span><b>${esc(p.name)}</b><small>${nSure(p)} von ${FR.length} Fragen sicher · ${passed(p)} Prüfung(en) bestanden</small></span></button>`).join('')}
  <button class="pbtn" data-act="newp"><span class="av" style="background:var(--blue)">+</span><span><b>Neue Person</b><small>Profil anlegen</small></span></button></div></div></section>`;
}
function newPerson(){modal(`<button class="x" data-act="close" aria-label="Schließen">✕</button><h3>Neue Person</h3><form id="pform"><label for="fn">Name</label><input id="fn" maxlength="30" required autocomplete="off">
  <label>Farbe</label><div class="colors">${COLORS.map((c,i)=>`<button type="button" class="${i===DB.profiles.length%COLORS.length?'on':''}" data-col="${c}" style="background:${c}" aria-label="Farbe ${i+1}"></button>`).join('')}</div>
  <div class="actions"><button class="pri" type="submit">Anlegen</button></div></form>`)}

function vStart(p){
  const e=errList(p),ex=exams(p),last=ex[ex.length-1];
  return `<div class="band home"><div class="wrap"><h1>Hallo ${esc(p.name)}!</h1>
  <div class="kpis"><div class="kpi"><b>${nSure(p)}</b><span>von ${FR.length} Fragen sicher</span></div><div class="kpi"><b>${ready(p)} %</b><span>Prüfungsreife</span></div><div class="kpi"><b>${passed(p)}/${ex.length}</b><span>Prüfungen bestanden</span></div></div>
  <div class="goal"><span>Reife</span><div class="bar"><i style="width:${ready(p)}%"></i></div></div>
  <div class="actions"><button class="pri big" data-act="quick">Weiterlernen (20 Fragen)</button>${e.length?`<button class="big" data-act="fehler">Fehler üben (${e.length})</button>`:''}<button class="big" data-act="exam">Prüfung simulieren</button></div></div></div>
  <section><div class="wrap"><div class="grid g2">
   <button class="card tdz" data-go="lernbuch"><span class="tball sm" style="background:var(--blue)">📖</span><span><b>Lernbuch</b><span class="muted">Der Prüfungsstoff kompakt nach Themen.</span></span></button>
   ${last?`<div class="card"><b>Letzte Prüfung</b><p>${last.pass?'✅ Bestanden':'❌ Nicht bestanden'} mit ${last.fp} Fehlerpunkten · ${new Date(last.t).toLocaleDateString('de-DE')}</p></div>`:`<div class="card"><b>Tipp</b><p class="muted">Lerne zuerst alle Themen einmal durch und simuliere dann die Prüfung: 30 Fragen, höchstens 10 Fehlerpunkte.</p></div>`}
   ${VZ_LINK?`<a class="card tdz" href="${VZ_LINK}"><span class="tball sm" style="background:#0057a8">▽</span><span><b>Verkehrszeichen-Trainer</b><span class="muted">Alle Zeichen mit Bild üben.</span></span></a>`:''}
  </div></div></section>`;
}

function vLernbuch(p){
  const t=lbT,list=FR.filter(q=>q.t===t);
  return `<section><div class="wrap"><h2>Lernbuch</h2><div class="chips">${Object.entries(TH).map(([k,v])=>`<button class="chip ${k===t?'on':''}" data-lb="${k}">${v.n}</button>`).join('')}</div>
  <article class="lb"><h2 style="margin-top:18px">${TH[t].n}</h2><p class="muted">${TH[t].k} · ${list.length} Übungsfragen · ${nSure(p,list)} sicher</p>
  ${LB[t].map(([h,b])=>`<div class="card lbc"><h3>${h}</h3>${b}</div>`).join('')}
  <div class="actions"><button class="pri" data-act="lbquiz" data-t="${t}">Fragen zu diesem Thema üben</button></div></article></div></section>`;
}

const MODES=[['lernen','Lernen'],['fehler','Fehler üben'],['runde','Komplett-Runde']];
function vUeben(p){
  const pool=poolFor(prefs);
  return `<section><div class="wrap"><h2>Üben</h2>
  <h4>Modus</h4><div class="chips">${MODES.map(([k,l])=>`<button class="chip ${prefs.mode===k?'on':''}" data-pref="mode" data-v="${k}">${l}</button>`).join('')}</div>
  <h4>Stoff</h4><div class="chips">${[['alle','Alles'],['G','Grundstoff'],['B','Zusatzstoff B']].map(([k,l])=>`<button class="chip ${prefs.s===k?'on':''}" data-pref="s" data-v="${k}">${l}</button>`).join('')}</div>
  <h4>Thema</h4><div class="chips"><button class="chip ${prefs.t==='alle'?'on':''}" data-pref="t" data-v="alle">Alle Themen</button>${Object.entries(TH).map(([k,v])=>`<button class="chip ${prefs.t===k?'on':''}" data-pref="t" data-v="${k}">${v.n}</button>`).join('')}</div>
  ${prefs.mode==='runde'?`<p class="small muted">Komplett-Runde: Alle ${pool.length} passenden Fragen kommen dran. Falsch beantwortete kommen nach ein paar anderen Fragen noch einmal – bis alles einmal richtig war.</p>`:`<h4>Anzahl</h4><div class="chips">${[10,20,30,'alle'].map(n=>`<button class="chip ${prefs.n==n?'on':''}" data-pref="n" data-v="${n}">${n==='alle'?'Alle':n}</button>`).join('')}</div>`}
  <p class="small muted">${pool.length} Fragen passen · ${nSure(p,pool)} davon sicher (zweimal hintereinander richtig).</p>
  <div class="actions"><button class="pri big" data-act="startq" ${pool.length?'':'disabled'}>Los geht’s</button></div></div></section>`;
}

function vPruefung(p){
  const ex=exams(p).slice(-8).reverse();
  return `<section><div class="wrap"><h2>Prüfungssimulation</h2>
  <div class="card"><ul class="plain"><li><b>30 Fragen</b>: 20 aus dem Grundstoff, 10 aus dem Zusatzstoff Klasse B</li><li>Jede Frage hat <b>2 bis 5 Fehlerpunkte</b>. Eine Frage ist nur richtig, wenn alle richtigen und keine falschen Antworten gewählt sind.</li>
  <li><b>Bestanden</b> mit höchstens 10 Fehlerpunkten – aber nicht, wenn zwei Fragen mit 5 Fehlerpunkten falsch sind.</li><li>Du kannst zwischen den Fragen springen und Antworten bis zur Abgabe ändern.</li></ul>
  <div class="actions"><button class="pri big" data-act="exam">Prüfung starten</button></div></div>
  ${ex.length?`<h3 style="margin-top:24px">Deine letzten Prüfungen</h3><div class="scroll"><table><tr><th>Datum</th><th>Ergebnis</th><th>Fehlerpunkte</th><th>Dauer</th></tr>${ex.map(s=>`<tr><td>${new Date(s.t).toLocaleDateString('de-DE')}</td><td>${s.pass?'✅ bestanden':'❌ nicht bestanden'}</td><td>${s.fp}</td><td>${Math.round(s.dur/60)} min</td></tr>`).join('')}</table></div>`:''}
  </div></section>`;
}

function optHtml(q,r,sel){
  if(!q.a){const v=r?r.sel[0]:'';return `<div class="numq"><input id="numin" inputmode="decimal" autocomplete="off" placeholder="Zahl eingeben" value="${esc(v||'')}" ${r&&!Q.exam?'disabled':''} aria-label="Antwort"><span>${esc(q.u)}</span></div>
    ${r&&!Q.exam?`<p class="${r.ok?'okt':'badt'}">Richtig: <b>${String(q.num).replace('.',',')} ${esc(q.u)}</b></p>`:''}`}
  return `<div class="opts">${q.a.map((a,k)=>{const on=sel.includes(k);let cls='';
    if(r&&!Q.exam){const c=q.c.includes(k);cls=c?(on?'ok':'ok miss'):(on?'bad':'')}else if(on)cls='sel';
    return `<button class="opt mc ${cls}" data-opt="${k}" ${r&&!Q.exam?'disabled':''} aria-pressed="${on}"><span class="box">${(r&&!Q.exam)?(q.c.includes(k)?'✓':on?'✗':''):on?'✓':''}</span><span>${esc(a)}</span></button>`}).join('')}</div>`;
}
function vQuiz(p){
  if(!Q)return vStart(p);
  if(Q.done)return Q.exam?examResult():quizResult();
  const q=Q.list[Q.i],r=Q.exam?null:Q.res[Q.i],sel=Q.exam?(Q.res[Q.i]?Q.res[Q.i].sel:Q.sel):(r?r.sel:Q.sel);
  if(Q.exam&&Q.res[Q.i]&&!Q.sel.length)Q.sel=Q.res[Q.i].sel.slice();
  const n=Q.list.length,done=Q.res.filter(x=>x&&x.ok).length;
  const top=Q.exam?`Prüfung · ${Q.res.filter(Boolean).length}/30 beantwortet`:Q.mode==='runde'?`Komplett-Runde · ✓ ${new Set(Q.list.filter((x,k)=>Q.res[k]&&Q.res[k].ok).map(x=>x.id)).size}/${Q.total}`:`${Q.mode==='fehler'?'Fehler üben':'Lernen'}`;
  return `<div class="quiz ${r?'answered':''}"><div class="qtop"><span>${top}</span><span>${Q.exam?'':`Frage ${Q.i+1}/${n}`}</span><button class="qx" data-act="${Q.exam?'submit':'endquiz'}">${Q.exam?'Abgeben':'Beenden'}</button></div>
  <div class="prog"><i style="width:${(Q.exam?Q.res.filter(Boolean).length/30:Q.i/n)*100}%"></i></div>
  ${Q.exam?`<div class="qnav">${Q.list.map((x,k)=>`<button class="${k===Q.i?'cur':''} ${Q.res[k]?'done':''}" data-jump="${k}" aria-label="Frage ${k+1}">${k+1}</button>`).join('')}</div>`:''}
  <div class="qmeta"><span style="color:${TH[q.t].c}">● ${TH[q.t].n}</span><span>${q.s==='B'?'Zusatzstoff B':'Grundstoff'} · <b>${q.p} Fehlerpunkte</b></span></div>
  ${q.img?`<div class="qsign ${typeof q.img==='string'?'':'wide'}">${img(q)}</div>`:''}
  <div class="qprompt">${esc(q.q)}</div>${q.a?`<p class="hint">${q.c.length>1||q.a.length>2?'Eine oder mehrere Antworten sind richtig.':'Eine Antwort ist richtig.'}</p>`:''}
  ${optHtml(q,r,sel)}
  ${r?`<div class="fb ${r.ok?'ok':'bad'}" id="fb"><div class="res">${r.ok?'Richtig!':`Leider falsch – ${q.p} Fehlerpunkte`}</div><p>${esc(q.e)}</p>
    <div class="actions"><button class="pri" data-act="next" id="nextb">${Q.i+1<Q.list.length?'Weiter':'Ergebnis anzeigen'} ↵</button></div></div>`
   :`<div class="actions qact">${Q.exam&&Q.i>0?'<button class="ghost" data-act="prev">← Zurück</button>':''}<button class="pri" data-act="answer" id="ansb">${Q.exam?(Q.i+1<30?'Speichern & weiter':'Speichern'):'Antwort abgeben'}</button></div>`}
  </div>`;
}
function quizResult(){
  const p=me(),res=Q.res.filter(Boolean),ok=res.filter(r=>r.ok).length,n=res.length,pc=n?Math.round(ok/n*100):0;
  const wrong=Q.list.filter((q,k)=>Q.res[k]&&!Q.res[k].ok).filter((q,i,a)=>a.indexOf(q)===i);
  return `<div class="band"><div class="wrap"><h1>${Q.mode==='runde'&&ok>=Q.total?`Runde geschafft! Alle ${Q.total} Fragen richtig – mit ${n} Versuchen.`:pc===100?'Perfekt!':pc>=80?'Sehr gut!':'Dranbleiben!'}</h1>
  <div class="kpis"><div class="kpi"><b>${ok}/${n}</b><span>richtig</span></div><div class="kpi"><b>${ready(p)} %</b><span>Prüfungsreife</span></div><div class="kpi"><b>${nSure(p)}</b><span>Fragen sicher</span></div></div>
  <div class="actions"><button class="pri big" data-act="again">Noch eine Runde</button><button class="big" data-go="start">Zur Startseite</button></div></div></div>
  ${wrong.length?`<section><div class="wrap"><h2>Das solltest du wiederholen</h2>${wrong.map(reviewCard).join('')}</div></section>`:''}`;
}
function reviewCard(q){return `<div class="card rv"><div class="qmeta"><span style="color:${TH[q.t].c}">● ${TH[q.t].n}</span><span>${q.p} Fehlerpunkte</span></div>
  ${q.img?`<div class="rvimg">${img(q)}</div>`:''}<p><b>${esc(q.q)}</b></p>
  ${q.a?`<ul class="plain">${q.a.map((a,k)=>`<li>${q.c.includes(k)?'✅':'▫️'} ${esc(a)}</li>`).join('')}</ul>`:`<p>Richtig: <b>${String(q.num).replace('.',',')} ${esc(q.u)}</b></p>`}<p class="small">${esc(q.e)}</p></div>`}
function examResult(){
  const wrong=Q.list.filter((q,k)=>!Q.res[k].ok);
  return `<div class="band ${Q.pass?'':'fail'}"><div class="wrap"><h1>${Q.pass?'Bestanden! 🎉':'Leider nicht bestanden'}</h1>
  <div class="kpis"><div class="kpi"><b>${Q.fp}</b><span>Fehlerpunkte (max. 10)</span></div><div class="kpi"><b>${30-wrong.length}/30</b><span>Fragen richtig</span></div><div class="kpi"><b>${Q.five}</b><span>falsche 5-Punkte-Fragen</span></div></div>
  ${!Q.pass&&Q.fp<=10&&Q.five>=2?'<p>Zwei falsch beantwortete 5-Punkte-Fragen führen zum Nichtbestehen.</p>':''}
  <div class="actions"><button class="pri big" data-act="exam">Neue Prüfung</button>${wrong.length?'<button class="big" data-act="fehler">Fehler üben</button>':''}<button class="big" data-go="start">Startseite</button></div></div></div>
  ${wrong.length?`<section><div class="wrap"><h2>Deine Fehler</h2>${wrong.map(reviewCard).join('')}</div></section>`:''}`;
}

function vAuswertung(p){
  const ses=p.sessions.slice(-20),ex=exams(p);
  const weak=FR.filter(q=>st(p,q).w>0).sort((a,b)=>(st(p,b).w-st(p,b).r*.5)-(st(p,a).w-st(p,a).r*.5)).slice(0,6);
  return `<section><div class="wrap"><h2>Auswertung</h2>
  <div class="kpis"><div class="kpi"><b>${ready(p)} %</b><span>Prüfungsreife</span></div><div class="kpi"><b>${FR.filter(q=>seen(p,q)).length}</b><span>Fragen bearbeitet</span></div><div class="kpi"><b>${nSure(p)}</b><span>sicher</span></div><div class="kpi"><b>${ex.length?Math.min(...ex.map(s=>s.fp)):'–'}</b><span>beste Prüfung (Fehlerpunkte)</span></div><div class="kpi"><b>${streak(p)}</b><span>Tage in Folge</span></div></div>
  <div class="grid g2" style="margin-top:16px"><div class="card"><h3>Themen</h3>${Object.entries(TH).map(([k,v])=>{const l=FR.filter(q=>q.t===k),s=nSure(p,l);return `<div class="row"><span>${v.n}</span><div class="bar"><i style="width:${s/l.length*100}%;background:${v.c}"></i></div><em>${s}/${l.length}</em></div>`}).join('')}</div>
  <div class="card"><h3>Verlauf</h3>${ses.length?`<div class="hist">${ses.map(s=>`<i class="${s.m==='pruefung'?(s.pass?'pass':'ex'):''}" style="height:${Math.max(4,s.ok/s.n*100)}%" title="${s.ok}/${s.n}"></i>`).join('')}</div><p class="small muted">Grün: Übungsrunde · Dunkelgrün: Prüfung bestanden · Rot: Prüfung nicht bestanden</p>`:'<p class="muted">Noch keine Runden.</p>'}</div></div>
  ${weak.length?`<h3 style="margin-top:22px">Schwierigste Fragen</h3>${weak.map(reviewCard).join('')}`:''}</div></section>`;
}
function vVergleich(){
  const rows=DB.profiles.map(p=>({p,r:ready(p),s:nSure(p),e:exams(p),b:exams(p).length?Math.min(...exams(p).map(s=>s.fp)):null})).sort((a,b)=>b.r-a.r);
  return `<section><div class="wrap"><h2>Vergleich</h2><p class="muted">Alle Personen auf diesem Gerät.</p><div class="scroll"><table class="stack"><thead><tr><th>#</th><th>Name</th><th>Prüfungsreife</th><th>Fragen sicher</th><th>Prüfungen bestanden</th><th>Beste Prüfung</th></tr></thead><tbody>
  ${rows.map((x,i)=>`<tr><td>${i+1}</td><td><span class="av" style="background:${x.p.color};width:26px;height:26px;font-size:13px">${esc(x.p.name[0]||'?').toUpperCase()}</span> ${esc(x.p.name)}</td><td><div class="bar" style="max-width:160px"><i style="width:${x.r}%"></i></div> ${x.r} %</td><td>${x.s}/${FR.length}</td><td>${x.e.filter(s=>s.pass).length}/${x.e.length}</td><td>${x.b==null?'–':x.b+' FP'}</td></tr>`).join('')}</tbody></table></div></div></section>`;
}
function vProfil(p){
  return `<section><div class="wrap"><h2>Profil</h2><div class="grid g2"><div class="card"><form id="eform"><label for="en">Name</label><input id="en" value="${esc(p.name)}" maxlength="30" required>
  <label>Farbe</label><div class="colors">${COLORS.map(c=>`<button type="button" class="${c===p.color?'on':''}" data-col="${c}" style="background:${c}" aria-label="Farbe"></button>`).join('')}</div>
  <div class="actions"><button class="pri" type="submit">Speichern</button><button type="button" data-act="logout">Person wechseln</button></div></form></div>
  <div class="card"><h3>Daten</h3><p class="small muted">Dein Lernstand wird nur in diesem Browser gespeichert. Mit Export und Import kannst du ihn auf ein anderes Gerät übertragen.</p>
  <div class="actions"><button data-act="export">Exportieren</button><button data-act="import">Importieren</button></div>
  <div class="actions"><button class="ghost" data-act="reset">Lernstand zurücksetzen</button><button class="red" data-act="delp">Person löschen</button></div></div></div></div></section>`;
}

/* ---------- Ereignisse ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');if(!b)return;const p=me(),d=b.dataset;
  if(d.go){e.preventDefault();go(d.go);return}
  if(d.login){setCur(d.login);go('start');return}
  if(d.col){b.parentNode.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');return}
  if(d.lb){lbT=d.lb;render();return}
  if(d.pref){prefs[d.pref]=d.pref==='n'&&d.v!=='alle'?+d.v:d.v;render();return}
  if(d.opt!=null&&Q){const k=+d.opt;Q.sel=Q.sel.includes(k)?Q.sel.filter(x=>x!==k):Q.sel.concat(k);
    if(Q.exam){if(Q.sel.length)Q.res[Q.i]={sel:Q.sel.slice(),ok:check(Q.list[Q.i],Q.sel)};else Q.res[Q.i]=undefined}render();return}
  if(d.jump!=null&&Q){Q.sel=[];Q.i=+d.jump;render();return}
  const a=d.act;if(!a)return;
  ({newp:newPerson,close:closeModal,
   logout:()=>{setCur(null);Q=null;go('personen')},
   abort:()=>{closeModal();Q=null;go(d.to)},
   quick:()=>startQuiz({t:'alle',s:'alle',mode:'lernen',n:20}),
   fehler:()=>startQuiz({t:'alle',s:'alle',mode:'fehler',n:30}),
   exam:()=>startQuiz({mode:'pruefung'}),
   lbquiz:()=>startQuiz({t:d.t,s:'alle',mode:'lernen',n:20}),
   startq:()=>startQuiz(prefs),
   again:()=>startQuiz({...prefs,mode:Q&&Q.mode||'lernen'}),
   answer:()=>{if(Q.exam){const q=Q.list[Q.i];if(!q.a){const v=$('#numin').value.trim();Q.res[Q.i]=v?{sel:[v],ok:check(q,[v])}:undefined}next()}else answer()},
   prev:()=>{Q.sel=[];Q.i=Math.max(0,Q.i-1);render()},
   next,
   endquiz:()=>{if(Q.res.some(Boolean))finish();else{Q=null;go('start')}},
   submit:()=>{const q=Q.list[Q.i];if(!q.a){const v=$('#numin')?.value.trim();if(v)Q.res[Q.i]={sel:[v],ok:check(q,[v])}}
     const open=Q.list.filter((x,k)=>!Q.res[k]).length;modal(`<h3>Prüfung abgeben?</h3><p>${open?`Noch <b>${open}</b> Frage(n) unbeantwortet – sie zählen als falsch.`:'Alle Fragen sind beantwortet.'}</p><div class="actions"><button class="pri" data-act="dosubmit">Abgeben</button><button data-act="close">Weiter bearbeiten</button></div>`)},
   dosubmit:()=>{closeModal();finish()},
   export:()=>{const t=JSON.stringify(p);modal(`<button class="x" data-act="close">✕</button><h3>Export</h3><p class="small">Text kopieren und auf dem anderen Gerät unter „Importieren“ einfügen.</p><textarea readonly>${esc(t)}</textarea>`)},
   import:()=>modal(`<button class="x" data-act="close">✕</button><h3>Import</h3><textarea id="imp" placeholder="Exportierten Text einfügen"></textarea><div class="actions"><button class="pri" data-act="doimport">Übernehmen</button></div>`),
   doimport:()=>{try{const x=JSON.parse($('#imp').value);if(!x||!x.st||!x.name)throw 0;Object.assign(p,{st:x.st,sessions:x.sessions||[],days:x.days||{}});save();closeModal();toast('Lernstand übernommen');render()}catch(_){toast('Das sieht nicht nach einem gültigen Export aus')}},
   reset:()=>modal(`<h3>Lernstand zurücksetzen?</h3><p>Alle Antworten und Prüfungen von ${esc(p.name)} werden gelöscht.</p><div class="actions"><button class="red" data-act="doreset">Zurücksetzen</button><button data-act="close">Abbrechen</button></div>`),
   doreset:()=>{p.st={};p.sessions=[];p.days={};save();closeModal();render()},
   delp:()=>modal(`<h3>${esc(p.name)} löschen?</h3><p>Das kann nicht rückgängig gemacht werden.</p><div class="actions"><button class="red" data-act="dodel">Löschen</button><button data-act="close">Abbrechen</button></div>`),
   dodel:()=>{DB.profiles=DB.profiles.filter(x=>x!==p);save();closeModal();setCur(null);go('personen')}
  }[a]||(()=>{}))();
});
document.addEventListener('submit',e=>{e.preventDefault();
  if(e.target.id==='pform'){const n=$('#fn').value.trim();if(!n)return;const c=e.target.querySelector('.colors .on')?.dataset.col||COLORS[0];
    const p={id:'p'+Date.now().toString(36),name:n,color:c,created:Date.now(),st:{},sessions:[],days:{}};DB.profiles.push(p);save();closeModal();setCur(p.id);go('start')}
  if(e.target.id==='eform'){const p=me();p.name=$('#en').value.trim()||p.name;p.color=e.target.querySelector('.colors .on')?.dataset.col||p.color;save();toast('Gespeichert');render()}
});
document.addEventListener('keydown',e=>{if(view!=='quiz'||!Q||Q.done||$('#modal').innerHTML)return;
  if(e.key==='Enter'){const b=$('#nextb')||$('#ansb');if(b){e.preventDefault();b.click()}return}
  if(/^[1-4]$/.test(e.key)&&document.activeElement.id!=='numin'){const b=document.querySelector(`[data-opt="${+e.key-1}"]`);b&&!b.disabled&&b.click()}});
window.addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(v&&v!==view&&v!=='quiz')go(v)});
{const v=location.hash.slice(1);if(v&&v!=='quiz'&&NAV.some(n=>n[0]===v))view=v}
render();
