// रिवीज़न कार्ड
let CD=[],CV=false,CQ=[],CS=false,CF='all';
const CIV=[1,3,7,21],day=(n=0)=>new Date(Date.now()+n*864e5).toLocaleDateString('en-CA');
async function cLoad(){try{CD=await all('cards');await idbSet('cards',CD)}catch(e){try{CD=await idbGet('cards')||CD}catch(_){}}}
async function cAdd(rows){const h=new Set(CD.map(c=>c.q)),nw=rows.filter(r=>r.q&&r.a&&!h.has(r.q)&&h.add(r.q));if(!nw.length)return 0;
 const{error}=await sb.from('cards').upsert(nw.map(r=>({...r,due:day()})),{onConflict:'user_id,q',ignoreDuplicates:true});
 if(error){msg('कार्ड सेव नहीं हुए: '+error.message);return -1}await cLoad();return nw.length}
const cParse=(t,cat)=>t.split('\n').map(l=>l.trim().replace(/^\||\|$/g,'')).filter(l=>l.includes('|')&&!/^[|\s:-]+$/.test(l)).map(l=>{const i=l.indexOf('|');return{q:l.slice(0,i).trim().slice(0,800),a:l.slice(i+1).trim(),cat}}).filter(r=>r.q!='प्रश्न');
function cWrong(){const w=new Set(S.att.filter(a=>a.chosen<4&&!a.correct).map(a=>a.mcq_id));
 return cAdd(S.mcq.filter(m=>w.has(m.id)).map(m=>({q:(m.question+'\n'+m.options.map((o,i)=>'ABCD'[i]+') '+o).join('\n')).slice(0,800),a:'ABCD'[m.answer-1]+') '+m.options[m.answer-1],cat:'ग़लत MCQ'})))}
const cLim=()=>+LS.clim||30,cSeen=()=>CD.filter(c=>c.seen==day()).length;
const cDue=()=>CD.filter(c=>c.due<=day()&&(CF=='all'||c.cat==CF)).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,Math.max(0,cLim()-cSeen()));
async function cOpen(){CV=true;CF='all';draw();scrollTo(0,0);if(await cWrong()>0)draw()}
function cStart(){CQ=cDue();CS=false;if(!CQ.length)return msg('आज के लिए कोई कार्ड बाकी नहीं');draw()}
async function cSave(c,v){const{error}=await sb.from('cards').update(v).eq('id',c.id);if(error){msg('सेव नहीं हुआ: '+error.message);return false}Object.assign(c,v);idbSet('cards',CD).catch(()=>{});return true}
async function cAns(ok){const c=CQ[0],box=ok?Math.min(c.box+1,4):0;if(!await cSave(c,{box,due:day(ok?CIV[box-1]:1),seen:day()}))return;CQ.shift();if(!ok)CQ.push(c);CS=false;draw()}
async function cDel(){const c=CQ[0];if(!confirm('यह कार्ड हटाएँ?')||!await cSave(c,{due:'9999-12-31'}))return;CQ=CQ.filter(y=>y.id!=c.id);CS=false;draw()}
function cSetLim(){const v=+prompt('रोज़ कितने कार्ड?',cLim());if(v>0){LS.clim=Math.round(v);draw()}}
async function cPut(){const n=await cAdd(cParse($('#ct').value,$('#cc').value));if(n<0)return;if(!n)return msg('कोई नया कार्ड नहीं मिला। हर लाइन में: प्रश्न | उत्तर');$('#ct').value='';msg(n+' कार्ड जुड़े');draw()}
function cView(){const c=CQ[0];
 if(c)return`<div class=card>${nb('CQ=[];draw()','← रोकें')} <small>बचे: ${CQ.length} · ${x(c.cat)}</small><p style="white-space:pre-wrap;font-size:1.15em">${x(c.q)}</p>${CS?`<hr><p><b>${x(c.a)}</b></p>${nb('cAns(1)','✔ याद था')} ${nb('cAns(0)','✖ भूल गया')}`:nb('CS=true;draw()','उत्तर दिखाएँ')}<p>${nb('cDel()','🗑 हटाएँ')}</p></div>`;
 return`<div class=card>${nb('CV=false;draw()','← वापस')}<h3>🃏 रिवीज़न कार्ड</h3><small>कुल ${CD.filter(c=>c.due<'9999').length} · आज देखे ${cSeen()}/${cLim()}</small><div>${['all','सामान्य','करेंट अफेयर्स','ग़लत MCQ'].map(k=>nb(`CF='${k}';draw()`,(CF==k?'● ':'')+(k=='all'?'सब':k))).join(' ')}</div><p>${nb('cStart()',`▶ शुरू करें (${cDue().length})`)} ${nb('cSetLim()','रोज़ की सीमा')}</p></div><div class=card><h3>➕ नए कार्ड</h3><select id=cc><option>सामान्य<option>करेंट अफेयर्स</select><textarea id=ct rows=6 style="width:100%" placeholder="प्रश्न | उत्तर (हर लाइन में एक)"></textarea>${nb('cPut()','सेव करें')}</div>`}
const _cT=vToday,_cD=draw,_cL=load,_cN=nSave;
vToday=()=>`<div class=card><h3>🃏 रिवीज़न कार्ड</h3>${nb('cOpen()',`खोलें (आज ${cDue().length})`)}</div>`+_cT();
draw=()=>{if(tab!='home'){CV=false;CQ=[]}const k=$('#ct')?.value,s=$('#cc')?.value;_cD();if(CV&&!R){$('#v').innerHTML=cView();if(k&&$('#ct')){$('#ct').value=k;$('#cc').value=s}}};
load=async()=>{await cLoad();await _cL()};
nSave=async rows=>{const ok=await _cN(rows);if(ok){const cr=[].concat(rows).flatMap(r=>{const p=(r.note||'').split(/^#+\s*कार्ड\s*$/m)[1];return p?cParse(p.split(/^#/m)[0],'सामान्य'):[]});if(cr.length)await cAdd(cr)}return ok};
