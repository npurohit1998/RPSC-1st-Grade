// बैकअप / रीस्टोर: हल-इतिहास (attempts, mocks) और बुकमार्क
const BK=[['attempts','a',r=>r.mcq_id+'|'+Date.parse(r.at)],['mocks','m',r=>Date.parse(r.at)]];
const bPend=p=>PQ().filter(i=>i.t==p).flatMap(i=>i.r);
const _bx=xBk,_br=xRs;
xBk=async()=>{const o=await _bx();await flush();
 const get=async t=>{try{return await all(t)}catch(e){alert(t+' बैकअप में नहीं आए: '+e.message);return[]}};
 o.marks=await get('marks');
 // जो अभी सर्वर पर नहीं गए, वे भी बैकअप में
 for(const[t,p,key]of BK){const q=bPend(p);o[t]=[...new Map([...q,...await get(t)].map(r=>[key(r),r])).values()]}
 return o};
xRs=async j=>{await _br(j);
 const put=async(t,rows,f)=>{for(let i=0;i<rows.length;i+=200){const{error}=await f(rows.slice(i,i+200));if(error)throw Error(t+': '+error.message)}};
 const clean=({id,user_id,...r})=>r;
 await put('marks',(j.marks||[]).map(clean),r=>sb.from('marks').upsert(r,{onConflict:'user_id,mcq_id',ignoreDuplicates:true,defaultToNull:false}));
 await flush();
 for(const[t,p,key]of BK){const have=new Set([...await all(t),...bPend(p)].map(key));
  const rows=(j[t]||[]).filter(r=>{const k=key(r);return!have.has(k)&&have.add(k)}).map(clean);
  await put(t,rows,r=>sb.from(t).insert(r,{defaultToNull:false}))}};
