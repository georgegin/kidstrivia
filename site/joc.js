{
const $=i=>document.getElementById(i),KEY='trivia-joc-4',PREF='trivia-pref-4',calm=matchMedia('(prefers-reduced-motion:reduce)');
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rand=a=>a[Math.floor(Math.random()*a.length)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const parti=s=>{const b=/^[-\d]/.test(s)?s:bare(s);return[s.slice(0,s.length-b.length).trim(),b]};
const gol=s=>parti(s)[1];
const fata=(c,et='')=>`<svg viewBox="-14 -32 128 122" ${et?`role="img" aria-label="${et}"`:'aria-hidden="true"'}>${desen(c)}</svg>`,tot=c=>`<svg viewBox="-18 -34 138 150" aria-hidden="true"><g class="contur">${desen(c)}</g>${desen(c)}</svg>`;
const capt=p=>fata(ACUM[p],p?'Părinți':'Copii');
const BIFA='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M12 32L25 45L49 17" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>',IXS='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M16 16L44 44M44 16L16 44" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>',INIMA='<path d="M20 35C6 24 1 17 4 9C8 1 16 2 20 9C24 2 32 1 36 9C39 17 34 24 20 35Z" fill="#ff4f7d"/><path d="M10 9Q12 6 15 7" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>';
const CUL=['--c:#d9437f;--d:#a82c5e','--c:#2272cf;--d:#164f94'],VERDE='--c:#26a052;--d:#17783a';
let pref={tema:0,voce:true,muz:true,fx:true,t:30,prof:[],act:null};
try{Object.assign(pref,JSON.parse(localStorage.getItem(PREF)))}catch{}
// O singură dată, după ce toate modurile au primit voce, citirea se pornește din nou pentru toată lumea.
if(!pref.v2){pref.v2=1;pref.voce=true}
const tine=()=>{try{localStorage.setItem(PREF,JSON.stringify(pref))}catch{}};
// ---- profiluri: {id, nume, v vârsta, rol, sex, per personajul, vaz întrebări văzute, rec recorduri, inv stele la Învățăm} ----
const OASP=[{id:'oc',nume:'Copil',v:6,rol:0,sex:1,per:0,vaz:{},rec:{},inv:{}},{id:'op',nume:'Părinte',v:33,rol:1,sex:0,per:0,vaz:{},rec:{},inv:{}}];
const activ=()=>pref.prof.find(p=>p.id===pref.act)||pref.prof[0]||null,prof=id=>pref.prof.find(p=>p.id===id)||OASP.find(p=>p.id===id)||activ()||OASP[0];
const primul=rol=>{const a=activ();return a?.rol===rol?a:pref.prof.find(p=>p.rol===rol)||OASP[rol]};
const pune=(...L)=>L.forEach(p=>{if(p)ACUM[p.rol]={per:p.per,rol:p.rol,sex:p.sex}});
const puneMeniu=()=>pune(primul(0),primul(1));

// ---- vocea: înregistrările stau lipite în voce-<pachet>.mp3; LOC spune unde începe fiecare ----
const LOC={},pac={},A=new Audio();let rnd=0,url;
for(const p in VOCE){LOC[p]=new Map();VOCE[p].forEach((B,i)=>{let o=0;for(const [t,n] of B){LOC[p].set(t,[o,n,p+'-'+i]);o+=n}})}
const iaF=p=>pac[p]??=fetch(`voce-${p}.mp3`).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(b=>pac[p].buf=b).catch(e=>{delete pac[p];throw e});
// Vocea e tăiată în fișiere mici; se aduc doar cele ale întrebărilor care urmează.
const unde=(t,p)=>{let w=LOC[p]?.get(t)||LOC.comun.get(t);if(!w)for(const k in LOC)if(w=LOC[k].get(t))break;return w},ia=p=>p==='comun'?iaF('comun-0'):Promise.resolve();
const texte=q=>[q[2],...(q[0]==='t'?[]:lista(q).flat().map(gol)),q[4]];
const adu=ids=>ids.reduce((c,id)=>c.then(()=>{const q=G(id);return q&&Promise.all([...new Set(texte(q).map(t=>unde(t,pachet(id))?.[2]).filter(Boolean))].map(iaF))}).catch(()=>{}),Promise.resolve());
const stinge=()=>document.querySelectorAll('.cit').forEach(e=>e.classList.remove('cit'));
const taci=()=>{rnd++;try{speechSynthesis.cancel()}catch{}A.onended=A.onerror=null;A.pause();$('zi').classList.remove('on');stinge();incet(false)};
// lista: [text, element de luminat, funcție la început]; la sfârșit, sau dacă sunetul nu merge, se cheamă gata()
const spune=(l,p,gata)=>{taci();const eu=rnd;let i=0;incet(true);
  const stop=()=>{if(eu!==rnd)return;taci();gata?.()};
  const pas=()=>{if(eu!==rnd)return;stinge();if(i>=l.length)return stop();
    const [t,el,la]=l[i++],w=unde(t,p);la?.();window.VLOG?.push([t,w?1:0]);if(!w)return faraInreg(t,el,()=>eu===rnd,pas);const [o,n,k]=w;
    const cu=b=>{if(eu!==rnd)return;URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob([b.slice(o,o+n)],{type:'audio/mpeg'}));A.src=url;A.onended=pas;A.onerror=()=>faraInreg(t,el,()=>eu===rnd,pas);A.play().then(()=>{if(eu===rnd&&el)document.querySelector(el)?.classList.add('cit')},()=>faraInreg(t,el,()=>eu===rnd,pas))};
    pac[k]?.buf?cu(pac[k].buf):iaF(k).then(cu,()=>faraInreg(t,el,()=>eu===rnd,pas))};pas()};
// Text fără înregistrare (de exemplu, o întrebare nouă din baza de date) sau fișier care nu vine: citește vocea telefonului, dacă știe românește; altfel se așteaptă cât să fie citit cu ochii.
const vocea=()=>{try{return speechSynthesis.getVoices().find(v=>/^ro/i.test(v.lang))}catch{}};
const faraInreg=(t,el,bun,gata)=>{if(!bun())return;(window.faraVoce??=new Set).add(t);if(el)document.querySelector(el)?.classList.add('cit');let g=0;const f=()=>{if(!g&&bun()){g=1;gata()}},v=vocea(),n=500+String(t).length*65;if(v){try{const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.onend=u.onerror=f;speechSynthesis.cancel();speechSynthesis.speak(u);return void setTimeout(f,n*2+2500)}catch{}}setTimeout(f,Math.min(n,5000))};
// iPhone lasă sunetul să pornească singur doar după ce a mai cântat o dată la o atingere.
addEventListener('pointerdown',()=>{if(A.src)return;A.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';A.play().catch(()=>{});try{speechSynthesis.getVoices()}catch{}},{once:true,capture:true});

// ---- efecte și muzică ----
let ctx,mg,mpor=false;const actx=()=>{ctx??=new AudioContext();if(ctx.state==='suspended'&&!document.hidden)ctx.resume();return ctx};
const nota=(f,d=0,dur=.18,v=.13,tip='triangle')=>{if(!pref.fx)return;try{actx();const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+d;o.type=tip;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.12,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+dur+.02)}catch{}};
const sunet={tap:()=>nota(620,0,.09,.07,'sine'),da:()=>[523,659,784,1047].forEach((f,i)=>nota(f,i*.09,.26)),nu:()=>[330,277].forEach((f,i)=>nota(f,i*.16,.26,.11,'sine')),fin:()=>[523,523,523,698,880,784,880,1047].forEach((f,i)=>nota(f,i*.14,.3))};
const VOL=.16,VOLM=.05;let vorb=false;
const nivel=()=>{if(mg)mg.gain.setTargetAtTime(!pref.muz?0:vorb?VOLM:VOL,ctx.currentTime,.25)};
const incet=x=>{vorb=x;nivel()};
const muzica=async()=>{if(mpor||!pref.muz)return nivel();mpor=true;try{actx();const b=await ctx.decodeAudioData(await(await fetch('muzica.mp3')).arrayBuffer()),s=ctx.createBufferSource();mg=ctx.createGain();mg.gain.value=0;s.buffer=b;s.loop=true;s.loopStart=.4;s.loopEnd=.4+BUCLA;s.connect(mg).connect(ctx.destination);s.start(0,.4);nivel()}catch{mpor=false}};
const BUCLA=73.846145;
const stropi=(x,y,n,r,cad=160)=>{if(calm.matches)return;const c=['#ff6fa5','#3f9cff','#ffb02e','#3fc97a','#9450e6'];for(let i=0;i<n;i++){const e=document.createElement('span');e.className='bit';e.style.cssText=`background:${c[i%5]};border-radius:${i%2?'50%':'3px'};${cad?'':'width:8px;height:8px'}`;document.body.append(e);const a=i/n*6.28+Math.random()*.7,d=r*(.6+Math.random()*.6),X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d;e.animate([{transform:`translate(${x}px,${y}px) scale(.4)`},{transform:`translate(${X}px,${Y-cad*.3}px) rotate(240deg)`,offset:.5},{transform:`translate(${X}px,${Y+cad}px) rotate(600deg) scale(${cad?1:.2})`,opacity:0}],{duration:cad?1100+Math.random()*600:420,easing:'ease-out'}).onfinish=()=>e.remove()}};
addEventListener('pointerdown',e=>{muzica();if(e.target.closest('button'))stropi(e.clientX,e.clientY,6,34,0)});
addEventListener('click',e=>{if(e.target.closest('button'))sunet.tap()},true);

// ---- întrebările: fiecare are un id stabil, 'c3-abc' (copii, nivelul 3) sau 'p-abc' (părinți) ----
const nivelul=v=>v<=5?1:v<=7?2:v<=10?3:4;
const semn=q=>{let h=5;for(const c of q[1]+q[2])h=(h*31+c.charCodeAt())>>>0;return h.toString(36)};
const BAZA=new Map(),GRUP={};
const indexeaza=(copii,parinti)=>{BAZA.clear();const pune1=(k,A)=>{GRUP[k]=[];A.forEach(q=>{const id=k+'-'+semn(q);if(!BAZA.has(id)){BAZA.set(id,q);GRUP[k].push(id)}})};for(const n of [1,2,3,4])pune1('c'+n,copii[n]);pune1('p',parinti)};
indexeaza(COPII,PARINTI);
const G=r=>BAZA.get(r),pachet=r=>r[0]==='c'?'n'+r[1]:'parinti';
// Întâi vin întrebările nevăzute, apoi cele văzute cel mai demult; tipurile alternează.
const coada=(rol,v,doar,vaz,fara={})=>{const L=[],adun=(k,ad)=>GRUP[k].forEach(id=>{const q=G(id);if(fara[id]||doar&&!doar.includes(q[0]))return;const z=vaz[semn(q)]||0;L.push([id,z*1000+Math.random()*100+ad,q])});
  if(rol)adun('p',0);else{const n=nivelul(v);adun('c'+n,0);if(n>1)adun('c'+(n-1),70)}
  L.sort((a,b)=>a[1]-b[1]);const o=[];while(L.length){const p=o.at(-1);let i=L.slice(0,10).findIndex(x=>!p||(x[2][0]!==p[2][0]&&x[2][1]!==p[2][1]));if(i<0)i=0;o.push(L.splice(i,1)[0])}
  return o.map(x=>x[0])};

// ---- starea S: mod solo | fulger | duel (un telefon) | retea (mai multe telefoane) ----
// turn 0 copii, 1 părinți; s scorurile afișate; v vârstele; q cozile; ord ordinea pe ecran; d răspunsul în lucru; a răspunsul dat; el timpul scurs
let S,cere=0,merge=false,ultim=0,alesP=null,ceas=60000;
const TMP=[20000,15000],MINIM=[50,30],TVS=10000;
const ref=()=>S.cref||S.q[S.turn][0],cur=()=>S.cq||G(ref()),lista=q=>q[0]==='m'?q[3].flat():q[3];
const cuTimp=()=>S.mod==='solo';
const pregat=()=>{const q=cur(),n=q[0]==='t'?2:lista(q).length;let o=[...Array(n).keys()];if(q[0]!=='t')do o=mix(o);while(q[0]==='o'&&o.every((x,i)=>x===i));S.ord=o;S.d=[];S.a=null;S.el=0;S.gr=0};
const salv=()=>{try{S&&S.mod!=='fulger'&&S.mod!=='invat'?localStorage.setItem(KEY,JSON.stringify(S)):localStorage.removeItem(KEY)}catch{}};
// cine = [profilul copilului, profilul părintelui]; în afară de duel contează doar cel care joacă
const nou=(mod,rol,cine,x={})=>{const doar=mod==='fulger'?'ct':null,v=cine.map(p=>p.v),pid=cine.map(p=>p.id);pune(...(mod==='retea'?[cine[rol]]:cine));S={mod,rol,pid,turn:mod==='duel'?0:rol,s:[0,0],v,q:[0,1].map(i=>mod==='duel'||i===rol?coada(i,v[i],doar,cine[i].vaz):[]),sc:x.tema??pref.tema%7,bune:0,tot:0,vieti:3,rest:ceas,stiute:{},lista:[],...x};if(x.tema===undefined){pref.tema=(pref.tema+1)%7;tine()}pregat();scAcum=-1;salv();ia('comun').catch(()=>{})};
const puncte=()=>{const m=MINIM[S.turn],f=Math.min(1,S.el/TMP[S.turn]);return Math.max(10,Math.round(100-(100-m)*f)-S.gr*15)};

// ---- scena ----
let scAcum=-1;const echipe=()=>S.mod==='duel'||S.mod==='retea';
const mers=i=>S.mod==='invat'?0:S.mod==='solo'?(S.bune&&S.bune%10===0&&S.a?1:S.bune%10/10):S.mod==='fulger'?S.bune/15:S.s[i]/S.t;
const poz=i=>58+(i?226:230)*Math.min(1,mers(i));
function scena(){if(S.mod==='invat')return;if(S.imp){scAcum=-1;return DR.mic(S.L,S.turn)}DR.faraMic();const sc=SCENE[S.sc],cine=echipe()?[1,0]:[S.rol];
  if(scAcum!==S.sc){scAcum=S.sc;$('scena').innerHTML=`${sc.cer}${sc.sosire}${cine.map(i=>`<g class="conc" id="c${i}" style="transform:translate(${poz(i)}px,${sc.y[echipe()?i:0]}px)"><g class="act">${sc.car(i)}</g></g>`).join('')}`;$('scena').classList.remove('nou');void $('scena').getBoundingClientRect();$('scena').classList.add('nou')}
  cine.forEach(i=>{$('c'+i).style.transform=`translate(${poz(i)}px,${sc.y[echipe()?i:0]}px)`})}
const misca=(i,c)=>{if(S?.imp&&S.mod!=='invat')return DR.misca(i,c);const e=$('c'+i)?.firstElementChild;if(!e)return;e.classList.remove('hai','sup');void e.getBoundingClientRect();e.classList.add(c);setTimeout(()=>e.classList.remove(c),1700)};
$('scena').onclick=e=>{const g=e.target.closest('.conc');if(g){misca(+g.id[1],'hai');[700,900,1150].forEach((f,i)=>nota(f,i*.07,.1,.08));stropi(e.clientX,e.clientY,8,44,0)}};
const sec=()=>Math.ceil(Math.max(0,S.rest)/1000);
function scor(){if(S.mod==='invat')return;const h=$('scor');
  h.classList.toggle('lup',!!S.imp);if(S.imp)h.innerHTML=DR.tablou(S.L,`<div class="drand" style="${CUL[S.turn]}">${capt(S.turn)}<b>${S.turn?'Părintele':'Copilul'}</b></div>`);
  else if(echipe())h.innerHTML=[0,1].map(i=>`<div class="ech ${i===S.turn?'on':''}" id="e${i}">${capt(i)}<b>${S.s[i]}<small> / ${S.t}</small></b></div>`).join('');
  else h.innerHTML=`<div class="ech on" id="e${S.rol}">${capt(S.rol)}<b>${S.s[S.rol]}</b></div>`+(S.mod==='solo'?`<div class="ech inimi" role="img" aria-label="Vieți rămase: ${S.vieti}">${[0,1,2].map(i=>`<svg viewBox="0 0 40 38" class="${i<S.vieti?'':'dus'} ${i===S.vieti&&S.a&&!S.a.ok?'acum':''}">${INIMA}</svg>`).join('')}</div>`:`<div class="ech ceas ${sec()<=10?'grab':''}" id="ceas"><b>${sec()}</b></div>`)}

// ---- cronometrul: în Solo dă punctele, la Fulger numără minutul; la copii stă cât se citește întrebarea ----
const bara=()=>{const b=$('timp');if(S.mod==='invat')return stelute();const e=echipe(),f=S.mod==='fulger'?S.rest/ceas:1-S.el/(e?TVS:TMP[S.turn]);b.firstElementChild.style.transform=`scaleX(${Math.max(.02,Math.min(1,f))})`;b.lastElementChild.textContent=S.mod==='fulger'?'':e?(S.a?'':Math.max(0,Math.ceil((TVS-S.el)/1000))):'+'+(S.a?S.a.p:puncte());b.classList.toggle('mic',f<.35)};
const bate=t=>{if(!merge)return;const dt=Math.min(250,t-(ultim||t));ultim=t;S.el+=dt;
  if(S.mod==='fulger'){const x=sec();S.rest-=dt;const y=sec();if(x!==y){const c=$('ceas');c.firstElementChild.textContent=y;c.classList.toggle('grab',y<=10);if(y<=5&&y>0)nota(880,0,.08,.08,'sine')}if(S.rest<=0)return sfarsit()}
  if(S.mod==='invat'&&S.el>=20000)return esec();if(echipe()){const x=Math.ceil((TVS-S.el)/1000);if(x!==S.sc0&&x<=3&&x>0)nota(880,0,.08,.08,'sine');S.sc0=x;if(S.el>=TVS){bara();opr();if(S.mod==='duel')gata(false,null,true);return}}bara();cere=requestAnimationFrame(bate)};
let rabd;const porn=()=>{clearTimeout(rabd);if(merge||!S||S.a||$('joc').hidden)return;citit(true);merge=true;ultim=0;cere=requestAnimationFrame(bate)},opr=()=>{clearTimeout(rabd);merge=false;cancelAnimationFrame(cere)};
let liber=false;const citit=x=>{liber=x;$('op').classList.toggle('ascult',!x);$('ok').classList.toggle('ascult',!x);$('timp').classList.toggle('stat',!x);$('stele')?.classList.toggle('stat',!x);$('ceas')?.classList.toggle('stat',!x);if(S?.mod==='invat'&&!S.a)stelute()};
// Ce se citește la întrebarea curentă: [text, element de luminat]
const deCitit=()=>{const q=cur(),l=[[q[2]]];if(q[0]==='t')l.push(['Adevărat','[data-i="1"]'],['Fals','[data-i="0"]']);
  else if(q[0]==='p')q[3].forEach((x,i)=>l.push([gol(x[0]),`[data-l="${i}"]`],[gol(q[3][S.ord[i]][1]),`[data-r="${S.ord[i]}"]`]));
  else S.ord.forEach(i=>l.push([gol(lista(q)[i]),`[data-i="${i}"]`]));return l};
const areVoce=()=>!!unde(cur()[2],pachet(ref()))||!!vocea();
// Fără voce, ceasul așteaptă cât i-ar lua cuiva să citească singur întrebarea și variantele.
const rabdare=()=>{citit(false);const n=deCitit().map(x=>x[0]).join(' ').length;rabd=setTimeout(porn,Math.min(S.turn?5000:8000,700+n*(S.turn?30:65)))};
const citeste=()=>{opr();citit(false);const L=deCitit();
  // La părinți, ceasul pornește după întrebare și pot răspunde imediat; variantele se citesc mai departe, pentru toată lumea.
  if(S.turn){let p=0;const o=()=>{if(!p){p=1;porn()}};L[1][2]=o;spune(L,pachet(ref()),o)}else spune(L,pachet(ref()),porn);$('zi').classList.add('on')};

// ---- desenarea întrebării ----
const CP=['#26a052','#9450e6','#c77700'],eti=s=>{const [e,b]=parti(s);return `${e?`<i>${e}</i>`:''}<span>${b}</span>`};
function deseneaza(liniste){
  const q=cur(),t=q[0],L=t==='t'?[]:lista(q),g=S.a,d=S.d;scena();scor();
  $('q').textContent=q[2];$('poza').hidden=!q[5];$('poza').textContent=q[5]||'';$('poza').classList.toggle('sir',t==='c');
  const poze=t!=='t'&&t!=='p'&&L.every(x=>parti(x)[0]);let c='',h='';const st=g?'aria-disabled="true"':'';
  if(t==='t'){c='af';h=[[1,BIFA+'Adevărat'],[0,IXS+'Fals']].map(([v,x])=>`<button class="o ${g?(!!v===q[3]?'da':d[0]===v?'rau':''):''}" data-i="${v}" ${st}>${x}</button>`).join('')}
  else if(t==='p'){c='per';h=q[3].map((x,i)=>{const r=S.ord[i],a=d.indexOf(i),b=d.indexOf(r);return `<button class="o ${a>=0?'leg2':alesP===i?'ales':''}" style="--k:${CP[a]}" data-l="${i}" ${st}>${eti(x[0])}${a>=0?`<em>${a+1}</em>`:''}</button><button class="o ${b>=0?'leg2':''}" style="--k:${CP[b]}" data-r="${r}" ${st}>${eti(q[3][r][1])}${b>=0?`<em>${b+1}</em>`:''}</button>`}).join('')}
  else{const nc=t==='m'?q[3][0].length:0;c=t==='o'?'ord':t==='m'||(poze&&L.length===4)?'grila':poze?'':S.turn?'txt':'';
    h=S.ord.map(i=>{const a=d.indexOf(i);let k=a>=0&&!g?'ales':'';if(g)k=t==='c'?(i===0?'da':a>=0?'rau':''):t==='m'?(i<nc?'da':a>=0?'rau':''):(a===i?'da':'rau');
      const em=t==='o'?(g?i+1:a>=0?a+1:''):t==='m'?(a>=0?'✓':''):null;
      return `<button class="o ${k} ${/^-?[\d,./]+$/.test(L[i])?'nr':''} ${em===''?'gol':''}" data-i="${i}" ${t==='c'?'':`aria-pressed="${a>=0}"`} ${st}>${eti(L[i])}${em===null?'':`<em>${em}</em>`}</button>`}).join('')}
  $('op').className=c+(g?' gata':'');$('op').innerHTML=h;
  if(liniste&&!g)$('op').querySelectorAll('.o').forEach(e=>{e.style.animation='none'});
  $('ok').hidden=!!g||(t!=='o'&&t!=='m');$('ok').classList.toggle('inca',t==='o'?d.length<L.length:!d.length);
  const inv=S.mod==='invat';$('joc').classList.toggle('inv',inv);$('foaie').hidden=!g||S.mod==='fulger'||inv;
  if(g&&S.mod!=='fulger'&&!inv){const f=$('foaie').querySelector('svg');f.innerHTML=ursulet(S.turn);f.setAttribute('class',g.ok?'':'sup');
    $('titlu').innerHTML=g.ok?`${g.laud}${S.mod==='solo'?` <b>+${g.p}</b>`:''}`:`${g.timp?'A trecut timpul!':'Aproape!'} ${raspuns(q)?`Răspunsul:<br>${raspuns(q)}`:''}`;$('titlu').style.fontSize=g.ok?'':'20px';$('expl').textContent=q[4];$('expl').hidden=true;$('stiai').hidden=false;$('stiai').setAttribute('aria-expanded','false');
    const m=$('mai'),e2=echipe(),n=e2?1-S.turn:S.turn;m.style.cssText=S.imp?(g.ok?CUL[S.turn]:'--c:#e2413c;--d:#b52824'):CUL[n];m.innerHTML=S.mod==='solo'&&!S.vieti?'Vezi rezultatul':S.imp?(!g.ok?'Atacă dragonul!':S.mod==='retea'&&S.turn!==S.rol?`${capt(S.turn)}Alege contraatacul…`:ICN.sabie+'Oprește dragonul!'):e2&&S.s[S.turn]>=S.t?'Vezi câștigătorul':`${capt(n)}${e2?(n?'Urmează părinții':'Urmează copiii'):'Următoarea întrebare'}`}
  bara()}
const corecte=q=>q[0]==='t'?[q[3]?'Adevărat':'Fals']:q[0]==='c'?[q[3][0]]:q[0]==='m'?q[3][0]:q[0]==='o'?q[3]:[];
const raspuns=q=>corecte(q).join(q[0]==='o'?' → ':', ');
function arata(ce){['start','joc','lobby','final','categ','harta','profil','edit','mic'].forEach(i=>$(i).hidden=i!==ce);if(ce!=='joc')$('foaie').hidden=true;$('val').hidden=true;$('rezn').hidden=true;if(DR.deschisa())DR.inchide()}
function intreaba(){opr();alesP=null;arata('joc');deseneaza();if(scrollY>0)scrollTo({top:0,behavior:calm.matches||S.mod==='fulger'?'auto':'smooth'});$('q').focus({preventScroll:true});
  if(S.mod!=='retea')adu(S.q[S.turn].slice(0,3).concat(S.q[1-S.turn]?.[0]||[]));if(S.a)return;$('zi').hidden=!areVoce();if(pref.voce&&!$('zi').hidden&&(S.mod!=='retea'||S.vorb))citeste();else{taci();if(S.mod==='retea'){citit(false);rabd=setTimeout(porn,S.cit)}else rabdare()}}
const LAUDE=['Bravo!','Super!','Uau! Ai ghicit!','Ura! Ai reușit!','Exact! Ești grozav!','Foarte bine!'],BLAND=['Aproape!','Nu-i nimic!','Mai încercăm!'];
function gata(ok,el,timp){const r=(el||$('op')).getBoundingClientRect(),k=S.turn,q=cur(),f=S.mod==='fulger',p=!ok?0:S.mod==='solo'?puncte():f?100:1,laud=rand(LAUDE),fel=ref();opr();taci();
  {const z=prof(S.pid[S.turn]).vaz,k=semn(q);z[k]=(z[k]||0)+1;tine()}
  S.a={ok,p,laud,timp};S.tot++;if(ok)S.stiute[fel]=1;if(f)S.lista.push([fel,ok]);if(ok)S.bune++;else if(S.mod==='solo')S.vieti--;if(S.imp&&S.mod==='duel')LUPTA.raspuns(S.L,ok,S.el<RAPID);
  S.s[k]+=p;
  salv();deseneaza();misca(k,ok?'hai':'sup');ok?sunet.da():sunet.nu();
  if(ok)stropi(r.left+r.width/2,r.top+r.height/2,f?16:30,150);
  if(f){setTimeout(()=>{if(S?.a&&S.mod==='fulger'){urm()}},ok?420:950);return}
  if(gataD(k))return void setTimeout(()=>{if(S?.a&&gataD(k))sfarsit()},2200);
  if(pref.voce)setTimeout(()=>{if(S?.a&&ref()===fel&&!$('joc').hidden)spune([[ok?laud:rand(BLAND)],...(ok?[]:[['Răspunsul corect este:'],...corecte(q).map(x=>[gol(x)])]),...(S.mod==='duel'&&!S.imp?[[k?'E rândul copiilor!':'E rândul părinților!']]:[])],pachet(fel))},600)}
const gataD=k=>(S.mod==='duel'||S.imp)&&(S.imp?LUPTA.gata(S.L):S.s[k]>=S.t);
// Lupta pe un singur ecran: răspuns bun, alegeți atacul; răspuns greșit, atacă dragonul
const RAPID=4000,runda=()=>{const L0={...S.L},dupa=ev=>{salv();DR.joaca(L0,ev,()=>{if(!S?.imp)return;DR.inchide();gataD(0)?sfarsit():urm()})};if(S.a.ok)DR.alege(S.L,S.turn,k=>dupa(LUPTA.atac(S.L,k,S.turn)));else dupa(LUPTA.gresit(S.L))};
function urm(){const c=S.q[S.turn],x=c.shift();if(!S.a.ok&&S.mod!=='fulger')c.splice(Math.min(c.length,12),0,x);if(S.mod==='duel')S.turn=1-S.turn;
  // coada s-a golit: a răspuns corect la toate întrebările vârstei lui, deci jocul se încheie
  if(!S.q[S.turn].length)return sfarsit(S.mod==='duel'?+(S.s[1]>S.s[0]):undefined);pregat();salv();intreaba();if(S.mod==='duel')misca(S.turn,'hai')}
// Butonul „Știai că?” arată curiozitatea și o citește
const curios=(b,p,tx,pk)=>{if(b.getAttribute('aria-expanded')!=='true'){b.setAttribute('aria-expanded','true');p.hidden=false}sunet.tap();if(pref.voce)spune([['Știai că?'],[tx]],pk)};
$('stiai').onclick=()=>curios($('stiai'),$('expl'),cur()[4],pachet(ref()));
$('mai').onclick=()=>{if(S.imp){if(S.mod==='duel')return runda();if(S.a.ok)return S.turn===S.rol?DR.alege(S.L,S.turn,k=>R.trimite({t:'atac',n:S.n,k})):anim($('mai'),'bate .35s 2')}if(S.mod==='retea')return R.trimite({t:'urm',n:S.n});if((S.mod==='solo'&&!S.vieti)||gataD(S.turn))return sfarsit();urm()};

// ---- finalul ----
const COR='<path d="M28-2L24-28L39-15L50-33L61-15L76-28L72-2Z" fill="#ff9d3d" stroke="#c96a10" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="-10" r="4" fill="#ff5d5d"/>';
let ultimul=null;
function sfarsit(cast){opr();taci();const m=S.mod,e=echipe(),c=e?cast??(S.s[0]>=S.t?0:1):S.rol,v=S.v[S.rol];let rec=false,zi,zi1;arata('final');
  $('camp').innerHTML=`<svg viewBox="-24 -66 148 184" aria-hidden="true"><g transform="translate(0 -34)"><g class="puls">${COR}</g></g><g class="contur">${ursulet(c)}</g>${ursulet(c)}</svg>`;$('lista').innerHTML='';
  if(S.imp){const w=S.L.hp<=0,L=S.L;$('camp').innerHTML=`<div class="trei">${tot(ACUM[0])}<svg class="dr ${w?'vesel':''}" viewBox="-6 -24 236 256" aria-hidden="true"><g class="contur">${DRAGON(LUPTA.faza(L.hp))}</g>${DRAGON(LUPTA.faza(L.hp))}</svg>${tot(ACUM[1])}</div>`;$('cine').textContent=w?'Ați învins dragonul!':'Dragonul a scăpat!';$('rez').innerHTML=`${w?'De azi este prietenul vostru.':`I-au mai rămas ${L.hp} HP. Mai încercați o dată!`}<br>Copilul: ${L.dm[0]} HP, părintele: ${L.dm[1]} HP<br>Cele mai multe răspunsuri bune la rând: ${L.bun}`;zi=w?'Ați învins dragonul!':ZUI.scapat;zi1=w?ZUI.prieten:'Mai încercați o dată!'}
  else if(e){$('cine').textContent=c?'Au câștigat părinții!':'Au câștigat copiii!';$('rez').textContent=`Copii ${S.s[0]}, părinți ${S.s[1]}`;zi=c?'Au câștigat părinții! Felicitări!':'Au câștigat copiii! Felicitări!'}
  else{const k=m+(S.rol?'p':'c'),R0=prof(S.pid[S.rol]).rec,b=R0[k]||0,p=S.s[S.rol];rec=p>b;if(rec){R0[k]=p;tine()}$('cine').textContent=m==='fulger'?'Timpul a expirat!':'Ai jucat foarte bine!';$('rez').innerHTML=`<b>${p} puncte</b>${S.bune} ${S.bune===1?'răspuns bun':'răspunsuri bune'} din ${S.tot}<br>${rec?'Este un nou record!':`Recordul tău: ${b} puncte`}`;zi=m==='fulger'?'Gata! Timpul a expirat!':'Jocul s-a terminat! Ai jucat foarte bine!'}
  if(m==='fulger')$('lista').innerHTML=S.lista.map(([id,ok])=>{const q=G(id);return q?`<details><summary>${ok?'✓':'✗'} ${esc(q[2])}</summary><p><b>${esc(raspuns(q))}</b></p><p>Știai că? ${esc(q[4])}</p></details>`:''}).join('');
  if(m==='retea')$('lista').innerHTML=[...R.juc].sort((a,b)=>(R.pct[b.id]||0)-(R.pct[a.id]||0)).map(j=>`<div><span>${fata(chip(j))}${esc(j.nume)}</span><b>${R.pct[j.id]||0}</b></div>`).join('');
  const zi2=[[zi],...(zi1?[[zi1]]:[]),...(!e&&S.bune&&S.bune<=60?[[buneV(S.bune)]]:[]),...(rec?[[ZUI.record]]:[])];$('iar').textContent=m==='retea'?(R.imp?'Încă o dată':'Revanșă'):'Joacă din nou';scrollTo(0,0);sunet.fin();(e||rec||S.bune>4?[0,500,1000]:[0]).forEach((d,i)=>setTimeout(()=>stropi(innerWidth*(.25+i*.25),innerHeight*.35,34,170),d));
  if(pref.voce)setTimeout(()=>{if(!$('final').hidden)spune(zi2,'comun')},1100);ultimul={imp:S.imp,mod:m,rol:S.rol,cine:S.pid.map(prof),t:S.t};S=null;salv()}
$('iar').onclick=()=>{const u=ultimul;if(!u)return acasa();if(u.mod==='retea')return revansa();u.imp?pornImp(u.cine):porneste(u.mod,u.rol,u.cine,u.t)};
$('meniu').onclick=()=>acasa();
function porneste(mod,rol,cine,t){nou(mod,rol,cine,mod==='duel'?{t}:{});intreaba()}

// ---- răspunsurile prin apăsare ----
const raspund=(ok,el)=>{if(S.mod!=='retea')return gata(ok,el);opr();taci();S.dus=true;$('op').classList.add('ascult');R.trimite({t:'r',n:S.n,ok,d:S.d,el:S.el})};
const anim=(e,a)=>{e.style.animation='none';void e.offsetWidth;e.style.animation=a};
const ascultati=()=>{sunet.nu();anim($('zi').hidden?$('q'):$('zi'),'bate .35s 2')};
$('op').onclick=e=>{const b=e.target.closest('button');if(!b||S.a)return;if(S.mod==='retea'&&S.turn!==S.rol)return nuAcum();if(!liber)return ascultati();const q=cur(),t=q[0],i=+b.dataset.i;
  if(S.mod==='invat')return raspInv(t==='c'?i===0:!!i===q[3],i,b);
  if(t==='c'){S.d=[i];raspund(i===0,b)}
  else if(t==='t'){S.d=[i];raspund(!!i===q[3],b)}
  else if(t==='p'){taci();porn();const l=b.dataset.l,r=b.dataset.r;
    if(l!==undefined){if(!S.d.includes(+l))alesP=+l;deseneaza(1)}
    else if(alesP===null){if(!S.d.includes(+r)){anim(b,'bate .4s');document.querySelectorAll('[data-l]:not(.leg2)').forEach(x=>anim(x,'bate .4s 2'))}}
    else if(alesP===+r){S.d.push(+r);alesP=null;nota(780,0,.15);if(S.d.length===q[3].length)raspund(S.gr<3);else{salv();deseneaza(1)}}
    else if(!S.d.includes(+r)){S.gr++;sunet.nu();bara();anim(b,'nu .45s')}}
  else{taci();porn();S.d=S.d.includes(i)?S.d.filter(x=>x!==i):[...S.d,i];salv();deseneaza(1);const x=$('op').querySelector(`[data-i="${i}"]`);x.style.animation='pop .3s';x.focus({preventScroll:true})}};
$('ok').onclick=()=>{if(!liber)return S.mod==='retea'&&S.turn!==S.rol?nuAcum():ascultati();const q=cur(),d=S.d,n=q[0]==='o'?q[3].length:1;if(d.length<n)return $('op').querySelectorAll('.o:not(.ales)').forEach(e=>anim(e,'bate .4s 2'));
  raspund(q[0]==='o'?d.every((x,i)=>x===i):d.length===q[3][0].length&&d.every(x=>x<q[3][0].length))};
$('zi').onclick=()=>{if($('zi').classList.contains('on'))return;if(!S.a&&!S.dus)citeste()};
const comut=()=>['voce','muz','fx'].forEach(i=>[$(i),document.querySelector(`[data-c="${i}"]`)].forEach(b=>b?.setAttribute('aria-pressed',pref[i])));
const schimba=i=>{pref[i]=!pref[i];if(i==='voce'&&!pref.voce&&S&&!S.a&&!liber&&!$('joc').hidden){taci();rabdare()}if(i==='muz')muzica();tine();comut()};
['voce','muz','fx'].forEach(i=>{$(i).innerHTML=ICN[i];$(i).onclick=()=>schimba(i)});comut();

// ---- meniul ----
let vNoua=false;const inMeniu=()=>!$('start').hidden&&$('val').hidden;window.versiuneNoua=()=>{vNoua=true;if(inMeniu())KidsLAN.aplica()};
function acasa(){if(vNoua&&!R.cod){salv();return KidsLAN.aplica()}if(S?.mod==='retea'||R.cod)pleaca();if(S?.mod==='invat'||S?.mod==='fulger')S=null;if(S?.a&&S.mod!=='retea'&&!(S.mod==='solo'&&!S.vieti)&&!(S.mod==='duel'&&(gataD(0)||gataD(1)))&&S.q[S.turn].length>1){const c=S.q[S.turn],x=c.shift();if(!S.a.ok)c.splice(Math.min(c.length,12),0,x);if(S.mod==='duel')S.turn=1-S.turn;pregat();salv()}opr();taci();puneMeniu();arata('start');$('start').innerHTML=meniuHTML(activ());legMeniu();$('continua').hidden=!S;$('continua').style.cssText=VERDE;scrollTo(0,0)}
const iesire=()=>S?.mod==='invat'?drumul(S.cat):S?.mod==='retea'?pop('Ieși din joc?',`<button class="mare" id="da" style="${CUL[0]}">Da, ies din cameră</button><button class="mare" id="ram" style="${VERDE}">Rămân în joc</button>`,()=>{$('da').onclick=()=>acasa();$('ram').onclick=inchide}):acasa();
$('acasa').hidden=true;$('xjoc').onclick=iesire;
// Butonul „înapoi” al telefonului: închide ce e deasupra sau merge un ecran în urmă. Întoarce false doar din meniu.
window.inapoi=()=>{const v=i=>!$(i).hidden;if(!$('val').hidden){inchide();return true}if(v('arena')){iesire();return true}if(v('rezn')){$('r2').click();return true}if(v('start'))return false;if(v('joc')){iesire();return true}const b=['categ','harta','profil','edit'].find(v);if(b){$(b).querySelector('.inap').click();return true}if(v('mic')){MICI.inapoi();return true}if(v('lobby')){$('iesi').click();return true}acasa();return true};
function legMeniu(){comut();$('start').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>schimba(b.dataset.c));
$('continua').onclick=()=>{scAcum=-1;pune(...(S.mod==='duel'?S.pid.map(prof):[prof(S.pid[S.rol])]));if(S.mod==='solo'&&!S.vieti||S.mod==='duel'&&(gataD(0)||gataD(1)))sfarsit();else intreaba()};
$('erou').onclick=e=>{const g=e.target.closest('[data-u]');if(!g)return;const a=g.firstElementChild;a.classList.remove('hai');void a.getBoundingClientRect();a.classList.add('hai');setTimeout(()=>a.classList.remove('hai'),1600);[700,900,1150].forEach((f,i)=>nota(f,i*.07,.1,.08));stropi(e.clientX,e.clientY,12,60,0)};
$('insigna').onclick=()=>profiluri();
$('start').querySelectorAll('.tab').forEach(b=>b.onclick=()=>{const m=b.dataset.mod;m==='versus'?popVersus():m==='impreuna'?popCum('Lupta cu dragonul',true,popImp):popCine(m)})}

// ---- ferestrele ----
const inchide=()=>{if(!$('val').hidden&&$('joc').hidden)taci();$('val').hidden=true};
const pop=(tit,h,f)=>{$('pop').innerHTML=`<header><h2 id="ptit">${tit}</h2><button class="x" aria-label="Închide">${ICN.x}</button></header>${h}`;$('pop').querySelector('.x').onclick=inchide;$('val').hidden=false;f?.()};
$('val').onclick=e=>{if(e.target===$('val'))inchide()};addEventListener('keydown',e=>{if(e.key==='Escape')inchide()});
// Alegerea jucătorului: cartonașe cu profilurile de pe telefon. rol = null arată pe toată lumea.
const chip=j=>({per:PERSONAJE[j.per]?j.per:0,rol:j.rol?1:0,sex:j.sex?1:0});
const lista0=(rol,ales)=>`<div class="lp" ${rol===null?'':`data-r="${rol}"`}>${pref.prof.filter(p=>rol===null||p.rol===rol).map(p=>`<button data-id="${p.id}" aria-pressed="${p.id===ales}">${fata(p)}<b>${esc(p.nume)}</b><small>${p.v} ani</small></button>`).join('')}<button class="plus" data-nou="${rol??''}"><i>+</i><b>${rol===null?'Jucător nou':rol?'Părinte nou':'Copil nou'}</b></button></div>`;
const legLista=(f,inapoi)=>$('pop').querySelectorAll('.lp button').forEach(b=>b.onclick=()=>{if(b.dataset.nou!==undefined)return editor(null,b.dataset.nou===''?null:+b.dataset.nou,inapoi);f(prof(b.dataset.id),b)});
const TITM={bucatarie:'Bucătăria mea',doctor:'Doctorul de jucării',gradina:'Grădina mea',solo:'Joc Solo',fulger:'Fulger',invat:'Drumul stelelor',memorie:'Memorie',sunete:'Ghicește sunetul',simte:'Ce simte?',litere:'Primele litere',provocare:'Provocarea zilei',detectiv:'Detectivul',lume:'În jurul lumii',magazin:'Magazinul',silabe:'Trenul silabelor',diferente:'Găsește diferențele'};
function popCine(mod){if(!pref.prof.length)return editor(null,null,()=>popCine(mod));const go=p=>{pref.act=p.id;tine();mod==='invat'?categorii():MICI.NUME[mod]?(puneMeniu(),MICI.porneste(mod)):porneste(mod,p.rol,[p.rol?OASP[0]:p,p.rol?p:OASP[1]])};
  pop(`${TITM[mod]}: cine joacă?`,`${lista0(null,pref.act)}${mod==='fulger'?'<p class="ajut">Ceasul stă pe loc cât timp se citesc întrebarea și variantele.</p>':''}`);legLista(go,()=>popCine(mod));zui(punctV(TITM[mod]),ZUI.cine)}
// Citește replicile din voce-date.js: titluri, ferestre, finaluri.
function zui(...L){if(pref.voce)spune(L.map(x=>Array.isArray(x)?x:[x]),'u')}
const LUNG=()=>`<div id="lung" role="group" aria-label="Câte răspunsuri bune trebuie">${[10,20,30].map(t=>`<button data-t="${t}" aria-pressed="${pref.t===t}">${t}<small>răspunsuri</small></button>`).join('')}</div>`;
const legLung=f=>{$('lung').onclick=e=>{const b=e.target.closest('button');if(!b)return;pref.t=+b.dataset.t;tine();$('lung').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));f?.()}};
const duelCu=[null,null];
const pornImp=L=>{nou('duel',0,L,{t:0,imp:1,L:LUPTA.nou(L[0].v)});intreaba()};
const popImp=()=>popDuel(1);
function popDuel(imp){imp=imp===1;[0,1].forEach(i=>{if(!pref.prof.some(p=>p.id===duelCu[i]&&p.rol===i))duelCu[i]=primul(i).id});
  pop(imp?'Lupta cu dragonul':'Pe același ecran',`${imp?'<p class="ajut">Răspundeți corect ca să atacați dragonul. Uitați-vă ce face dragonul și alegeți cu ce îl opriți.</p>':LUNG()}<h3>Copilul</h3>${lista0(0,duelCu[0])}<h3>Părintele</h3>${lista0(1,duelCu[1])}<button class="mare" id="da" style="${VERDE}">Joacă</button>`);if(!imp){legLung();zui(ZUI.cate,ZUI.jucatori)}else if(pref.voce)spune([['Răspundeți corect ca să atacați dragonul!']],'d');
  legLista((p,b)=>{duelCu[p.rol]=p.id;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))},imp?popImp:popDuel);
  $('da').onclick=()=>{const L=duelCu.map(prof),lip=L.findIndex((p,i)=>!pref.prof.includes(p)||p.rol!==i);if(lip>=0)return anim($('pop').querySelector(`.lp[data-r="${lip}"] .plus`),'bate .4s 3');imp?pornImp(L):porneste('duel',0,L,pref.t)}}

