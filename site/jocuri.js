// Cele opt jocuri din „Joacă-te”. Primesc uneltele jocului (vocea, sunetele, profilul) din joc.js și desenează în #mic.
const jocuri=K=>{
const {$,mix,rand,esc,parti,gol,spune,taci,sunet,nota,stropi,anim,arata,acasa,activ,tine,pref,unde,fata,tot,stea,VERDE,LAUDE,BLAND,BEC,STIAI,coada,G,pachet,adu,iaF,actx}=K,J=JOCURI;
const M=$('mic');let viu=0,liber=false,raftar;
const date=()=>activ().joc??={mem:0,st:{},alb:[],zi:'',sir:0,sta:{}};
const NUME={memorie:['Memorie','#26a052','#17783a'],sunete:['Ce se aude?','#e5641a','#bb4a0a'],simte:['Ce simte?','#d9437f','#a82c5e'],litere:['Primele litere','#2272cf','#164f94'],provocare:['Provocarea zilei','#9450e6','#6f2fc0'],detectiv:['Detectivul','#39628a','#264562'],lume:['În jurul lumii','#0f8f96','#0a6b70'],magazin:['Magazinul','#c2491d','#94340f'],bucatarie:['Bucătăria mea','#a83324','#7d2318'],doctor:['Doctorul de jucării','#1f8a8f','#14666a'],gradina:['Grădina mea','#3f9142','#2b6b2e'],silabe:['Trenul silabelor','#2272cf','#164f94'],diferente:['Găsește diferențele','#1f8a5b','#14663f']};
const cap=(k,x='')=>`<div class="mcap"><button class="inap" id="mina" aria-label="Înapoi">${ICN.inapoi}</button><h1>${NUME[k][0]}</h1>${x}</div>`;
const ecran=(k,h,inapoi)=>{viu++;taci();clearTimeout(raftar);arata('mic');M.style.setProperty('--c',NUME[k][1]);M.style.setProperty('--d',NUME[k][2]);M.innerHTML=h;$('mina').onclick=inapoi;scrollTo(0,0)};
// Citește pe rând textele [text, element]; cu vocea oprită sau neînregistrată, așteaptă cât să fie citite. Abia apoi se cheamă gata().
const zice=(L,gata)=>{const eu=viu,f=()=>{if(eu===viu)gata?.()};if(pref.voce)spune(L,'j',f);else{taci();clearTimeout(raftar);raftar=setTimeout(f,Math.min(7000,600+L.map(x=>x[0]).join(' ').length*55))}};
const lib=x=>{liber=x;M.querySelectorAll('.mop').forEach(e=>e.classList.toggle('ascult',!x))};
const nuInca=()=>{sunet.nu();const b=$('mzi');b&&anim(b,'bate .35s 2')};
const difuz='<svg viewBox="0 0 24 24" width="32" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9Z" fill="currentColor"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>';
const eti=s=>{const [e,b]=parti(s);return `${e?`<i>${e}</i>`:''}<span>${esc(b)}</span>`};

// ---- un șir scurt de întrebări cu imagini, folosit de aproape toate jocurile ----
// r = {img, q, op:[corectă, greșite], fapt, ind:[indicii], sun:'#ceas' sau text rostit, p: pachetul vocii}
function sir(k,R,laFinal,inapoi){let i=0,bune=0;const pas=()=>{const r=R[i],ord=mix(r.op.map((_,x)=>x)),mare=r.op.every(o=>!parti(o)[0]);let ni=0,gata=false;
  ecran(k,`${cap(k,`<div class="pct">${R.map((_,x)=>`<i class="${x<i?'f':x===i?'a':''}"></i>`).join('')}</div>`)}<main class="mcard">${r.img?`<div class="mimg">${r.img}</div>`:''}<div class="mq"><button id="mzi" aria-label="Ascultă din nou">${difuz}</button><h2>${esc(r.q)}</h2></div>${r.ind?`<ol class="ind">${r.ind.map((x,y)=>`<li ${y?'hidden':''} data-ind="${y}">${esc(x)}</li>`).join('')}</ol><button class="stb" id="mai1"><i>${difuz}</i><span>Încă un indiciu</span></button>`:''}<div class="mop ${r.op.length===4?'grila':''} ${mare?'litere':''}">${ord.map(x=>`<button class="o" data-m="${x}">${eti(r.op[x])}</button>`).join('')}</div><div id="mdupa"></div></main>`,inapoi);
  const cit=(doarInd)=>{lib(false);const L=[];if(r.sun){if(r.sun[0]!=='#')L.push([r.sun])}if(!doarInd){if(!r.sun)L.push([r.q]);if(r.ind)r.ind.slice(0,ni+1).forEach((x,y)=>L.push([x,`[data-ind="${y}"]`]))}else L.push([r.ind[ni],`[data-ind="${ni}"]`]);
      if(!doarInd)ord.forEach(x=>L.push([gol(r.op[x]),`[data-m="${x}"]`]));const eu=viu,go=()=>{if(eu===viu)zice(L,()=>lib(true))};
      if(r.sun?.[0]==='#'){taci();const d=face(r.sun);$('mzi').classList.add('on');setTimeout(()=>{if(eu===viu){$('mzi').classList.remove('on');go()}},d*1000+250)}else if(r.sun&&r.primul!==false){go()}else go()};
  cit();$('mzi').onclick=()=>{if(!gata&&liber)cit()};
  if(r.ind)$('mai1').onclick=()=>{if(gata||!liber)return nuInca();ni++;M.querySelector(`[data-ind="${ni}"]`).hidden=false;anim(M.querySelector(`[data-ind="${ni}"]`),'pop .4s');if(ni>=r.ind.length-1)$('mai1').hidden=true;cit(true)};
  M.querySelector('.mop').onclick=e=>{const b=e.target.closest('.o');if(!b||gata)return;if(!liber)return nuInca();gata=true;const ok=+b.dataset.m===0,c=M.querySelector('[data-m="0"]'),B=b.getBoundingClientRect();if(ok)bune++;taci();
    M.querySelector('.mop').classList.add('gata');c.classList.add('da');if(!ok)b.classList.add('rau');if(r.ind){M.querySelectorAll('.ind li').forEach(x=>x.hidden=false);$('mai1').hidden=true}ok?sunet.da():sunet.nu();if(ok)stropi(B.left+B.width/2,B.top+B.height/2,28,150);const laud=ok?rand(LAUDE):rand(BLAND);
    $('mdupa').innerHTML=`<p class="mv ${ok?'':'n'}">${laud}</p><button class="stb" id="mst">${STIAI}</button><p class="stbt" id="mf" hidden>${esc(r.fapt)}</p><button class="mare" id="mmai" style="${VERDE}">${i<R.length-1?'Mai departe':'Gata!'}</button>`;$('mdupa').scrollIntoView({block:'end',behavior:'smooth'});
    if(pref.voce)setTimeout(((v)=>()=>{if(v===viu&&$('mf')?.hidden)spune([[laud],...(ok?[]:[['Răspunsul corect este:'],[gol(r.op[0])]])],r.p||'j')})(viu),500);
    $('mst').onclick=()=>{$('mst').setAttribute('aria-expanded','true');$('mf').hidden=false;$('mmai').scrollIntoView({block:'end',behavior:'smooth'});if(pref.voce)spune([['Știai că?'],[r.fapt]],r.p||'j')};
    $('mmai').onclick=()=>{taci();if(++i<R.length)pas();else laFinal(bune,R.length)}}};pas()}
const steleD=(b,n)=>b===n?3:b>=n*.6?2:1;
function final(k,{t,s,img,txt,extra=''},iar,inapoi){ecran(k,`${cap(k)}<main class="mcard mfin"><div class="mimg">${img||tot(activ())}</div>${s?`<div class="st4">${[0,1,2].map(x=>stea(x<s)).join('')}</div>`:''}<h2>${t}</h2>${txt?`<p>${txt}</p>`:''}${extra}${iar?`<button class="mare" id="miar" style="${VERDE}">Joacă din nou</button>`:''}<button class="mare" id="mgata" style="--c:#2272cf;--d:#164f94">${iar?'Alt joc':'Înapoi'}</button></main>`,inapoi);
  sunet.fin();if(pref.voce&&FINJ.includes(t)){const v=viu;setTimeout(()=>{if(v===viu)spune([[t],...(txt&&/^(\d+) răsp/.test(txt)&&+RegExp.$1?[[buneV(+RegExp.$1)]]:[])],'u')},700)}[0,400].forEach(d=>setTimeout(()=>stropi(innerWidth/2,innerHeight*.35,34,170),d));if(iar)$('miar').onclick=iar;$('mgata').onclick=inapoi}
const incheie=(k,b,n,iar)=>{const s=steleD(b,n),D=date();D.st[k]=Math.max(D.st[k]||0,s);tine();final(k,{t:b===n?'Le-ai știut pe toate!':'Ai jucat foarte bine!',s,txt:`${b} răspunsuri bune din ${n}`},iar,acasa)};
// Alege din listă întâi ce nu a mai apărut de curând
const alege=(k,L,n)=>{const D=date(),u=D['u_'+k]??=[];let l=L.map((x,i)=>i).filter(i=>!u.includes(i));if(l.length<n){D['u_'+k]=[];l=L.map((_,i)=>i)}l=mix(l).slice(0,n);D['u_'+k].push(...l);tine();return l.map(i=>L[i])};

// ---- 1. Memorie ----
const NIVM=[[2,3],[2,4],[3,4],[4,4],[4,5]];
function memorie(n=Math.min(date().mem,NIVM.length-1)){const [c,r]=NIVM[n],P=mix(J.memorie).slice(0,c*r/2),L=mix([...P,...P]);let sus=[],gas=0,gres=0,stau=false;const vaz=new Set();
  ecran('memorie',`${cap('memorie',`<div class="pct">${NIVM.map((_,x)=>`<i class="${x<n?'f':x===n?'a':''}"></i>`).join('')}</div>`)}<div class="mem" style="grid-template-columns:repeat(${c},1fr);--r:${r};--kc:${c};--kr:${r}">${L.map((x,i)=>`<button data-k="${i}" aria-label="Cartonașul ${i+1}"><span class="spate">${stea(1)}</span><span class="fatac"><i>${parti(x)[0]}</i><b>${gol(x)}</b></span></button>`).join('')}</div>`,acasa);
  zice([['Găsește perechile!']]);const b=[...M.querySelectorAll('.mem button')];
  M.querySelector('.mem').onclick=e=>{const g=e.target.closest('button');if(!g||stau||g.classList.contains('sus'))return;const i=+g.dataset.k;g.classList.add('sus');nota(520+i*18,0,.12);sus.push(i);if(pref.voce&&(sus.length===1||L[sus[0]]!==L[i]))spune([[gol(L[i])]],'j');if(sus.length<2){return}
    const [x,y]=sus,ok=L[x]===L[y];sus=[];stau=true;if(ok){gas++;setTimeout(()=>{stau=false;[x,y].forEach(z=>{b[z]?.classList.add('gasit');const q=b[z].getBoundingClientRect();stropi(q.left+q.width/2,q.top+q.height/2,12,80,0)});sunet.da();if(pref.voce)spune([[gol(L[x])],[rand(LAUDE)]],'j');if(gas===P.length){const D=date(),s=gres<=P.length*.6?3:gres<=P.length*1.4?2:1;D.mem=Math.max(D.mem,Math.min(n+1,NIVM.length-1));D.st.memorie=Math.max(D.st.memorie||0,s);tine();const v=viu;setTimeout(()=>{if(v===viu)final('memorie',{t:'Ai găsit toate perechile!',s,extra:n<NIVM.length-1?`<button class="mare" id="murm" style="--c:#e5641a;--d:#bb4a0a">Mai multe cartonașe</button>`:''},()=>memorie(n),acasa);if($('murm'))$('murm').onclick=()=>memorie(n+1)},1700)}},450)}
    else{if(vaz.has(x)||vaz.has(y))gres++;[x,y].forEach(z=>vaz.add(z));const v=viu;setTimeout(()=>{if(v!==viu)return;[x,y].forEach(z=>b[z].classList.remove('sus'));stau=false},1150)}}}

// ---- 2. Sunete: cele fără voce sunt făcute aici, din note și zgomot ----
const zgomot=(t,d,f,v,tip='lowpass',q=.7)=>{const n=ctx0.createBufferSource(),b=ctx0.createBuffer(1,ctx0.sampleRate*d,ctx0.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;n.buffer=b;const l=ctx0.createBiquadFilter(),g=ctx0.createGain();l.type=tip;l.frequency.value=f;l.Q.value=q;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02,d/4));g.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(l).connect(g).connect(ctx0.destination);n.start(t);return{l,g}};
const ton=(t,d,f,v,tip='sine',f2)=>{const o=ctx0.createOscillator(),g=ctx0.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ctx0.destination);o.start(t);o.stop(t+d+.05)};
let ctx0;const FAC={
ceas:t=>{for(let i=0;i<6;i++){zgomot(t+i*.5,.05,i%2?1700:2600,.9,'bandpass',5);ton(t+i*.5,.04,i%2?1100:1500,.12,'square')}return 3},
clopot:t=>{for(const d of [0,.55,1.1,1.65])[1,2.01,3.02,4.2].forEach((k,i)=>ton(t+d,1.1/(i+1),1180*k,.2/(i+1)));return 2.8},
toba:t=>{[0,.4,.6,.8,1.2,1.6,1.8,2].forEach((d,i)=>{ton(t+d,.28,i%4?150:105,.8,'sine',50);zgomot(t+d,.09,900,.35)});return 2.4},
pian:t=>{[523,587,659,784,659,587,523].forEach((f,i)=>[1,2,3].forEach((k,j)=>ton(t+i*.3,1.1/k,f*k,.22/(j*2+1),'triangle')));return 2.9},
ploaie:t=>{zgomot(t,3.2,3800,.16,'highpass').g.gain.setValueAtTime(.14,t+2.4);for(let i=0;i<60;i++)zgomot(t+Math.random()*2.9,.03,1500+Math.random()*3500,.25,'bandpass',9);return 3.2},
sirena:t=>{for(let i=0;i<3;i++){ton(t+i*1,.5,620,.2,'triangle',930);ton(t+i*1+.5,.5,930,.2,'triangle',620)}return 3},
telefon:t=>{for(const d of [0,1.3])for(let i=0;i<14;i++)ton(t+d+i*.055,.05,i%2?1320:1050,.2,'triangle');return 2.4},
usa:t=>{for(const d of [0,.22,.44,1.3,1.52,1.74]){ton(t+d,.12,190,.7,'sine',90);zgomot(t+d,.05,700,.8)}return 2.2},
valuri:t=>{for(const d of [0,1.7]){const n=ctx0.createBufferSource(),b=ctx0.createBuffer(1,ctx0.sampleRate*1.9,ctx0.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;n.buffer=b;const l=ctx0.createBiquadFilter(),g=ctx0.createGain();l.type='lowpass';l.frequency.setValueAtTime(300,t+d);l.frequency.linearRampToValueAtTime(1500,t+d+.8);l.frequency.linearRampToValueAtTime(350,t+d+1.8);g.gain.setValueAtTime(.001,t+d);g.gain.linearRampToValueAtTime(.4,t+d+.8);g.gain.linearRampToValueAtTime(.001,t+d+1.85);n.connect(l).connect(g).connect(ctx0.destination);n.start(t+d)}return 3.5},
tren:t=>{for(let i=0;i<10;i++)zgomot(t+i*.22,.13,i%4?1300:800,i%4?.35:.65,'bandpass',1);[0,.45].forEach(d=>[440,554,659].forEach(f=>ton(t+2.3+d,d?.8:.35,f,.13,'triangle')));return 3.6},
claxon:t=>{for(const [d,l] of [[0,.22],[.35,.22],[.75,.7]])[392,494].forEach(f=>ton(t+d,l,f,.16,'sawtooth'));return 1.6}};
const face=s=>{try{ctx0=actx();return FAC[s.slice(1)](ctx0.currentTime+.05)}catch{return .5}};
const sunete=()=>sir('sunete',alege('sunete',J.sunete,6).map(([s,op,fapt])=>({img:'<span class="und">👂</span>',q:'Ascultă! Ce se aude?',op,fapt,sun:s})),(b,n)=>incheie('sunete',b,n,sunete),acasa);

// ---- 3. Ce simte? ----
const simte=()=>sir('simte',[...alege('simte',J.simte,5),rand(J.fapte)].map(([e,q,op,fapt])=>({img:`<span>${e}</span>`,q,op,fapt})),(b,n)=>incheie('simte',b,n,simte),acasa);

// ---- 4. Primele litere ----
const LITERE=Object.keys(J.litere),FRATI={C:'KG',K:'C',S:'ȘZ','Ș':'S',T:'ȚD','Ț':'T',B:'PD',P:'B',D:'TB',V:'F',F:'V',M:'N',N:'M'};
const alte=(l,n)=>mix(LITERE.filter(x=>x!==l&&!(FRATI[l]||'').includes(x))).slice(0,n);
const litere=()=>{const mic=activ().v<=4;sir('litere',alege('litere',LITERE,6).map((l,i)=>{const w=J.litere[l].slice(1),c=rand(w),g=gol(c),A=alte(l,2),fapt=literaT.f(l,g),tip=mic?[0,2][i%2]:i%3;
  return tip===0?{img:`<b class="lit">${l}</b>`,q:literaT.gas(l),op:[l,...A],fapt}:tip===1?{img:`<span>${parti(c)[0]}</span>`,q:literaT.cu(g),op:[l,...A],fapt}:{img:`<b class="lit">${l}</b>`,q:literaT.ce(l),op:[c,...A.map(x=>rand(J.litere[x].slice(1)))],fapt}}),(b,n)=>incheie('litere',b,n,litere),acasa)};

// ---- 5. Provocarea zilei: aceleași cinci întrebări toată ziua, apoi un abțibild ----
const azi=(d=new Date())=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
function provocare(){const D=date(),z=azi(),gataAzi=D.zi===z,A=J.abtibilduri;
  ecran('provocare',`${cap('provocare')}<main class="mcard mfin"><div class="mimg mic1">${tot(activ())}</div><h2>${gataAzi?'Ai terminat provocarea de azi!':'Cinci întrebări, un abțibild'}</h2><p>${D.sir>1?`Ai jucat ${D.sir} zile la rând. `:''}${gataAzi?'Mâine te așteaptă alta.':''}</p>${gataAzi?'':`<button class="mare" id="mhai" style="${VERDE}">Hai să începem</button>`}<h3>Albumul tău: ${D.alb.length} din ${A.length}</h3><div class="alb">${A.map((x,i)=>`<i class="${D.alb.includes(i)?'are':''}">${D.alb.includes(i)?x:'?'}</i>`).join('')}</div></main>`,acasa);
  if(gataAzi)return zice([[ZUI.provG]]);zice([['Hai la provocarea zilei!']]);$('mhai').onclick=()=>{const p=activ(),ids=coada(p.rol,p.v,'c',p.vaz).slice(0,5);adu(ids);
    sir('provocare',ids.map(id=>{const q=G(id);return{img:q[5]?`<span class="sir1">${q[5]}</span>`:'',q:q[2],op:q[3],fapt:q[4],p:pachet(id)}}),b=>{const D=date(),ieri=new Date();ieri.setDate(ieri.getDate()-1);D.sir=D.zi===azi(ieri)?D.sir+1:1;D.zi=azi();const l=A.map((_,i)=>i).filter(i=>!D.alb.includes(i)),n=l.length?rand(l):null;if(n!==null)D.alb.push(n);ids.forEach(id=>{const q=K.semn(G(id));p.vaz[q]=(p.vaz[q]||0)+1});tine();
      final('provocare',{t:n===null?'Albumul tău este complet!':'Ai câștigat un abțibild nou!',img:`<span class="abt">${A[n??0]}</span>`,txt:`${b} răspunsuri bune din 5`},null,provocare);},provocare)}}

// ---- 6. Detectivul ----
const detectiv=()=>sir('detectiv',alege('detectiv',J.detectiv,4).map(([op,a,b,c,fapt])=>({img:'<span>🕵️</span>',q:'Cine sunt eu?',op,fapt,ind:[a,b,c]})),(b,n)=>incheie('detectiv',b,n,detectiv),acasa);

// ---- 7. În jurul lumii: o ștampilă pentru fiecare țară ----
function lume(){const D=date();ecran('lume',`${cap('lume')}<main class="mcard"><h3 class="mpas">Pașaportul tău: ${Object.keys(D.sta).length} din ${J.lume.length} ștampile</h3><div class="tari">${J.lume.map(([s,n,e],i)=>`<button data-t="${i}" class="${D.sta[i]?'are':''}"><i>${e}</i><b>${n}</b><span>${s}</span>${D.sta[i]?`<em>${[1,2,3].map(x=>stea(x<=D.sta[i])).join('')}</em>`:''}</button>`).join('')}</div></main>`,acasa);
  zice([[ZUI.tara]]);M.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const i=+b.dataset.t,[s,n,e,...Q]=J.lume[i],joc=()=>sir('lume',Q.map(([q,op,fapt])=>({img:`<span>${e}</span><small>${s} ${n}</small>`,q,op,fapt})),(b,m)=>{const D=date();D.sta[i]=Math.max(D.sta[i]||0,steleD(b,m));tine();final('lume',{t:`Ștampila: ${n}`,s:steleD(b,m),img:`<span class="stamp">${e}<small>${n}</small></span>`,txt:'Ai primit o ștampilă în pașaport!'},joc,lume);zice([['Ai primit o ștampilă în pașaport!']])},lume);joc()})}

const K2={...K,M,cap,ecran,zice,date,final,sir,steleD,incheie,difuz,NUME,viuF:()=>viu},F2=jocuri2(K2);
const F={...F2,bucatarie:bucatarieN(K2),doctor:doctorN(K2),gradina:gradinaN(K2),memorie,sunete,simte,litere,provocare,detectiv,lume};
return{porneste:k=>{iaF('comun-0').catch(()=>{});if(k==='memorie')memorie();else F[k]()},inapoi:()=>$('mina').click(),NUME,date}};
