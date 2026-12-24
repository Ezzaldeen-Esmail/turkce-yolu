// Does every model text (mission) meet the checklist that learners get? Run from the repository root: node tools/check-models.js
global.window=global;const fs=require('fs');const E={};global.TY=new Proxy({enrich:(id,p)=>E[id]=p},{get:(t,k)=>k in t?t[k]:()=>{}});
for(const l of ['a1','a2','b1','b2','c1'])for(const f of fs.readdirSync('data/'+l).filter(f=>/^plus-/.test(f)))eval(fs.readFileSync(`data/${l}/${f}`,'utf8'));
const lo=s=>s.replace(/I/g,'ı').replace(/İ/g,'i').toLowerCase();let bad=0;
for(const [id,p] of Object.entries(E)){const a=p.auto,m=p.mission&&p.mission.model;if(!a||!m)continue;const w=m.split(/\s+/).map(t=>lo(t).replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu,'')).filter(Boolean);
const r=[];if(w.length<a.min)r.push(`words ${w.length}/${a.min}`);for(const n of a.need){if(n[0]==='loc')continue;const L=n[2].split('|'),H=n[0]==='any'?/^-/.test(n[3])&&'end':n[0],A=' '+w.join(' ')+' ',c=w.filter(t=>L.includes(t)||(H&&L.some(e=>t.length>e.length+1&&(H==='end'?t.endsWith(e):t.includes(e))))).length+L.filter(e=>e.includes(' ')&&A.includes(' '+e+' ')).length;if(c<n[1])r.push(`${n[3]} ${c}/${n[1]} {${n[2]}}`)}
if(r.length){bad++;console.log(id,r.join('; '))}}console.log('models below their checklist:',bad,'of',Object.keys(E).length);
if (bad) process.exitCode = 1;
