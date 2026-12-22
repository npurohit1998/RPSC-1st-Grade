// नोट्स + प्रगति ट्रैकर
let NT={},NR=null,NE=false,NF='all';
const NIV=[1,3,7,21],nb=(f,l)=>`<button onclick="${f}">${l}</button>`;
const NQ=()=>{try{return JSON.parse(LS.nq||'{}')}catch(e){return{}}};
async function nFlush(){for(const[id,r]of Object.entries(NQ())){const{error}=await sb.from('study').upsert(r,{onConflict:'user_id,micro_id'});if(error)return error;const q=NQ();if(JSON.stringify(q[id])==JSON.stringify(r)){delete q[id];LS.nq=JSON.stringify(q)}}}
async function nLoad(){try{await nFlush();const{data,error}=await sb.from('study').select('*');if(error)throw error;NT=Object.fromEntries(data.map(r=>[r.micro_id,r]))}catch(e){try{NT=await idbGet('study')||NT}catch(_){}}for(const[id,v]of Object.entries(NQ()))NT[id]={...NT[id],...v};idbSet('study',NT).catch(()=>{})}
function nStat(id,st){const s=(st||stats()).find(r=>r.m.id==id)||{s:{n:0},acc:0};const n=s.s.n;return{n,acc:s.acc,i:n>=10&&s.acc>=.8?'✅':n?'✏️':NT[id]?.read_at?'📖':'⬜'}}
const nDue=r=>r.read_at&&r.revs<NIV.length&&Date.now()-new Date(r.rev_at||r.read_at)>=NIV[r.revs]*864e5;
const nDate=d=>d?new Date(d).toLocaleDateString('hi-IN'):'—';
async function nSave(rows){const{error}=await sb.from('study').upsert(rows,{onConflict:'user_id,micro_id'});if(error){msg('सेव नहीं हुआ: '+error.message);return false}await nLoad();return true}
function nOpen(id){NR=id;NE=false;tab='syl';R=null;draw();scrollTo(0,0)}
async function nMark(rev){const id=NR,r=NT[id]||{},now=new Date().toISOString(),v=rev?{micro_id:id,rev_at:now,revs:(r.revs||0)+1}:{micro_id:id,read_at:r.read_at||now},q=NQ();
 q[id]={...q[id],...v};LS.nq=JSON.stringify(q);NT[id]={...r,...v};idbSet('study',NT).catch(()=>{});draw();
 const e=await nFlush();if(e)msg(navigator.onLine?'सेव बाकी: '+e.message:'ऑफ़लाइन: इंटरनेट आने पर अपने-आप सेव होगा')}
