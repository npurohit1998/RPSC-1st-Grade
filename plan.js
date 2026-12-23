// प्लानर + 25/5 टाइमर
let PV=false,PL=false;
const pDays=()=>LS.exam?Math.ceil((new Date(LS.exam)-Date.now())/864e5):null;
const pGet=(k,d)=>{try{return JSON.parse(LS[k])||d}catch(e){return d}};
// आख़िरी 7 दिन रिवीज़न के लिए; बाकी टॉपिक रोज़ बराबर बँटते हैं
function pList(redo){const d=pDays();if(d==null||d<=7)return[];let p=pGet('plan');
 if(redo||!p||p.d!=day()||p.ex!=LS.exam){const r=S.mic.filter(m=>!NT[m.id]?.read_at).sort((a,c)=>avg(c)-avg(a));
  p={d:day(),ex:LS.exam,ids:r.slice(0,Math.ceil(r.length/(d-7))).map(m=>m.id)};if(PL)LS.plan=JSON.stringify(p)}
 return p.ids.map(i=>S.mic.find(m=>m.id==i)).filter(Boolean)}
const pRows=l=>l.map(m=>`<div class=ur onclick="nOpen(${m.id})"><span>${NT[m.id]?.read_at?'✅':'⬜'} ${x(m.name.slice(0,70))}</span></div>`).join('');
const pClock=t=>{const s=t?Math.max(0,Math.ceil((t.end-Date.now())/1e3)):1500;return(s/60|0)+':'+String(s%60).padStart(2,'0')};
function pStart(min,w){LS.tmr=JSON.stringify({end:Date.now()+min*6e4,min,w});draw()}
function pStop(){const t=pGet('tmr');if(!t)return;LS.removeItem('tmr');if(!t.w)return;const h=pGet('hrs',{}),k=new Date(Math.min(t.end,Date.now())).toLocaleDateString('en-CA');h[k]=(h[k]||0)+Math.round(Math.min(t.min,t.min-(t.end-Date.now())/6e4));LS.hrs=JSON.stringify(h)}
setInterval(()=>{const t=pGet('tmr');if(!t)return;if(Date.now()>=t.end){pStop();if(PV)draw();navigator.vibrate?.(500);return msg(t.w?'पढ़ाई का सत्र पूरा। 5 मिनट आराम करें।':'आराम पूरा। फिर शुरू करें।')}const e=$('#pt');if(e)e.textContent=pClock(t)},1000);
function pView(){const d=pDays(),t=pGet('tmr'),h=pGet('hrs',{}),w=[6,5,4,3,2,1,0].map(i=>h[day(-i)]||0);
 return`<div class=card>${nb('PV=false;draw()','← वापस')}<h3>⏱ पढ़ाई टाइमर</h3><div id=pt>${pClock(t)}</div>${t?nb('pStop();draw()','■ रोकें'):nb('pStart(25,1)','▶ 25 मिनट पढ़ाई')+nb('pStart(5,0)','☕ 5 मिनट आराम')}<p>आज ${w[6]} मिनट, पिछले 7 दिन में ${(w.reduce((a,v)=>a+v)/60).toFixed(1)} घंटे</p><div class=wk>${w.map(v=>`<i style="height:${4+v/Math.max(60,...w)*56}px" title="${v} मिनट"></i>`).join('')}</div></div>
 <div class=card><h3>📅 आज का प्लान</h3>${d==null?'<p>प्लान के लिए परीक्षा तारीख डालें।</p>':d<=7?'<p>आख़िरी हफ़्ता: रोज़ एक मॉक दें, ग़लत प्रश्न और कार्ड दोहराएँ।</p>':pRows(pList())||'<p>सारे टॉपिक पढ़ लिए। अब रिवीज़न और मॉक करें।</p>'}${nb('setEx()','परीक्षा तारीख')}${nb('pList(1);draw()','प्लान दोबारा बनाएँ')}</div>`}
const _pn=nLoad,_pd=draw,_px=xBk,_pr=xRs;
nLoad=async()=>{await _pn();PL=true};
draw=()=>{if(tab!='home')PV=false;_pd();if(PV&&!R)$('#v').innerHTML=pView()};
xBk=async()=>({...await _px(),hrs:pGet('hrs',{})});
xRs=async j=>{await _pr(j);const h=pGet('hrs',{});for(const[k,v]of Object.entries(j.hrs||{}))h[k]=Math.max(h[k]||0,v);LS.hrs=JSON.stringify(h)};