// ---- pagina de profil ----
function profiluri(){opr();taci();arata('profil');const L=pref.prof;
  $('profil').innerHTML=`<div class="tt"><button class="inap" aria-label="Înapoi la meniu">${ICN.inapoi}</button><h1>Jucătorii</h1></div>${L.length?'':'<p class="gol0">Fă primul profil și alege-ți personajul.</p>'}<div class="gp">${L.map(p=>`<div class="fp ${p===activ()?'on':''}"><button class="al" data-id="${p.id}" aria-label="Alege jucătorul ${esc(p.nume)}">${tot(p)}<b>${esc(p.nume)}</b><small>${p.v} ani</small></button><button class="mod2" data-ed="${p.id}">Modifică</button></div>`).join('')}<button class="fp plus"><i>+</i><b>Jucător nou</b></button></div>`;
  const e=$('profil');e.querySelector('.inap').onclick=()=>acasa();e.querySelectorAll('.al').forEach(b=>b.onclick=()=>{pref.act=b.dataset.id;tine();profiluri();anim(e.querySelector('.fp.on .al svg'),'hai .5s 2')});
  e.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>editor(prof(b.dataset.ed),null,profiluri));e.querySelector('.plus').onclick=()=>editor(null,null,profiluri);scrollTo(0,0);if(L.length)zui(ZUI.jucatori)}
