// Scrie date/intrebari.json, din care se umple tabelul kidstrivia_intrebari: node unelte/intrebari.js <dosarul jocului>
const fs=require('fs'),{COPII,PARINTI}=new Function(fs.readFileSync(process.argv[2]+'/intrebari.js','utf8')+';return{COPII,PARINTI}')();
const semn=q=>{let h=5;for(const c of q[1]+q[2])h=(h*31+c.charCodeAt())>>>0;return h.toString(36)},R=new Map();
const rand=(g,n,q)=>{const id=(g==='parinti'?'p':'c'+n)+'-'+semn(q);if(!R.has(id))R.set(id,{id,grup:g,nivel:n,tip:q[0],categorie:q[1],intrebare:q[2],raspunsuri:q[3],stiai_ca:q[4],imagine:q[5]||null})};
for(const n of [1,2,3,4])COPII[n].forEach(q=>rand('copii',n,q));PARINTI.forEach(q=>rand('parinti',null,q));
fs.mkdirSync('date',{recursive:true});fs.writeFileSync('date/intrebari.json',JSON.stringify([...R.values()]));console.log(R.size);
