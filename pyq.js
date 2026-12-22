// PYQ: साल-वार पेपर और टॉपिक-वार अभ्यास
const pyKey=q=>{const e=String(q.pyq.exam||''),p=e.match(/(?:19|20)\d\d\s*-\s*([A-Z])\b/),y=String(q.pyq.year||e.match(/(19|20)\d\d/)?.[0]||'').replace(/\D/g,'');return y?y+(p?'-'+p[1]:''):'साल नहीं'};
const pyAll=()=>S.mcq.filter(q=>q.pyq);
function pyGo(k,mode){const l=pyAll().filter(q=>pyKey(q)==k);go(mode,l,mode=='mock'?75:l.length)}
function pyYears(){const by={};pyAll().forEach(q=>(by[pyKey(q)]=by[pyKey(q)]||[]).push(q));
 return Object.keys(by).sort().reverse().map(k=>{const l=by[k],ex=[...new Set(l.map(q=>q.pyq.exam))];
  return`<div class=ql><b>${x(k)}</b>: ${l.length} प्रश्न<br><small>${x(ex.slice(0,3).join(', '))}${ex.length>3?` +${ex.length-3}`:''}</small><div>${b(`pyGo('${k}','quiz')`,'▶ अभ्यास')}${b(`pyGo('${k}','mock')`,'📝 परीक्षा की तरह')}</div></div>`}).join('')}
function pyTopics(){const l=pyAll();return S.subj.map(s=>{
 const rows=S.mic.filter(m=>S.top.some(t=>t.id==m.topic_id&&t.subject_id==s.id)).map(m=>[m,l.filter(q=>q.micro_id==m.id)]).filter(r=>r[1].length).sort((a,c)=>c[1].length-a[1].length);
 if(!rows.length)return'';
 return`<details style="box-shadow:none;padding:4px 0;margin:0" ${op['py'+s.id]?'open':''} ontoggle="op['py${s.id}']=this.open"><summary><b>${x(s.name)}</b> <small>${rows.reduce((a,r)=>a+r[1].length,0)} PYQ</small></summary>${rows.map(([m,qs])=>{const y={};qs.forEach(q=>{const k=pyKey(q);y[k]=(y[k]||0)+1});
  return`<div class=ql>${x(m.name)}<br><small>${qs.length} प्रश्न: ${Object.entries(y).sort().map(([k,v])=>`${x(k)} (${v})`).join(', ')}</small><div>${b(`go('quiz',pool('M${m.id}','pyq'),${qs.length})`,'▶ अभ्यास')}</div></div>`}).join('')}</details>`}).join('')}
const _vp=vPrac;
vPrac=()=>{const n=pyAll().length;return _vp()+`<div class=card><h3>📜 साल-वार PYQ पेपर</h3><small>प्रश्न के src में साल लिखें, जैसे RPSC 2022। एक साल में कई पेपर हों तो RPSC 2022-A। "परीक्षा की तरह" में अधिकतम 75 प्रश्न, 90 मिनट।</small>${n?pyYears():'<p>अभी कोई PYQ नहीं।</p>'}</div>`+(n?`<div class=card><h3>🎯 टॉपिक-वार PYQ (कुल ${n})</h3>${pyTopics()}</div>`:'')};