const LIMV=[[3,14],[18,99]];
function editor(p,rol,inapoi){const r0=rol??0,E=p?{...p}:{id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),nume:'',rol:r0,sex:1,per:Math.floor(Math.random()*PERSONAJE.length),v:r0?33:6,vaz:{},rec:{},inv:{}};let sterg=0;arata('edit');
  const e=$('edit'),apas=(k,v)=>e.querySelectorAll(`[data-${k}]`).forEach(b=>b.setAttribute('aria-pressed',+b.dataset[k]===v)),des=x=>{
    e.querySelector('.mare0').innerHTML=tot(E);if(x)anim(e.querySelector('.mare0 svg'),'pop .45s');apas('rol',E.rol);apas('sex',E.sex);
    e.querySelectorAll('[data-sex]').forEach(b=>{b.textContent=(E.rol?['Tată','Mamă']:['Băiat','Fetiță'])[+b.dataset.sex]});$('evr').textContent=E.v;
    e.querySelector('.gc').innerHTML=PERSONAJE.map((n,i)=>`<button data-per="${i}">${fata({per:i,rol:E.rol,sex:E.sex})}<b>${n}</b></button>`).join('');apas('per',E.per);
    e.querySelectorAll('[data-per]').forEach(b=>b.onclick=()=>{E.per=+b.dataset.per;des(1)})};
  e.innerHTML=`<div class="tt"><button class="inap" aria-label="Înapoi">${ICN.inapoi}</button><h1>${p?'Modifică profilul':'Profil nou'}</h1></div><div class="mare0"></div><div class="fe">${rol==null?'<div class="seg"><button data-rol="0">Copil</button><button data-rol="1">Părinte</button></div>':''}<div class="seg"><button data-sex="1"></button><button data-sex="0"></button></div><label class="cmp">Cum te cheamă?<input id="nume" maxlength="16" autocomplete="off" value="${esc(E.nume)}"></label><p class="er" id="er" aria-live="polite"></p><div class="pas2"><span>Câți ani ai?</span><div><button data-p="-1" aria-label="Mai puțin">−</button><b id="evr" aria-live="polite"></b><button data-p="1" aria-label="Mai mult">+</button></div></div><h3>Alege-ți personajul</h3><div class="gc"></div></div><div class="jos3"><button class="mare" id="gataP" style="${VERDE}">Salvează</button></div>${p?'<button class="sterge" id="sterg">Șterge profilul</button>':''}`;des();
  e.querySelectorAll('[data-rol]').forEach(b=>b.onclick=()=>{const k=+b.dataset.rol;if(k!==E.rol){E.rol=k;E.v=k?33:6}des(1)});e.querySelectorAll('[data-sex]').forEach(b=>b.onclick=()=>{E.sex=+b.dataset.sex;des(1)});
  e.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const [a,z]=LIMV[E.rol];E.v=Math.max(a,Math.min(z,E.v+ +b.dataset.p));$('evr').textContent=E.v});
  $('nume').oninput=()=>{$('er').textContent=''};e.querySelector('.inap').onclick=()=>inapoi===profiluri?profiluri():acasa();
  $('gataP').onclick=()=>{E.nume=$('nume').value.trim();if(!E.nume){$('er').textContent='Scrie întâi un nume.';$('nume').focus();return}const i=pref.prof.findIndex(x=>x.id===E.id);if(i<0){pref.prof.push(E);duelCu[E.rol]=E.id}else pref.prof[i]=E;pref.act=E.id;tine();sunet.da();if(inapoi===profiluri)profiluri();else{acasa();inapoi?.()}};
  if(p)$('sterg').onclick=()=>{if(!sterg){sterg=1;$('sterg').textContent='Sigur? Se pierd și stelele. Apasă din nou';return}pref.prof=pref.prof.filter(x=>x.id!==p.id);if(pref.act===p.id)pref.act=pref.prof[0]?.id??null;if(S?.pid.includes(p.id)){S=null;salv()}tine();profiluri()};
  scrollTo(0,0)}

