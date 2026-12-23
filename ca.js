// करेंट अफेयर्स टैब
let CA=null,CAb=false,CAe='',CAm='',CAt='';
{const s=TB.imp;delete TB.imp;delete TB.rep;TB.ca='📰 करेंट';TB.imp=s}
async function caLoad(){CAb=true;CAe='';try{CA=(await all('ca')).filter(r=>!r.hidden).reverse().sort((a,b)=>b.date.localeCompare(a.date));idbSet('ca',CA).catch(()=>{})}catch(e){CAe=e.message;CA=await idbGet('ca').catch(()=>null)||[]}CAb=false;draw()}
const caTop=id=>S.mic.find(m=>m.id==id)?.name.slice(0,60)||'';
function caItem(r){const t=caTop(r.micro_id);return`<details ${op['c'+r.id]?'open':''} ontoggle="op['c${r.id}']=this.open"><summary><b>${x(r.title)}</b><br><small>${x(r.date)}, ${x(r.cat)}${t?', '+x(t):''}</small></summary>${nFmt(r.summary||'')}<h4>स्थिर GK (AI से, किताब से मिलाएँ)</h4>${nFmt(r.static||'')}
<h4>प्रश्न</h4>${(r.mcqs||[]).map(q=>`<div class=ql>${x(q.q)}<br>${(q.o||[]).map((o,i)=>'ABCD'[i]+') '+x(o)).join('<br>')}<details style="border:0;padding:4px 0;margin:0"><summary>उत्तर देखें</summary>${'ABCD'[q.a]}. ${x(q.exp)}</details></div>`).join('')}
<div class=acts>${nb(`caQ(${r.id})`,'➕ प्रश्न बैंक में')}${nb(`caC(${r.id})`,'🃏 कार्ड बनाएँ')}${nb(`caDel(${r.id})`,'✖ हटाएँ')}</div><a href="${x(r.link)}" target=_blank rel=noopener style="color:var(--sf)">स्रोत पढ़ें</a></details>`}
function vCa(){if(!CA){if(!CAb)caLoad();return'<div class=card>लोड हो रहा है…</div>'}
 const ms=[...new Set(CA.map(r=>r.date.slice(0,7)))],ts=[...new Set(CA.map(r=>r.micro_id).filter(Boolean))],l=CA.filter(r=>(!CAm||r.date.startsWith(CAm))&&(!CAt||r.micro_id==CAt)),no=S.mic.filter(m=>!ts.includes(m.id)).sort((a,c)=>avg(c)-avg(a));
 const sel=(v,first,list,label)=>`<select style="width:100%" onchange="${v}=this.value;draw()"><option value="">${first}</option>${list.map(k=>`<option value="${x(k)}" ${k==(v=='CAm'?CAm:CAt)?'selected':''}>${x(label(k))}</option>`).join('')}</select>`;
 return`<div class=card><h3>📰 करेंट अफेयर्स: ${l.length}</h3>${CAe?`<p class=err>नई ख़बरें नहीं आ सकीं: ${x(CAe)}</p>`:''}${sel('CAm','सारे महीने',ms,k=>k)}${sel('CAt','सारे टॉपिक',ts,caTop)}${nb('CA=null;draw()','↻ ताज़ा करें')}<br><small>आख़िरी ख़बर: ${x(CA[0]?.date||'अभी कोई नहीं')}</small></div>${l.slice(0,60).map(caItem).join('')}${l.length>60?'<p class=mu>और देखने के लिए महीना या टॉपिक चुनें।</p>':''}<details><summary>बिना करेंट कड़ी वाले टॉपिक: ${no.length}</summary>${no.map(m=>`<div class=ql>${x(m.name)}</div>`).join('')}</details>`}
async function caQ(id){const r=CA.find(r=>r.id==id),seen=new Set(S.mcq.map(q=>q.question.trim()));
 const rows=(r.mcqs||[]).map(q=>norm({...q,src:'करेंट अफेयर्स'},r.micro_id)).filter(q=>typeof q!='string'&&!seen.has(q.question));
 if(!rows.length)return msg('कोई नया प्रश्न नहीं जुड़ सकता (पहले से मौजूद, या टॉपिक नहीं जुड़ा)।');
 if(!confirm('क्या आपने उत्तर जाँच लिए? '+rows.length+' प्रश्न बैंक में जुड़ेंगे।'))return;
 const{error}=await sb.from('mcqs').insert(rows);if(error)return msg(error.message);msg('✔ प्रश्न जुड़ गए');load()}
async function caC(id){const r=CA.find(r=>r.id==id),n=await cAdd((r.cards||[]).map(c=>({q:c.q,a:c.a,cat:'करेंट अफेयर्स'})));if(n>=0)msg(n?n+' कार्ड जुड़े':'ये कार्ड पहले से हैं')}
async function caDel(id){if(!confirm('यह ख़बर हटाएँ?'))return;const{error}=await sb.from('ca').update({hidden:true}).eq('id',id);if(error)return msg(error.message);CA=CA.filter(r=>r.id!=id);idbSet('ca',CA).catch(()=>{});draw()}
