// नया UI: नीचे का मेन्यू, होम डैशबोर्ड, खोज, प्रश्न-पैलेट, डार्क मोड
document.head.insertAdjacentHTML('beforeend',`<style>
:root{color-scheme:light dark;--bg:#f2f4f8;--sur:#fff;--ink:#1b2a41;--tx:var(--ink);--dn:var(--ink);--nv:var(--ink);--mu:#5d6778;--line:#dde2ea;--sf:#b45f06;--gd:#e0a000}
@media(prefers-color-scheme:dark){:root{--bg:#0f1622;--sur:#19222f;--ink:#e8ecf3;--mu:#9aa6b8;--line:#2d3949;--sf:#d98218}}
body{background:var(--bg);font-size:16px;padding-bottom:84px}header{background:#1b2a41;border-color:var(--gd)}.hb div:nth-child(-n+3){display:none}
.card,details{background:var(--sur);box-shadow:none;border:1px solid var(--line)}button,select,input,textarea{background:var(--sur);border-color:var(--line);min-height:44px}button.pri{background:var(--sf)}
.bar{color:var(--ink)}.mu,small{color:var(--mu)}.md,.qpn,.chips span,.ex{background:var(--bg)}.th,.mh,.ql{border-color:var(--line)}.mh{padding:12px 0}h3{scroll-margin-top:70px}
.op{border-color:var(--line)}.op.sel{background:color-mix(in srgb,var(--gd) 20%,var(--sur))}.op.ok{background:color-mix(in srgb,var(--gr) 20%,var(--sur))}.op.bad{background:color-mix(in srgb,var(--rd) 18%,var(--sur))}
.tabs{position:fixed;bottom:0;left:0;right:0;margin:0 auto;z-index:10;background:var(--sur);border-top:1px solid var(--line);border-radius:0;padding:4px 2px;gap:0}.tabs a{color:var(--mu);font-size:11px;padding:4px 0;min-width:0}.tabs a i{display:block;font-style:normal;font-size:20px}.tabs a.on{background:none;box-shadow:inset 0 3px var(--gd);color:var(--ink)}
.hero{background:#1b2a41;color:#fff;border-radius:18px;padding:18px;margin:10px 0 12px}.hero b{font-size:28px;display:block}.hero button{width:100%;margin:8px 0 0}
.tg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}.tg button{margin:0;padding:10px 2px;font-size:12px;border-radius:14px;min-width:0}.tg i{display:block;font-style:normal;font-size:24px}
.ur{display:flex;justify-content:space-between;gap:8px;padding:12px 0;border-bottom:1px solid var(--line);cursor:pointer}
.pal{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:6px}.pal button{margin:0;padding:0}.pal .done{background:var(--sf);color:#fff}.pal .cur{outline:3px solid var(--gd)}
#pt{font-size:56px;font-weight:700;text-align:center;font-variant-numeric:tabular-nums}.wk{display:flex;align-items:flex-end;gap:6px}.wk i{flex:1;background:var(--gd);border-radius:4px}
</style>`);
TB.imp='⚙️ सेटिंग';
let UQ='';
const uGo=t=>{tab=t;draw();scrollTo(0,0)};
function uPyq(){uGo('prac');[...document.querySelectorAll('h3')].find(h=>h.textContent.includes('साल-वार'))?.scrollIntoView()}
function uMarks(){bmq().length?go('quiz',bmq(),50):msg('अभी कोई बुकमार्क नहीं। प्रश्न के पास ☆ दबाएँ।')}
vHome=()=>{const td=S.att.filter(a=>new Date(a.at).toDateString()==new Date().toDateString()).length,g=+LS.goal||30,d=pDays(),rd=S.mic.filter(m=>NT[m.id]&&nDue(NT[m.id])),pl=pList();
 const row=(f,l,n)=>`<div class=ur onclick="${f}"><span>${l}</span><b>${n||'✓'}</b></div>`;
 return`<div class=hero><b onclick="setEx()">${d==null?'परीक्षा तारीख डालें':d>0?d+' दिन बाकी':'परीक्षा का समय'}</b>आज ${td} / ${g} प्रश्न हल<div class=pf><i style="width:${Math.min(100,td/g*100)}%"></i></div><button class=pri onclick="go('quiz',pool('A','all'),20)">▶ 20 प्रश्न हल करें</button></div>
 <div class=tg>${[["uGo('prac')",'✍️','अभ्यास'],["uGo('mock')",'📝','मॉक'],['uPyq()','📜','PYQ'],['cOpen()','🃏','कार्ड'],["uGo('syl')",'📚','नोट्स'],["uGo('rep')",'❌','ग़लतियाँ'],['uMarks()','★','बुकमार्क'],['PV=true;draw();scrollTo(0,0)','⏱','प्लान']].map(([f,i,l])=>`<button onclick="${f}"><i>${i}</i>${l}</button>`).join('')}</div>
 <div class=card><h3>आज की रिवीज़न</h3>${row("go('quiz',due(),30)",'प्रश्न दोहराएँ',due().length)}${row('cOpen()','रिवीज़न कार्ड',cDue().length)}${rd.length?pRows(rd.slice(0,5)):''}</div>
 ${pl.length?`<div class=card><h3>आज के नए टॉपिक</h3>${pRows(pl)}</div>`:''}${bkw()}`};
const _ur=vRun,_us=vSyl,_un=nav,_ud=draw;
vRun=()=>_ur()+(R.done?'':`<div class=card><div class=pal>${R.qs.map((q,i)=>`<button class="${i==R.i?'cur ':''}${R.a[i]!=null?'done':''}" onclick="tick();R.i=${i};saveRun();draw()">${i+1}</button>`).join('')}</div></div>`);
function uFind(v){UQ=v;v=v.trim().toLowerCase();document.querySelectorAll('#v details').forEach(e=>{let n=0;e.querySelectorAll('.mh').forEach(h=>{const ok=h.textContent.toLowerCase().includes(v);h.parentElement.hidden=!ok;n+=ok});e.hidden=!!v&&!n;if(v&&n)e.open=true})}
vSyl=()=>`<input type=search placeholder="🔍 टॉपिक खोजें" style="width:100%" value="${x(UQ)}" oninput="uFind(this.value)">`+_us();
nav=k=>{CV=PV=false;CQ=[];NR=null;_un(k);scrollTo(0,0)};
draw=()=>{_ud();document.querySelectorAll('.tabs a').forEach(a=>{const[i,...t]=a.textContent.split(' ');a.innerHTML=`<i>${i}</i>${t.join(' ')}`});if(tab=='syl'&&!R&&!NR&&UQ)uFind(UQ)};