const BEC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2A7 7 0 0 0 8 14.700V17H16V14.700A7 7 0 0 0 12 2Z" fill="#ffd23f" stroke="#39305c" stroke-width="1.600"/><path d="M9 20H15M10 22.500H14" stroke="#39305c" stroke-width="1.800" stroke-linecap="round"/></svg>';
// Rândul „Știai că?”: becul în căsuța lui, titlul și semnul că se deschide. Același peste tot; textul (.stbt) se deschide lipit sub el.
const STIAI=`<i>${BEC}</i><span>Știai că?</span><svg class="sg" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9L12 16L19 9" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="df" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9H8L14 4V20L8 15H3Z" fill="currentColor"/><path d="M17.500 8Q20.500 12 17.500 16" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>`;
$('stiai').innerHTML=STIAI;
// ---- Învățăm: categorii, drumul cu niveluri, stele după timp ----
// Un nivel e o întrebare. Întrebările se aleg după vârstă și merg de la ușor la greu; pentru aceeași vârstă, drumul rămâne același.
const nivele=cat=>{const n=nivelul(activ().v),L=[];for(const l of [1,2,3,4])GRUP['c'+l].forEach(id=>{const q=G(id);if(CATEG[cat].cat.includes(q[1])&&'ct'.includes(q[0]))L.push([id,l,Math.abs(l-n)*10+(l>n?1:0),semn(q)])});L.sort((a,b)=>a[2]-b[2]||(a[3]<b[3]?-1:1));return L.slice(0,NIV).sort((a,b)=>a[1]-b[1]||(a[3]<b[3]?-1:1)).map(x=>x[0])};
const cheie=cat=>cat+nivelul(activ().v),stl=cat=>activ().inv[cheie(cat)]??=[],suma3=cat=>stl(cat).reduce((a,b)=>a+(b||0),0);
const STEA='M0-10L3-3.500L10-3L4.500 1.500L6.500 8.500L0 4.500L-6.500 8.500L-4.500 1.500L-10-3L-3-3.500Z';
const stea=(on,x='')=>`<svg viewBox="-12 -12 24 24" ${x} aria-hidden="true"><path d="${STEA}" fill="${on?'#ffd23f':'#39305c2b'}" stroke="${on?'#e0a010':'none'}" stroke-width="1.200" stroke-linejoin="round"/></svg>`;
const laCateg=()=>{S=null;categorii()};
function categorii(){opr();taci();arata('categ');$('categ').innerHTML=`<div class="tt"><button class="inap" aria-label="Înapoi la meniu">${ICN.inapoi}</button><h1>Ce învățăm azi?</h1></div><button class="cineinv" id="cineinv">${fata(activ())}<b>${esc(activ().nume)}</b><span>Schimbă</span></button><div class="gr">${Object.entries(CATEG).map(([k,t])=>`<button data-cat="${k}" style="--c:${t.c};--d:${t.d}"><em>${t.e}</em>${t.n}<small>${stea(1)}<span data-s="${k}">${suma3(k)}</span></small></button>`).join('')}</div><svg class="urs2" viewBox="0 0 390 120" aria-hidden="true"><path d="M0 60Q110 20 210 50T390 40V120H0Z" fill="#8fe07a"/><g transform="translate(150 28) scale(.8)">${desen(activ())}</g><text x="318" y="82" font-size="52" text-anchor="middle">📚</text></svg>`;
  $('categ').querySelector('.inap').onclick=()=>acasa();$('categ').querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{drumul(b.dataset.cat);zui(punctV(CATEG[b.dataset.cat].n),ZUI.drum)});
  $('cineinv').onclick=()=>popCine('invat');scrollTo(0,0);zui(ZUI.azi,...Object.entries(CATEG).map(([k,t])=>[punctV(t.n),`#categ [data-cat="${k}"]`]))}