async function nPut(){const t=$('#nt').value,p=t.split(/^#TOPIC\s+(\d+)\s*$/m);let rows=[];
 if(p.length>1){for(let i=1;i<p.length;i+=2){const id=+p[i];if(!S.mic.some(m=>m.id==id))return msg('TOPIC नंबर ग़लत: '+id);rows.push({micro_id:id,note:p[i+1].trim()})}}else rows=[{micro_id:NR,note:t.trim()}];
 if(await nSave(rows)){NE=false;msg(rows.length+' टॉपिक के नोट्स सेव हुए');draw()}}
function nFmt(t){const f=s=>x(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');let h='',tb=[];
 const end=()=>{if(tb.length){h+='<div style="overflow-x:auto"><table border=1 style="border-collapse:collapse">'+tb.map(r=>'<tr>'+r.map(c=>`<td style="padding:4px 8px">${f(c)}</td>`).join('')+'</tr>').join('')+'</table></div>';tb=[]}};
 for(const l of t.split('\n').map(s=>s.trim())){if(l.startsWith('|')){if(!/^[|\s:-]+$/.test(l))tb.push(l.replace(/^\||\|$/g,'').split('|'));continue}end();if(!l)continue;
  h+=l[0]=='#'?`<h4>${f(l.replace(/^#+\s*/,''))}</h4>`:/^([-•]|\*\s)/.test(l)?`<div style="padding-left:14px;text-indent:-10px">• ${f(l.slice(1).trim())}</div>`:`<p>${f(l)}</p>`}
 end();return h}
function nView(){const m=S.mic.find(m=>m.id==NR),r=NT[NR]||{},s=nStat(NR);
 return`<div class=card>${nb('NR=null;draw()','← वापस')}<h3>${s.i} ${x(m.name)}</h3><small>TOPIC ${m.id} · पढ़ा: ${nDate(r.read_at)} · रिवीज़न: ${r.revs||0} (${nDate(r.rev_at)})</small>`+
 (NE||!r.note?`<p class=mu>यहाँ विश्लेषण पेस्ट करें। कई टॉपिक एक साथ डालने के लिए हर टॉपिक से पहले अलग लाइन में #TOPIC नंबर लिखें।</p><textarea id=nt rows=14 style="width:100%">${x(r.note||'')}</textarea>${nb('nPut()','सेव करें')}`:`<div style="line-height:1.7">${nFmt(r.note)}</div>${nb('NE=true;draw()','✎ नोट्स बदलें')}`)+
 `<div class=acts>${r.read_at?nb('nMark(1)','🔁 रिवीज़न किया'):nb('nMark()','✔ पढ़ लिया')}${nb(`NR=null;go('quiz',pool('M${m.id}','all'),20)`,'▶ अभ्यास')}</div></div>`}
function nSummary(){const st=stats(),line=(name,ms)=>{const ok=ms.filter(m=>nStat(m.id,st).i=='✅'),mk=a=>a.reduce((t,m)=>t+avg(m)*2,0);return`<div style="margin:6px 0">${x(name)} <small>${ok.length}/${ms.length} पक्के · लगभग ${mk(ok).toFixed(0)}/${mk(ms).toFixed(0)} अंक</small><progress value=${ok.length} max=${ms.length||1} style="width:100%"></progress></div>`};
 return`<div class=card>${line('कुल',S.mic)}${S.subj.map(s=>line(s.name,S.mic.filter(m=>S.top.some(t=>t.id==m.topic_id&&t.subject_id==s.id)))).join('')}<small>⬜ बाकी · 📖 पढ़ा · ✏️ अभ्यास जारी · ✅ पक्का (10+ हल, 80%)</small><div>${[['all','सब'],['todo','बाकी'],['weak','कमज़ोर']].map(([k,l])=>nb(`NF='${k}';draw()`,(NF==k?'● ':'')+l)).join(' ')}</div></div>`}
const _mrow=mrow,_vSyl=vSyl,_vToday=vToday,_draw=draw,_load=load;
mrow=m=>{const s=nStat(m.id);if(NF=='todo'&&s.i!='⬜'||NF=='weak'&&!(s.n&&s.acc<.6))return'';return _mrow(m).replace('<span>',`<span>${s.i} `).replace('<div class=acts>','<div class=acts>'+nb(`nOpen(${m.id})`,'📖 पढ़ें'))};
vSyl=()=>nSummary()+_vSyl();
vToday=()=>{const d=S.mic.filter(m=>NT[m.id]&&nDue(NT[m.id]));return _vToday()+(d.length?`<div class=card><h3>📖 पढ़े हुए की रिवीज़न</h3>${d.slice(0,8).map(m=>`<div class=mh onclick="nOpen(${m.id})"><span>${x(m.name.slice(0,60))}</span></div>`).join('')}</div>`:'')};
draw=()=>{if(tab!='syl')NR=null;const keep=NE&&$('#nt')?.value;_draw();if(NR&&!R){$('#v').innerHTML=nView();if(keep)$('#nt').value=keep}};
load=async()=>{await nLoad();await _load()};
// बैकअप / रीस्टोर
async function xBk(){if(!navigator.onLine)throw Error('इंटरनेट चाहिए');await nFlush();
 const get=async(f,n)=>{try{return await f()}catch(e){alert(n+' बैकअप में नहीं आए: '+e.message);return[]}};
 return{study:await get(async()=>{const{data,error}=await sb.from('study').select('*');if(error)throw error;return data},'नोट्स'),cards:await get(()=>all('cards'),'कार्ड')}}
async function xRs(j){const put=async(t,rows,o)=>{for(let i=0;i<rows.length;i+=200){const{error}=await sb.from(t).upsert(rows.slice(i,i+200),o);if(error)throw Error(t+': '+error.message)}};
 await nLoad();
 await put('study',(j.study||[]).map(({user_id,...r})=>{const c=NT[r.micro_id]||{};for(const k in r)if(c[k])r[k]=c[k];return r}),{onConflict:'user_id,micro_id'});
 await put('cards',(j.cards||[]).map(({id,user_id,...r})=>r),{onConflict:'user_id,q',ignoreDuplicates:true})}