// Primul nivel netrecut; de la el încolo, bulinele sunt blocate.
const laCare=cat=>{const s=stl(cat);let i=0;while(i<NIV&&s[i]!=null)i++;return i};
function drumul(cat,deLa){opr();taci();S=null;const t=CATEG[cat],h=harta(cat),s=stl(cat),la=Math.min(NIV-1,laCare(cat)),gataTot=laCare(cat)>=NIV;arata('harta');$('harta').style.setProperty('--d',t.d);
  $('harta').innerHTML=`<div class="cp" style="--c:${t.c};--d:${t.d}"><button class="inap" aria-label="Înapoi la categorii">${ICN.inapoi}</button><b>${t.n}</b><span>${stea(1,'width="28"')}${suma3(cat)}</span></div><svg id="hsvg" viewBox="0 0 390 ${h.inalt}">${h.svg}${Array.from({length:NIV},(_,i)=>i).reverse().map(i=>{const [x,y]=punct(i),g=s[i]!=null?1:i===la?2:0;return `<g class="nod ${g===2?'acum':''}" ${g?`role="button" tabindex="0" data-n="${i}" aria-label="Nivelul ${i+1}${g===1?`, ${s[i]} stele`:''}"`:'aria-hidden="true"'}><ellipse cx="${x}" cy="${y+27}" rx="30" ry="9" opacity=".2"/><circle cx="${x}" cy="${y+6}" r="30" fill="${g?t.d:'#8d93a8'}"/><circle cx="${x}" cy="${y}" r="30" fill="${g?t.c:'#b9bed0'}" stroke="#fff" stroke-width="5"/>${g?`<text x="${x}" y="${y+2}" font-size="30" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#fff">${i+1}</text>`:`<g transform="translate(${x} ${y})"><rect x="-11" y="-3" width="22" height="17" rx="4" fill="#fff"/><path d="M-7-3V-8A7 7 0 0 1 7-8V-3" fill="none" stroke="#fff" stroke-width="4"/></g>`}${g===1?[0,1,2].map(j=>`<path transform="translate(${x-20+j*20} ${y+(j===1?42:37)}) scale(1.050)" d="${STEA}" fill="${j<s[i]?'#ffd23f':'#ffffff99'}" stroke="${j<s[i]?'#c98a00':'#0003'}" stroke-width="1.200" stroke-linejoin="round"/>`).join(''):''}</g>`}).join('')}<g id="merg"><g class="mers"><g transform="translate(-31 -92) scale(.62)"><g class="contur">${desen(activ())}</g>${desen(activ())}</g></g></g></svg>`;
  const m=$('merg'),pune=(x,y)=>m.setAttribute('transform',`translate(${x} ${y})`),[x,y]=punct(la);
  const vezi=i=>{const e=$('hsvg').getBoundingClientRect(),k=e.width/390;scrollTo({top:e.top+scrollY+punct(i)[1]*k-innerHeight*.55,behavior:deLa!=null&&!calm.matches?'smooth':'auto'})};
  if(deLa!=null&&deLa<la&&!calm.matches){pune(...punct(deLa));vezi(la);const p=$('drum'),T=p.getTotalLength(),ap=i=>{const [a,b]=punct(i);let k=0,z=1e9;for(let l=0;l<=T;l+=4){const q=p.getPointAtLength(l),d=(q.x-a)**2+(q.y-b)**2;if(d<z){z=d;k=l}}return k},A0=ap(deLa),B0=ap(la);let t0;const pas=t=>{if(!m.isConnected)return;t0??=t;const f=Math.min(1,(t-t0-350)/1300),q=p.getPointAtLength(A0+(B0-A0)*Math.max(0,f));pune(q.x,q.y);if(f<1)requestAnimationFrame(pas);else{nota(880,0,.15);stropi(innerWidth/2,innerHeight*.5,10,60,0)}};requestAnimationFrame(pas)}
  else{pune(x,y);vezi(la)}
  $('harta').querySelector('.inap').onclick=laCateg;
  const merg=e=>{const g=e.target.closest('[data-n]');if(g)nivel1(cat,+g.dataset.n)};$('hsvg').onclick=e=>{if(e.target.closest('[data-n]')){sunet.tap();stropi(e.clientX,e.clientY,8,44,0)}merg(e)};$('hsvg').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();merg(e)}};
  ia('n'+nivelul(activ().v)).catch(()=>{});ia('comun').catch(()=>{})}
function nivel1(cat,n){const t=CATEG[cat];S={mod:'invat',rol:0,turn:0,cat,nivel:n,s:[0,0],pid:[activ().id,'op'],v:[activ().v,33],q:[[nivele(cat)[n]],[]],sc:0,gres:0};pregat();
  $('fund').innerHTML=t.bg;$('joc').style.setProperty('--c',t.c);$('joc').style.setProperty('--d',t.d);$('nivt').textContent=`Nivelul ${n+1}`;$('stele').innerHTML=`<div class="st3">${[0,1,2].map(()=>stea(1)).join('')}</div><div class="br"><u></u><s style="left:25%"></s><s style="left:50%"></s><s style="left:75%"></s></div><p></p>`;intreaba()}
const cateSt=ms=>ms<5000?3:ms<10000?2:ms<15000?1:0;
let stAcum=3;
function stelute(){const n=cateSt(S.el),e=$('stele');e.querySelector('u').style.transform=`scaleX(${Math.max(0,1-S.el/20000)})`;
  if(n!==stAcum||S.el===0){const sv=e.querySelectorAll('.st3 path');sv.forEach((p,i)=>{p.setAttribute('fill',i<n?'#ffd23f':'#39305c2b');p.setAttribute('stroke',i<n?'#e0a010':'none')});if(n<stAcum&&S.el){anim(e.querySelectorAll('.st3 svg')[n],'nu .5s');nota(360,0,.16,.09,'sine')}stAcum=n}
  const r=Math.ceil((n?[15000,10000,5000][n-1]-S.el:20000-S.el)/1000);e.querySelector('p').textContent=e.classList.contains('stat')?'Timpul pornește după citire':n?`Încă ${r} ${r===1?'secundă':'secunde'} pentru ${n} ${n===1?'stea':'stele'}`:`Încă ${r} ${r===1?'secundă':'secunde'}`}
function raspInv(ok,i,b){if(b.classList.contains('rau'))return;
  if(ok){const st=cateSt(S.el),r=b.getBoundingClientRect();S.d=[i];S.a={ok:true,p:0};opr();taci();const l=stl(S.cat),pr=laCare(S.cat)===S.nivel;l[S.nivel]=Math.max(l[S.nivel]||0,st);tine();deseneaza();sunet.da();stropi(r.left+r.width/2,r.top+r.height/2,26,140);setTimeout(()=>rezultat(st,pr),900);return}
  // o greșeală costă o stea: sare timpul până la următorul prag
  sunet.nu();b.classList.add('rau');anim(b,'nu .45s');b.setAttribute('aria-disabled','true');S.el=Math.min(20000,(Math.floor(S.el/5000)+1)*5000);if($('zi').classList.contains('on')||!merge){taci();porn()}bara();if(S.el>=20000)esec()}
function panou(h,f){const e=$('rezn');e.hidden=false;e.innerHTML=`<div class="rz">${h}</div>`;Object.entries(f).forEach(([k,v])=>{$(k).onclick=v});e.querySelector('.mare').focus({preventScroll:true})}
function rezultat(st,pr){if(S?.mod!=='invat'||!S.a)return;const {cat,nivel:n,el}=S,q=cur(),ult=n===NIV-1,p=pachet(ref()),sc=Math.max(1,Math.round(el/1000));
  panou(`<div class="st3">${[0,1,2].map(i=>stea(i<st)).join('')}</div><h1>${ult?'Drum terminat!':'Nivel trecut!'}</h1><p>Ai răspuns în ${sc} ${sc===1?'secundă':'secunde'}.</p><div class="dans">${tot(activ())}</div><button class="stb" id="r4">${STIAI}</button><p class="stbt" id="r5" hidden>${esc(q[4])}</p>${ult?'':`<button class="mare" id="r1" style="${VERDE}">Nivelul următor</button>`}<button class="mare" id="r3" style="--c:#e5641a;--d:#bb4a0a">Reîncearcă</button><button class="mare" id="r2" style="${CUL[1]}">Înapoi la drum</button>`,{...(ult?{}:{r1:()=>nivel1(cat,n+1)}),r3:()=>nivel1(cat,n),r4:()=>curios($('r4'),$('r5'),q[4],p),r2:()=>drumul(cat,pr?n:null)});
  $('rezn').querySelectorAll('.st3 svg').forEach((e,i)=>{if(i<st){e.style.animation=`stea .5s ${.15+i*.25}s both`;nota([660,830,1047][i],.15+i*.25,.25)}});if(st===3)stropi(innerWidth/2,innerHeight*.25,40,170);
  if(pref.voce)setTimeout(()=>{if(!$('rezn').hidden&&S?.a)zui(rand(LAUDE),ult?ZUI.gataDrum:ZUI.nivel,ZUI.st[st])},500)}
function esec(){opr();taci();const {cat,nivel:n}=S;S.a={ok:false,p:0};sunet.nu();
  panou(`<div class="st3">${[0,1,2].map(()=>stea(0)).join('')}</div><h1>Timpul a expirat!</h1><p>Mai încearcă, sigur reușești.</p><div class="sup">${tot(activ())}</div><button class="mare" id="r1" style="${VERDE}">Încearcă din nou</button><button class="mare" id="r2" style="${CUL[1]}">Înapoi la drum</button>`,{r1:()=>nivel1(cat,n),r2:()=>drumul(cat)});
  if(pref.voce)setTimeout(()=>{if(!$('rezn').hidden)spune([['Gata! Timpul a expirat!'],['Mai încercăm!']],'comun')},300)}
$('inapn').onclick=()=>drumul(S.cat);

// ---- jocul pe mai multe telefoane ----
// Telefonul care face camera (gazda) ține scorul și alege întrebările; toate vorbesc prin mesaje scurte, pe un canal:
// „net” prin internet (canal.js) sau „lan” fără internet, prin Wi-Fi ori hotspot, doar în aplicația de Android.
// Mesaje: eu (cine sunt), camera (lista și starea), q (întrebare), r (răspuns), rez (rezultat), urm (mai departe), gata, pa.
const R={cod:null,imp:false,gazda:false,juc:[],pct:{},t:30,can:null,tema:0,faza:'lobby'};let ping,plan;
const EU=(()=>{let i;try{i=sessionStorage.getItem('trivia-tel')}catch{}if(!i){i='t'+Math.random().toString(36).slice(2,12);try{sessionStorage.setItem('trivia-tel',i)}catch{}}return i})();
// Coduri ușor de tastat: două cifre vecine pe tastatură, într-un model simplu, de exemplu 112211 sau 454545.
const VECINE=['12','23','45','56','78','89','14','47','25','58','36','69','80'],MODEL=['aaabbb','ababab','aabbaa','aabbab','aabaab','abbabb','aaaabb','aabbbb','abbbba','abaaba','aababb','abaabb'];
const codNou=()=>{let [a,b]=rand(VECINE);if(Math.random()<.5)[a,b]=[b,a];return rand(MODEL).replace(/./g,c=>c==='a'?a:b)};
const LANK=()=>!!window.KidsLAN,sta=ms=>new Promise(r=>setTimeout(r,ms));
const cinesunt=()=>{const p=activ();return{id:EU,nume:p.nume.slice(0,16),rol:p.rol,varsta:p.v,per:p.per,sex:p.sex}};
const curatJ=j=>({id:String(j.id).slice(0,20),nume:String(j.nume??'').slice(0,16),rol:j.rol?1:0,varsta:Math.max(3,Math.min(99,+j.varsta||6)),...(({per,sex})=>({per,sex}))(chip(j))});
let felCanal='net',impR=false;
const popCum=(tit,imp,unul)=>{pop(tit,`<button class="mare" id="unul" style="${VERDE}">Pe același ecran</button><button class="mare" id="multe" style="${CUL[0]}">Dispozitive diferite, cu internet</button>${LANK()?`<button class="mare" id="fara" style="${CUL[1]}">Dispozitive diferite, fără internet</button><p class="ajut">Fără internet: toate dispozitivele stau pe același Wi-Fi sau pe hotspotul unuia dintre ele.</p>`:''}`);const m=f=>()=>{felCanal=f;impR=imp;popRetea()};$('unul').onclick=unul;zui(imp?ZUI.lupta:ZUI.versus,ZUI.cum,[ZUI.acelasi,'#unul'],[ZUI.diferite,'#multe']);$('multe').onclick=m('net');if($('fara'))$('fara').onclick=m('lan')};
const popVersus=()=>popCum('Copii contra părinți',false,()=>popDuel());
function popRetea(er=''){if(!pref.prof.length)return editor(null,null,()=>popRetea());pop(impR?'Lupta cu dragonul':felCanal==='lan'?'Fără internet':'Dispozitive diferite',`<h3>Cine joacă aici?</h3>${lista0(null,activ().id)}<p class="er" id="er" aria-live="polite">${esc(er)}</p><button class="mare" id="face" style="${VERDE}">Creează o cameră</button><button class="mare" id="intra" style="${CUL[1]}">Am un cod</button>`);
  legLista((p,b)=>{pref.act=p.id;tine();b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))},()=>popRetea());
  $('face').onclick=async()=>{$('face').textContent='Se deschide camera…';try{await creeaza()}catch{inchideCanal();popRetea(NUMERGE())}};$('intra').onclick=()=>popCod()}
const NUMERGE=()=>felCanal==='lan'?'Nu am putut deschide camera. Verifică dacă Wi-Fi-ul sau hotspotul este pornit.':'Nu m-am putut conecta. Verifică internetul și încearcă din nou.';
function popCod(er=''){pop('Scrie codul camerei',`<label class="cmp">Codul are 6 cifre<input id="cod" maxlength="6" inputmode="numeric" pattern="[0-9]*" autocomplete="off"></label><p class="er" id="er" aria-live="polite">${esc(er)}</p><button class="mare" id="da" style="${VERDE}">Intră în cameră</button>`);if(!er)zui(ZUI.cod);const c=$('cod');c.focus();c.oninput=()=>{c.value=c.value.replace(/\D/g,'');$('er').textContent=''};
  const mergi=async()=>{const v=c.value;if(v.length!==6){$('er').textContent='Codul trebuie să aibă 6 cifre.';return}$('da').textContent='Se caută camera…';try{await intra(v)}catch(e){inchideCanal();popCod(e?.message==='gol'?'Nu am găsit camera. Verifică dacă ai scris codul corect.':NUMERGE())}};$('da').onclick=mergi;c.onkeydown=e=>{if(e.key==='Enter')mergi()}}
const inchideCanal=()=>{clearInterval(ping);clearTimeout(plan);R.can?.inchide();R.can=null;R.cod=null;R.gazda=false;R.juc=[];R.faza='lobby'};
// La gazdă mesajele proprii se întorc direct în joc; celelalte telefoane le trimit prin canal.
R.trimite=m=>{m.de=EU;if(R.gazda)laGazda(m);else R.can?.trimite(m)};
const tuturor=m=>{m.de=EU;m.gazda=1;R.can?.trimite(m);laToti(m)};
// Un cod e al unei singure camere active: întrebăm pe canal dacă răspunde deja o gazdă, iar când toți pleacă, codul e liber.
async function creeaza(){R.pct={};for(let i=0;i<8;i++){const c=codNou();let ocupat=false;R.can=await deschideCanal(felCanal,c,true,m=>{if(m.t==='camera')ocupat=true;else if(R.gazda)laGazda(m)});if(felCanal==='net'){R.can.trimite({t:'cine',de:EU});await sta(1300)}if(ocupat){R.can.inchide();continue}
    R.cod=c;R.gazda=true;R.imp=impR;R.t=pref.t;R.tema=pref.tema%7;R.faza='lobby';R.juc=[{...cinesunt(),vazut:Infinity}];clearInterval(ping);ping=setInterval(()=>{const n=R.juc.length,ac=Date.now();R.juc=R.juc.filter(j=>j.vazut>ac-16000);if(n!==R.juc.length)anunta()},4000);lobby();return}throw Error('plin')}
async function intra(c){R.pct={};let gasit;const g=new Promise((ok,nu)=>{gasit=ok;setTimeout(()=>nu(Error('gol')),felCanal==='lan'?6000:5000)});g.catch(()=>{});R.gazda=false;R.cod=c;R.ultim=Date.now();
  R.can=await deschideCanal(felCanal,c,false,m=>{if(!m.gazda)return;R.ultim=Date.now();if(m.t==='camera')gasit();laToti(m)});const sal=()=>R.can?.trimite({t:'eu',de:EU,j:cinesunt()});sal();setTimeout(sal,900);await g;clearInterval(ping);
  ping=setInterval(()=>{sal();if(Date.now()-R.ultim>22000){pleaca();acasa();popRetea('Camera s-a închis sau s-a pierdut legătura.')}},4500);lobby()}
const anunta=()=>tuturor({t:'camera',juc:R.juc.map(({vazut,...j})=>j),tinta:R.t,imp:R.imp,faza:R.faza});
function laGazda(m){const j=R.juc.find(x=>x.id===m.de);if(j&&j.id!==EU)j.vazut=Date.now();
  if(m.t==='cine')return anunta();
  if(m.t==='eu'&&m.j){const nouJ=!j;if(R.juc.length>=12&&nouJ)return;const x={...curatJ(m.j),id:m.de,vazut:Date.now()};if(nouJ)R.juc.push(x);else Object.assign(j,x);anunta();if(nouJ&&R.faza==='joc')reia();return}
  if(m.t==='pa'){R.juc=R.juc.filter(x=>x.id!==m.de);return anunta()}
  if(m.t==='tinta'&&!R.imp){R.t=[10,20,30].includes(m.v)?m.v:30;return anunta()}
  if(m.t==='start'&&R.faza!=='joc'&&[0,1].every(i=>R.juc.some(x=>x.rol===i)))return incepe();
  if(m.t==='r'&&j&&R.faza==='joc'&&m.n===M.n&&!M.rez&&j.rol===M.turn)return verdict(!!m.ok,Array.isArray(m.d)?m.d.slice(0,8):[],j,+m.el<RAPID);
  if(m.t==='atac'&&R.imp&&j&&R.faza==='joc'&&m.n===M.n&&M.rez?.ok&&!M.lov&&j.rol===M.turn&&Number.isInteger(m.k)&&LUPTA.poate(M.L,m.k))return loveste(LUPTA.atac(M.L,m.k,M.turn));
  if(m.t==='urm'&&R.faza==='joc'&&m.n===M.n&&M.rez)return pasul();
  if(m.t==='lobby'&&R.faza==='gata'){R.faza='lobby';R.pct={};return anunta()}}
// ---- partida, ținută de gazdă: M.turn cine răspunde, M.q cozile, M.s scorul ----
let M=null;
const cozi=()=>[0,1].map(i=>{const J=R.juc.filter(j=>j.rol===i),v=i?33:Math.round(J.reduce((a,j)=>a+j.varsta,0)/J.length)||6;return coada(i,v,null,activ().vaz)});
function incepe(){R.faza='joc';R.pct={};M={n:0,turn:0,s:[0,0],L:R.imp?LUPTA.nou(Math.min(...R.juc.filter(j=>!j.rol).map(j=>j.varsta))):null,q:cozi(),rez:null};anunta();tuturor({t:'incepe',tinta:R.t,imp:R.imp,tema:R.tema});R.tema=(R.tema+1)%7;clearTimeout(plan);plan=setTimeout(da,3300)}
// Cât durează citirea: suma înregistrărilor (7 octeți pe milisecundă la 56 kbps) sau un timp de citit cu ochii.
const durata=(id,ord)=>{const q=G(id),k=pachet(id);if(M.turn&&unde(q[2],k))return unde(q[2],k)[1]/7+400;const T=[q[2],...(q[0]==='t'?['Adevărat','Fals']:q[0]==='p'?q[3].flat():lista(q)).map(gol)],oct=t=>unde(t,k)?.[1];if(M.turn===0&&T.every(oct))return T.reduce((a,t)=>a+oct(t)/7+160,300);const n=T.join(' ').length;return Math.min(M.turn?5000:8000,700+n*(M.turn?30:65))};
function da(){const id=M.q[M.turn][0];if(!id)return final2(+(M.s[1]>M.s[0]));const q=G(id),n=q[0]==='t'?2:lista(q).length;let ord=[...Array(n).keys()];if(q[0]!=='t')do ord=mix(ord);while(q[0]==='o'&&ord.every((x,i)=>x===i));M.n++;M.rez=null;M.lov=false;M.msg={t:'q',n:M.n,turn:M.turn,id,q,ord,s:M.s,L:M.L,cit:Math.round(durata(id,ord)),vorb:R.juc.find(j=>j.rol===M.turn)?.id};tuturor(M.msg);
  clearTimeout(plan);plan=setTimeout(()=>{if(!M.rez)verdict(false,[],null)},M.msg.cit+TVS+1400)}
function verdict(ok,d,j,rapid){clearTimeout(plan);if(ok){M.s[M.turn]++;if(j)R.pct[j.id]=(R.pct[j.id]||0)+1}if(R.imp)LUPTA.raspuns(M.L,ok,rapid);const id=M.q[M.turn].shift();if(!ok)M.q[M.turn].splice(Math.min(M.q[M.turn].length,12),0,id);M.rez={t:'rez',n:M.n,ok,d,s:M.s,L:M.L,cine:j?.nume||'',timp:!j};tuturor(M.rez);if(R.imp){if(ok)plan=setTimeout(singur,45000)}else if(gataM()){const c=M.turn;plan=setTimeout(()=>final2(c),2600)}}
const gataM=()=>R.imp?LUPTA.gata(M.L):M.s[M.turn]>=R.t;
// Lupta: gazda socotește lovitura, o arată tuturor și, după animație, trece la întrebarea următoare
const loveste=ev=>{if(M.lov)return;M.lov=true;clearTimeout(plan);tuturor({t:'lov',n:M.n,ev});plan=setTimeout(dupaLov,DR.durata(ev)+900)};
const dupaLov=()=>{clearTimeout(plan);if(gataM())return final2(0);M.turn=1-M.turn;da()};
const singur=()=>{const k=Math.random()*M.L.cart.length|0;loveste(LUPTA.atac(M.L,k,M.turn))};
const pasul=()=>{if(R.imp){if(!M.rez.ok&&!M.lov)loveste(LUPTA.gresit(M.L));return}if(gataM())return final2(M.turn);M.turn=1-M.turn;da()};
const final2=c=>{clearTimeout(plan);R.faza='gata';tuturor({t:'gata',castig:c,s:M.s,L:M.L,pct:R.pct});anunta()};
const reia=()=>{if(M?.msg&&!M.rez)R.can.trimite({...M.msg,cit:0,de:EU,gazda:1})};
// ---- ce face fiecare telefon cu mesajele gazdei ----
const nouS=()=>{const a=activ(),adv=R.juc.find(j=>j.rol!==a.rol);pune(a);if(adv)ACUM[adv.rol]=chip(adv);S={mod:'retea',rol:a.rol,pid:[a.id,a.id],turn:0,s:[0,0],v:[6,33],q:[[],[]],sc:R.temaA||0,bune:0,tot:0,vieti:3,imp:R.imp,L:LUPTA.nou(6),rest:0,t:R.t,stiute:{},lista:[],n:0};scAcum=-1};
function laToti(m){
  if(m.t==='camera'){if(!R.gazda)R.juc=m.juc.map(curatJ);R.t=m.tinta;R.imp=!!m.imp;if(!R.gazda)R.faza=m.faza;if(!$('lobby').hidden)lobby();else if(m.faza==='lobby'&&R.revine){R.revine=false;lobby()}}
  else if(m.t==='incepe'){R.temaA=m.tema%7;R.t=m.tinta;R.imp=!!m.imp;S=null;taci();inchide();numara(3)}
  else if(m.t==='q'){$('num').hidden=true;if(S?.mod!=='retea')nouS();const c=ACUM[m.turn],j=R.juc.find(x=>x.rol===m.turn&&x.id===m.vorb);if(j&&m.turn!==S.rol)ACUM[m.turn]=chip(j);if(JSON.stringify(c)!==JSON.stringify(ACUM[m.turn]))scAcum=-1;
    Object.assign(S,{n:m.n,turn:m.turn,s:m.s.slice(),L:m.L?{...m.L}:S.L,cref:m.id,cq:m.q,ord:m.ord,d:[],a:null,el:0,gr:0,dus:false,cit:m.cit,vorb:m.vorb===EU&&m.cit>0});adu([m.id]);inchideNu();DR.inchide();intreaba();misca(S.turn,'hai')}
  else if(m.t==='rez'&&S?.mod==='retea'&&m.n===S.n&&!S.a){opr();taci();S.d=m.d;S.s=m.s.slice();if(m.L)S.L={...m.L};S.a={ok:m.ok,p:1,timp:m.timp,laud:m.ok?`${m.cine?esc(m.cine)+': ':''}${rand(LAUDE)}`:''};if(S.turn===S.rol){const z=activ().vaz,k=semn(S.cq);z[k]=(z[k]||0)+1;tine()}inchideNu();deseneaza();misca(S.turn,m.ok?'hai':'sup');m.ok?sunet.da():sunet.nu();const b=$('op').getBoundingClientRect();if(m.ok)stropi(b.left+b.width/2,b.top+60,28,150);
    if(S.turn===S.rol&&pref.voce&&S.vorb)setTimeout(()=>{if(S?.a)spune([[m.ok?rand(LAUDE):rand(BLAND)],...(m.ok?[]:[['Răspunsul corect este:'],...corecte(S.cq).map(x=>[gol(x)])])],pachet(S.cref))},600)}
  else if(m.t==='lov'&&S?.mod==='retea'&&m.n===S.n){taci();const L0={...S.L};S.L={...m.ev.at(-1).L};$('foaie').hidden=true;const n=m.n;DR.joaca(L0,m.ev,()=>{if(R.gazda&&M?.lov&&M.n===n){clearTimeout(plan);plan=setTimeout(dupaLov,900)}})}
  else if(m.t==='gata'){R.pct=m.pct||{};if(S?.mod==='retea'){S.s=m.s.slice();if(m.L)S.L=m.L;sfarsit(m.castig?1:0)}}
  else if(m.t==='inchis'&&!R.gazda){pleaca();acasa();popRetea('Cel care a făcut camera a ieșit.')}}
function numara(i){const n=$('num');n.hidden=false;if(pref.voce&&i===3)spune([['Pregătiți? Start!']],'comun');const p=()=>{if(!R.cod||S?.mod==='retea'||!i){if(!R.cod)n.hidden=true;return}n.innerHTML=`<span>${i--}</span>`;nota(520,0,.15);setTimeout(p,900)};p()}
// „Nu e rândul tău”: personajul echipei care răspunde face „nu” din deget
let tnu;const inchideNu=()=>{clearTimeout(tnu);$('nu').hidden=true};
function nuAcum(){if(S.a)return;const k=S.turn,e=$('nu');e.hidden=false;e.innerHTML=`<div>${tot(ACUM[k])}<i>☝️</i>Nu, nu, nu!<br>E rândul ${k?'părinților':'copiilor'}!</div>`;[392,330,392,330].forEach((f,i)=>nota(f,i*.16,.14,.12,'sine'));if(pref.voce)spune([[k?'Nu, nu, nu! E rândul părinților!':'Nu, nu, nu! E rândul copiilor!']],'comun');clearTimeout(tnu);tnu=setTimeout(inchideNu,2600)}
$('nu').onclick=inchideNu;
function lobby(){S=null;arata('lobby');const j=i=>R.juc.filter(x=>x.rol===i),pot=j(0).length&&j(1).length;
  $('lobby').innerHTML=`<div class="tt"><button class="inap" id="iesi" aria-label="Ieși din cameră">${ICN.inapoi}</button><h1>${R.imp?'Lupta cu dragonul':'Camera'}</h1></div><div class="codul">Codul camerei<b>${R.cod}</b></div><div class="ech2">${[0,1].map(i=>`<div><h3>${i?'Părinți':'Copii'}</h3>${j(i).map(x=>`<div class="juc" style="background:${i?'#2272cf':'#d9437f'}">${fata(chip(x))}<span>${esc(x.nume)}</span></div>`).join('')||'<p class="ajut">Așteptăm jucători</p>'}</div>`).join('')}</div>${R.imp?'<p class="ajut">Răspundeți corect ca să atacați dragonul. Uitați-vă ce face dragonul și alegeți cu ce îl opriți.</p>':LUNG()}<button class="mare ${pot?'':'stins'}" id="hai" style="${VERDE}">${pot?'Începem jocul':'Mai trebuie '+(j(0).length?'un părinte':'un copil')}</button><p class="ajut">${felCanal==='lan'?`Celelalte telefoane trebuie să fie pe același Wi-Fi sau pe hotspotul acestui telefon. Acolo alegeți ${R.imp?'Lupta cu dragonul':'Joc Versus'}, fără internet, „Am un cod”.`:`Pe celălalt dispozitiv alegeți ${R.imp?'Lupta cu dragonul':'Joc Versus'}, cu internet, apoi „Am un cod”.`}</p>`;
  if(!R.imp)$('lung').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.t===R.t));if(!R.imp)legLung(()=>R.trimite({t:'tinta',v:pref.t}));$('iesi').onclick=()=>{pleaca();acasa()};
  $('hai').onclick=()=>{if(!pot)return $('lobby').querySelectorAll('.ech2>div').forEach((e,i)=>{if(!j(i).length)anim(e,'bate .4s 2')});R.trimite({t:'start'})}}
function revansa(){R.revine=true;R.trimite({t:'lobby'});if(R.faza==='lobby')lobby()}
function pleaca(){if(R.can){try{R.can.trimite(R.gazda?{t:'inchis',gazda:1,de:EU}:{t:'pa',de:EU})}catch{}}const c=R.can;R.can=null;setTimeout(()=>c?.inchide(),300);clearInterval(ping);clearTimeout(plan);R.cod=null;R.gazda=false;R.juc=[];R.faza='lobby';if(S?.mod==='retea')S=null}

const DR=bataie({$,pref,actx,spune,taci,sunet,nota,stropi,INIMA,calm,CUL,anim,iesire});
const MICI=jocuri({calm,$,mix,rand,esc,parti,gol,spune,taci,sunet,nota,stropi,anim,arata,acasa,activ,tine,pref,unde,fata,tot,stea,VERDE,LAUDE,BLAND,BEC,STIAI,coada,G,pachet,adu,iaF,actx,semn});
if(location.hash==='#proba')window.MICI=MICI;
// Mostrele jocurilor noi se deschid direct din adresă: #doctor sau #gradina.
{const h=()=>{const m=location.hash.slice(1);if(['bucatarie','doctor','gradina'].includes(m))popCine(m)};addEventListener('hashchange',h);setTimeout(h,600)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(S){taci();opr();salv()}ctx?.suspend()}else{ctx?.resume();if(S&&!S.a&&!S.dus&&!$('joc').hidden&&S.mod!=='retea')intreaba()}});
const bun=o=>o&&SCENE[o.sc]&&o.pid&&Array.isArray(o.ord)&&o.stiute&&(!o.imp||o.L)&&o.mod!=='retea'&&o.q?.[o.turn]?.length&&o.q.every(l=>l.every(G));
// Pe site și în aplicație, întrebările vin din baza de date și rămân în telefon pentru când nu e internet.
// Cele din intrebari.js sunt copia de rezervă. Un set nou intră în joc de la următoarea deschidere, nu în mijlocul unei partide.
const INT='trivia-intrebari',buna=q=>typeof q[2]==='string'&&q[2]&&typeof q[4]==='string'&&q[4]&&(q[0]==='t'?typeof q[3]==='boolean':Array.isArray(q[3])&&(q[0]==='m'?q[3].length===2&&q[3].every(Array.isArray):q[0]==='p'?q[3].length===3&&q[3].every(x=>x.length===2):q[3].length>1));
const pune2=L=>{const c={1:[],2:[],3:[],4:[]},p=[];L.forEach(([g,n,...q])=>{if(!buna(q))return;(g==='p'?p:c[n])?.push(q)});if(p.length<20||[1,2,3,4].some(n=>c[n].length<20))return false;indexeaza(c,p);return true};
async function dinBaza(){const K=window.KIDSTRIVIA;if(!K)return;try{const L=[];for(let i=0;;i+=1000){const r=await fetch(`${K.url}/rest/v1/kidstrivia_intrebari?select=grup,nivel,tip,categorie,intrebare,raspunsuri,stiai_ca,imagine&activ=eq.true&order=id&limit=1000&offset=${i}`,{headers:{apikey:K.cheie}});if(!r.ok)return;const x=await r.json();L.push(...x.map(q=>[q.grup==='parinti'?'p':'c',q.nivel,q.tip,q.categorie,q.intrebare,q.raspunsuri,q.stiai_ca,...(q.imagine?[q.imagine]:[])]));if(x.length<1000)break}
  const t=JSON.stringify(L);if(t===localStorage.getItem(INT))return;localStorage.setItem(INT,t)}catch{}}
if(window.KIDSTRIVIA){try{const t=localStorage.getItem(INT);t&&pune2(JSON.parse(t))}catch{}}
const start=dat=>{let o=dat?.S;const viu=bun(o);if(!viu)try{o=JSON.parse(localStorage.getItem(KEY))}catch{}
  if(!bun(o))o=null;S=o;
  viu&&dat.joc?intreaba():acasa();dinBaza()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,joc:!$('joc').hidden}));
hot?.ready?hot.ready(start):start(hot?.data??{});
}
