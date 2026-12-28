// Teatrul luptei: ține actorii (personajele alese, dragonul, recuzita), camera și decorul și le desenează cu HARTIE.
// Același teatru se vede și în scena mică de deasupra întrebării, și pe tot ecranul; trecerea dintre ele este o singură mișcare de cameră.
const TEATRU=K=>{
const H=HARTIE,{$,pref,zg,tn,Z,calm}=K,{cl,li,rn,sn,tw}=H,R=(a,b)=>a+Math.random()*(b-a),st=ms=>new Promise(r=>setTimeout(r,ms)),ziu=()=>performance.now();
const POZ=[[54,414,.94],[130,402,1]],STR=['asit','asit2','vsp','vfa','afx','atxt','ps0','ps1','pf0','pf1'],L={};STR.forEach(k=>L[k]=[]);
const ec={x:0,y:0,r:0,s:1},erouN=()=>({x:0,y:0,r:0,s:1,o:1,piv:0,dx:0,sx:1,fl:{},fE:null,vy:0,py:0,sq:0,at:0,aL:.2,aR:.2,lL:27,lR:27,pl:0,cap:0}),he=[erouN(),erouN()],dg={x:0,y:0,r:0,s:1},dS={x:0,y:0,s:1},dL={x:0,y:0,r:0},
D={falca:0,cap:0,flash:0,foc:0,fl:{},fE:null,faza:0,dx:0,al:1,lx:-.7,ly:.3,py:0},cam={z:1,x:195,y:260,ce:null,pana:0,hold:0},cut={v:0,t:0,ms:1},dec={n:null,k:0},scutK={v:0},pui={sar:0,fE:null,st:0,al:1};
let toate=[],part=[],inele=[],sageata=0;
// ---- recuzita ----
const parse=t=>{const o={x:0,y:0,r:0,sx:1,sy:1};for(const [,f,a] of String(t).matchAll(/(\w+)\(([^)]*)\)/g)){const v=a.split(',').map(parseFloat);if(f==='translate'){o.x+=v[0];o.y+=v[1]||0}else if(f==='translateX')o.x+=v[0];else if(f==='translateY')o.y+=v[0];else if(f==='rotate')o.r+=v[0];else if(f==='scale'){o.sx*=v[0];o.sy*=v[1]??v[0]}else if(f==='scaleX')o.sx*=v[0];else if(f==='scaleY')o.sy*=v[0]}return o};
const obj=(u,h,x,y,s=1,r=0)=>{const o={x,y,s,r,o:1,sx:1,u,html:h,lg:null,viu:1,g:{remove(){if(!o.viu)return;o.viu=0;L[o.u]=L[o.u].filter(z=>z!==o)}},
  la:(x=o.x,y=o.y,ms=500,{s=o.s,r=o.r,sus=0,e='ease-in-out'}={})=>tw(o,{x,y,s,r},ms,sus?'linear':e,{sus}),
  off:(ms=250)=>tw(o,{o:0},ms).then(()=>o.g.remove()),h:h=>{o.html=h;return o},
  leg:(kf,ms=400,alt=true)=>{o.lg={k:kf.map(parse),ms,alt,t0:ziu()};return o},
  pop:(ms=360)=>{Z.poc();const s=o.s<=.4?1:o.s;o.s=s*.08;return tw(o,{s},ms,'sare').then(()=>o)}};L[u].push(o);toate.push(o);return o};
const w=(h,x,y,s,r,u='afx')=>obj(u,h,x,y,s,r),vf=(h,x,y,s,r)=>obj('vfa',h,x,y,s,r),vs=(h,x,y,s,r)=>obj('vsp',h,x,y,s,r),jos=(h,x,y,s,r)=>obj('asit2',h,x,y,s,r);
// Lipit de un personaj: coordonatele sunt ale unui corp de 100x111; ochelarii, măștile și pălăriile se așază după fața fiecărui personaj.
const mut=(i,x,y)=>{if(Math.abs(x-50)>4)return 0;const p=H.papusa(ACUM[i]);if(y>=36&&y<=48)return p.oc[0].y-42;if(y>=53&&y<=60)return p.gy-62;if(y>-2&&y<=22){const c=p.o.filter(z=>z.z==='cap'&&z.b[2]-z.b[0]>40);return cl((c.length?Math.min(...c.map(z=>z.b[1])):12)-11,-10,16)*.7}return 0};
const p=(i,h,x,y,s,r,sp)=>{const o=obj((sp?'ps':'pf')+i,h,x,y,s,r);o.i=i;return o};
const pas=(o,i,x,y)=>{o.dy0=mut(i,x,y)};
const am=(f,d=170)=>Promise.all([f(0),st(d).then(()=>f(1))]),cls=(i,c,on)=>{he[i].fl[c]=on?ziu():0};
const uita=(c,ms)=>{if(ziu()<cam.hold)return;cam.ce=c;cam.pana=ziu()+ms;cam.hold=ziu()+900};
const ateriz=h=>{h.at=ziu();h.tare=1};
const ech=(x,y,ms,{r=0,s=1,sus=0,ea='ease-in-out'}={})=>tw(ec,{x,y,r,s},ms,sus?'linear':ea,{sus}).then(()=>{if(sus>14)he.forEach(ateriz)});
const er=(i,x,y,ms,{r=0,s=1,sus=0,ea='ease-in-out'}={})=>{const h=he[i];h.piv=Math.max(Math.abs(r),Math.abs(h.r))>=300;return tw(h,{x,y,r,s},ms,sus?'linear':ea,{sus}).then(()=>{if(sus>14)ateriz(h);if(h.r%360===0)h.r=0})};
const dm=(x,y,ms,{r=0,s=1,sus=0,ea='ease-in-out'}={})=>tw(dg,{x,y,r,s},ms,sus?'linear':ea,{sus});
const hop=async(n=1,h=34,ms=420)=>{for(let k=0;k<n;k++)await Promise.all([er(0,he[0].x,he[0].y,ms,{sus:h}),st(90).then(()=>er(1,he[1].x,he[1].y,ms,{sus:h}))])};
const leg=async(ms=1500,g=9)=>{const n=Math.round(ms/400);for(let k=0;k<n;k++)await Promise.all([0,1].map(i=>er(i,he[i].x,he[i].y,ms/n,{r:(k+i)%2?g:-g,sus:12})));[0,1].forEach(i=>er(i,he[i].x,he[i].y,150))};
const sc=['#ffc53d','#ff9d3d','#ff6fa5','#3f9bdc','#4fa565'],nt=(k,z)=>`<g transform="scale(${(z/52).toFixed(2)})">${OBJ[k%2?'note':'nota'].replace(/#7a5cf0|#ff6fa5/g,sc[k%5])}</g>`;
const note=async(n=8,ms=1500)=>{for(let k=0;k<n;k++){const x=k%2?R(120,170):R(20,70),g=w(nt(k,28),x+ec.x,320+ec.y,.4);g.la(g.x+R(-26,26),g.y-R(70,105),1100,{s:1.15,r:R(-20,20)}).then(()=>g.off(200));tn(0,160,[523,587,659,784,880][k%5],[523,587,659,784,880][k%5],.07,'triangle');await st(ms/n)}};
const dans=async(ms=1700)=>{[0,1].forEach(i=>cls(i,'dans',1));await Promise.all([leg(ms),note(ms/190|0,ms)]);[0,1].forEach(i=>cls(i,'dans',0))};
const trem=(i,ms=700)=>{he[i].tr=ziu()+ms;return st(ms)},tremA=ms=>Promise.all([trem(0,ms),trem(1,ms)]),sup=on=>[0,1].forEach(i=>cls(i,'sup',on));
const scoate=async(i,h,x,y,s=1,r=0)=>{const o=p(i,h,66,92,.1,-40);o.tine=1;Z.trage();cls(i,'hai',1);uita('noi',1300);await o.la(80,14,340,{s:s*.95,r:0,sus:20});await st(170);pas(o,i,x,y);await o.la(x,y+o.dy0,340,{s,r,sus:14});Z.poc();cls(i,'hai',0);o.tine=x>72||x<28||y<-10;return o};
const cadeS=async(i,h,x,y,s=1,r=0,ms=520)=>{const o=p(i,h,x,-320,s,r+30);pas(o,i,x,y);uita('noi',1300);await o.la(x,y+o.dy0,ms,{r,e:'cubic-bezier(.5,0,.9,.6)'});Z.poc();ateriz(he[i]);o.tine=x>72||x<28;return o};
// ---- dragonul ----
const df=(c,on)=>{D.fl[c]=on?ziu():0},gura=(x,ms=250)=>tw(D,{falca:-x*Math.PI/180},ms),dcap=async(l,ms)=>{const n=Math.max(1,l.length-1);for(const x of l.slice(1))await tw(D,{cap:x},ms/n)},dnu=()=>dcap([0,-9,9,-9,9,0],750),dda=()=>dcap([0,14,-3,14,0],750);
const fataD=(f,ms=1500)=>{D.fE=[f,ziu()+ms]},fataE=(i,f,ms=1500)=>{he[i].fE=[f,ziu()+ms]};
const PI=[270,232],GU=[146,186],ER=[92,346],CR=[238,96];
// ce față face cineva când strigă ceva
const FT=[[/brr|rece|clăn|nas|creier|înghea/i,'frig'],[/mmm|dulce|bezele|aaah|sluurp/i,'pofta'],[/bleah|pfui|iac|lipicios|puțin/i,'scarba'],[/acru/i,'acru'],[/hapciu|apci|hap-ciu/i,'acru'],[/iuhu|ura|uhuu|ta-da|campion|curat|găsit|gata|la-la|hi-hi|10|8|bombaa|stil|bine e|ajuns|căldu|petrecere|poc-poc|ohoi|beee|țac/i,'ras'],[/frumo|miroase|liniște|îmbrăț/i,'iubire'],[/^au|buf|hopa|cadem|fugi|teee|alunec|poc!|pac|fleoșc|pleosc|nu ne|oau|scăpat|ochii|bfff|pâr/i,'panica'],[/uf|of|fierb|topit|greu|ud|leoarc|cof|tuș|tu-tu/i,'ametit'],[/\?\s*$/,'sceptic'],[/sfor|dorm|adormit|șșș|pst/i,'cant'],[/râgâi|ham/i,'ras']];
let scr=[];const semne=(t,x=CR[0]-10,y=70,c='#7a5cf0',z=46,ms=1100)=>{z=Math.max(z,Math.min(32,330/(t.length*.56)));const lat=t.length*z*.29+8;x=Math.max(lat,Math.min(388-lat,x));scr=scr.filter(a=>{if(a.o.viu&&Math.abs(a.y-y)<(a.z+z)*.62&&Math.abs(a.x-x)<a.l+lat){a.o.g.remove();return false}return a.o.viu});
  const f=(FT.find(q=>q[0].test(t))||[0,'wow'])[1];if(x>=CR[0]-95&&y<=130)fataD(f==='ras'?'rade':f==='frig'||f==='acru'||f==='scarba'?'strans':f==='sceptic'?'juma':f==='iubire'?'inimi':f==='pofta'?'rade':f==='cant'?'inchis':'speriat',ms+400);else if(x<=205&&y>=140){[0,1].forEach(i=>fataE(i,f,ms+450));if(z>=30)uita('noi',ms+300)}
  const o=w(null,x,y,.3,0,'atxt');o.txt=[t,c,z];scr.push({o,x,y,z,l:lat});return o.la(x,y-14,280,{s:1,e:'sare'}).then(()=>st(ms)).then(()=>o.off())};
const cutremur=(p=8,ms=420)=>{cut.v=p*.8;cut.t=ziu();cut.ms=ms;return st(ms)},inel=(x,y,r,c,ms=500)=>{inele.push({x,y,r,c,t:ziu(),ms})};
const spart=(x,y,n,c,r,ms=600,z=5)=>{for(let i=0;i<n;i++){const u=i/n*6.283+Math.random(),d=r*(.4+Math.random()*.7);part.push({x,y,dx:Math.cos(u)*d,dy:Math.sin(u)*d,c:c[i%c.length],z:z*(.5+Math.random()),t:ziu(),ms:ms*(.7+Math.random()*.6)})}if(part.length>260)part.splice(0,part.length-260)};
const zbor=(h,a,b,ms,sus=0,o={})=>{const g=obj(o.u||'afx',h,a[0],a[1],o.s0??1);return st(o.delay||0).then(()=>tw(g,{x:b[0],y:b[1],s:o.s1??1,r:o.rot||0},ms,'linear',{sus})).then(()=>g.g.remove())};
const jet=async(a,b,n,h,{ms=420,sus=24,pas=40,rot=0,im=20,each}={})=>{let u=[];for(let k=0;k<n;k++){const t=[b[0]+R(-im,im),b[1]+R(-im,im)];u.push(zbor(typeof h==='function'?h(k):h,a,t,ms+R(-50,60),sus,{s0:.6,s1:1.15,rot}).then(()=>each?.(t,k)));await st(pas)}await u.at(-1)};
const rage=async(n=5)=>{Z.raget();gura(-26,140);dcap([0,8,-10,-8,0],1000);uita('el',1100);cutremur(7,900);for(let k=0;k<n;k++){inel(GU[0]-k*6,GU[1]+k*8,70+k*22,['#ff8a5a','#ffc53d'][k%2],750);await st(150)}gura(0,200)};
const sperie=async()=>{df('speriat',1);setTimeout(()=>df('speriat',0),1500);uita('el',1300);semne('!',CR[0]-50,60,'#e2413c',60,500);Z.buf();await dm(26,0,360,{sus:40});cutremur(6,250);await dm(0,0,300)};
const INI=`<g transform="translate(-20 -19)">${K.INIMA}</g>`,inimi=async(x,y,n=6)=>{for(let k=0;k<n;k++){const g=w(INI,x+R(-40,40),y,.3);g.la(g.x+R(-24,24),y-R(70,120),1100,{s:R(.6,1.1)}).then(()=>g.off(180));tn(0,120,880+k*60,1100+k*60,.05);await st(110)}};
const scuipa=(n,h,to,o={})=>{gura(-22,120);Z.fas();return jet(GU,to,n,h,o).then(()=>gura(0,160))},stropi=(x,y,n=12,r=60)=>{Z.poc();spart(x,y,n,['#7fcdf3','#dff1fb','#3f9bdc'],r,650,6)};
const mananca=async(o,m=3,c=['#e8b04a','#ffe0a0'])=>{uita('el',1500);gura(-26,160);await o.la(GU[0]+14,GU[1]+2,460,{s:o.s*.55,sus:40,r:o.r+90});o.g.remove();gura(0,90);fataD('rade',m*230+500);for(let k=0;k<m;k++){Z.poc();gura(-13,90);spart(GU[0]+8,GU[1]+14,5,c,34,420,4);await st(110);gura(0,90);await st(100)}};
const quake=async(h=60)=>{await tw(dL,{x:0,y:0,r:0},560,'linear',{sus:h});Z.buf();cutremur(13,520);inel(PI[0],356,150,'#c08a52',600);spart(PI[0]-60,360,7,['#e6cfa4','#fff'],70,700,9);spart(PI[0]+60,360,7,['#e6cfa4','#fff'],70,700,9)};
const claxon=()=>{tn(0,150,440,440,.12,'square');tn(.2,220,440,440,.12,'square')},nas=()=>{[0,1].forEach(i=>{const g=H.papusa(ACUM[i]);p(i,'<circle cx="0" cy="0" r="7" fill="#4a4550"/><circle cx="-19" cy="6" r="5" fill="#4a4550" opacity=".6"/><circle cx="17" cy="10" r="6" fill="#4a4550" opacity=".6"/>',50,g.gy-8).pop()});Z.poc()},pufi=(x,y,n=6,c=['#fff','#eef1f8'],r=60)=>spart(x,y,n,c,r,800,12);
const lovit=(tare=1)=>{Z.buf();fataD('strans',620);tw(D,{flash:1},60).then(()=>tw(D,{flash:0},380));tw(dL,{x:16*tare,y:0,r:5*tare},110,'ease-out').then(()=>tw(dL,{x:-5*tare,r:-2*tare},150)).then(()=>tw(dL,{x:0,r:0},220))};
const sare=(i,h=34,ms=520)=>er(i,he[i].x,he[i].y,ms,{sus:h}),piru=(i,ms=420)=>tw(he[i],{sx:-1},ms/2).then(()=>tw(he[i],{sx:1},ms/2)),tremD=ms=>{D.tr=ziu()+ms;return st(ms)},leganD=async ms=>{await tw(dL,{r:-3},ms/3);await tw(dL,{r:3},ms/3);await tw(dL,{r:0},ms/3)};
const golS=()=>{L.asit.slice().forEach(o=>o.off(200))},muta=(o,u)=>{L[o.u]=L[o.u].filter(z=>z!==o);o.u=u;L[u].push(o)};
const decor=(n,ms=800)=>{if(n===null)return tw(dec,{k:0},ms);if(dec.n!==n){dec.n=n;dec.k=0}return tw(dec,{k:1},ms)};
const scut=x=>tw(scutK,{v:x?1:0},x?520:260,x?'sare':'ease-in');
// ---- camera și cele două ferestre: scena mică și arena ----
const tr={k:0},ar={sus:90,jos:640,v:0};let cvA=null,cvM=null,gA,gM,merge=0,T0=0,lung=0,PXm=2,inch=0,turnM=0,arataS=0;
const DPR=()=>Math.min(window.devicePixelRatio||1,PXm);
const potriv=(c,w,h)=>{const q=Math.min(DPR(),Math.sqrt(2.6e6/(w*h))),W=Math.round(w*q),Hh=Math.round(h*q);if(c.width!==W||c.height!==Hh){c.width=W;c.height=Hh}return q};
const vedM=r=>{const v=r.height/300;return{v,ox:r.left+r.width/2-187*v,oy:r.top+r.height-434*v}};
const rama=()=>$('cadru').getBoundingClientRect();
const scena=(g,q,vw,clip,dt,t,mic)=>{const n=ziu();
  // camera merge spre cine face gluma
  const ce=n<cam.pana&&!mic?cam.ce:null,tz=ce==='noi'?1.2:ce?1.13:1+.012*sn(t*.7),tx=ce==='noi'?cl(24+ec.x,14,200):ce==='el'?345:195,ty=ce==='noi'?390+ec.y*.5:ce==='el'?310:330,a=1-Math.exp(-dt*5.5);cam.z=li(cam.z,tz,a);cam.x=li(cam.x,tx,ce?1:a*.4);cam.y=li(cam.y,ty,ce?1:a*.4);
  const e=cl(1-(n-cut.t)/cut.ms),qx=cut.v*e*sn(n*.07),qy=cut.v*e*.5*sn(n*.093+1),v=vw.v*cam.z,ox=vw.ox+cam.x*vw.v-cam.x*v+qx*vw.v,oy=vw.oy+cam.y*vw.v-cam.y*v+qy*vw.v;
  g.setTransform(q,0,0,q,0,0);if(clip){g.save();g.beginPath();g.roundRect(clip.x,clip.y,clip.w,clip.h,[0,0,clip.r,clip.r]);g.clip()}
  const Wv=clip||{x:0,y:0,w:g.canvas.width/q,h:g.canvas.height/q};H.V.a=(Wv.x-ox)/v;H.V.b=(Wv.x+Wv.w-ox)/v;H.V.y0=(Wv.y-oy)/v;g.translate(ox,oy);g.scale(v,v);
  K.q=q*v;H.cadru(g,q,v,()=>deseneaza(g,t,dt,mic));if(clip)g.restore()};
const legv=o=>{const {k,ms,alt,t0}=o.lg;let q=(ziu()-t0)/ms;if(k.length<2)return k[0];q=alt?1-Math.abs(q%2-1):q%1;if(alt)q=q*q*(3-2*q);const f=q*(k.length-1),i=Math.min(k.length-2,Math.floor(f)),u=f-i,a=k[i],b=k[i+1];return{x:li(a.x,b.x,u),y:li(a.y,b.y,u),r:li(a.r,b.r,u),sx:li(a.sx,b.sx,u),sy:li(a.sy,b.sy,u)}};
const RAD=Math.PI/180;
const pune=(g,o,z)=>{if(o.o<=.01)return;g.save();g.globalAlpha=cl(o.o);g.translate(o.x,o.y);if(o.txt)text(g,o);else if(o.html){g.scale(o.s*o.sx||.001,o.s||.001);g.rotate(o.r*RAD);let k=1;if(o.lg){const u=legv(o);g.translate(u.x,u.y);g.rotate(u.r*RAD);g.scale(u.sx||.001,u.sy||.001)}H.lipeste(H.des(o.html),Math.abs(o.s*z*k)||.01)}g.restore()};
const text=(g,o)=>{const [t,c,z]=o.txt,h=parseInt(c.slice(1).replace(/^(.)(.)(.)$/,'$1$1$2$2$3$3'),16),lum=(h>>16)*.3+(h>>8&255)*.6+(h&255)*.1;g.scale(o.s,o.s);g.rotate(sn(o.x+ziu()/260)*.025);g.font=`800 ${z}px ${H.FONT}`;g.textAlign='center';g.lineJoin='round';g.save();g.shadowColor='rgba(29,58,74,.35)';g.shadowBlur=8*K.q;g.shadowOffsetY=4*K.q;g.strokeStyle=lum>205?'#39305c':'#fff';g.lineWidth=Math.max(7,z*.24);g.strokeText(t,0,0);g.restore();g.fillStyle=c;g.fillText(t,0,0)};
const SUPF={gheata:'frig',zapada:'frig',foc:'panica',noapte:'speriat',raget:'speriat',cut:'panica',cald:'ametit',miere:'scarba',noroi:'scarba',microbi:'scarba',fulger:'panica',vant:'panica',val:'panica',fum:'ametit',spini:'panica',groapa:'panica'};
const fataEr=(h,t)=>{const n=ziu(),F=H.FETE;if(h.fE&&n<h.fE[1])return F[h.fE[0]]||F.wow;if(n<h.tr)return F[/gheata|zapada/.test(dec.n)?'frig':'speriat'];if(h.fl.sup)return F[SUPF[dec.n]&&dec.k>.3?SUPF[dec.n]:'trist'];if(h.fl.dans)return F[sn(t*3)>0?'ras':'cant'];if(h.fl.hai)return F.ras;if(Math.abs(h.vy)>240)return F.wow;if(D.fl.plange&&dec.k>.5)return F.trist;return F.normal};
const erou=(g,i,t,dt)=>{const h=he[i],n=ziu(),[bx,by,bs]=POZ[i];if(h.o<=.01)return;
  const y=h.y+ec.y;h.vy=li(h.vy,(y-h.py)/Math.max(.008,dt),.5);h.py=y;const ua=(n-h.at)/1000,sq=ua<.6?Math.exp(-ua*7)*Math.cos(ua*19)*.17:0,intins=cl(Math.abs(h.vy)/2600,0,.12),mrs=h.fl.mers,dns=h.fl.dans,hai=h.fl.hai,sup=h.fl.sup;
  let dy=0,dr=0;if(mrs)dy=-Math.abs(sn(t*11+i))*7;if(hai&&!dns)dy=-Math.abs(sn(t*8+i*.7))*9;const dx=n<h.tr?sn(t*70+i)*2.6:0,b=sn(t*2.2+i*1.7)*.012;
  // brațele: apucă ce ține în mână, flutură, dansează sau stau
  let aL=-.35+sn(t*2+i)*.07,aR=-.35+sn(t*2.3+i*2)*.07,lL=25,lR=25;const tinta=(x,y,sx)=>{const x0=50+sx*17,u=sx*(x-x0),v=72-y;return[Math.atan2(v,u),cl(Math.hypot(u,v)-6,18,46)]};
  if(mrs){aL=sn(t*11+i)*.7;aR=-sn(t*11+i)*.7}if(sup){aL=1.75;aR=1.75;lL=lR=27}if(n<h.tr){aL=aR=2.2+sn(t*40)*.06;lL=lR=20}if(h.vy<-160||h.vy>260){aL=aR=1+sn(t*26)*.2;lL=lR=30}if(dns){aL=1.1+sn(t*9+i)*.55;aR=1.1-sn(t*9+i)*.55;lL=lR=31}if(hai){aL=1.25+sn(t*13)*.22;aR=1.25-sn(t*13+1)*.22;lL=lR=32}
  let oR=0,oL=0;for(const o of[...L['pf'+i],...L['ps'+i]])if(o.tine&&o.o>.4){if(o.x>=50){[aR,lR]=tinta(o.x-4,o.y+(o.y<-10?26:8),1);oR=1}if(o.x<50||(o.y<-10&&o.x<72)){[aL,lL]=tinta(o.x+4,o.y+(o.y<-10?26:8),-1);oL=1}}
  const am=1-Math.exp(-dt*16);h.aL=li(h.aL,aL,am);h.aR=li(h.aR,aR,am);h.lL=li(h.lL,lL,am);h.lR=li(h.lR,lR,am);h.cap=li(h.cap,cl(-h.vy/3000,-.16,.16)+sn(t*1.6+i*2)*.03+(dns?sn(t*9)*.1:0),am);
  const f=fataEr(h,t),cl0=(t*.24+i*.37)%1,blink=cl0<.035?1:0;
  g.save();g.globalAlpha=h.o;g.translate(bx,by);g.scale(bs,bs);
  // umbra de pe pământ rămâne jos când personajul sare
  const sus=cl(-(y+dy)/150);g.save();g.globalAlpha=.17*(1-sus*.8);g.fillStyle='#1d3a4a';g.beginPath();g.ellipse(h.x,2-ec.y/bs,36*(1-sus*.5),8*(1-sus*.5),0,0,7);if(Math.abs(ec.r)<12&&!L.vfa.length)g.fill();g.restore();
  g.translate(h.x+dx,h.y+dy);if(h.piv)g.translate(0,-55);g.rotate(h.r*RAD);if(h.piv)g.translate(0,55);g.scale(h.s*(1+sq-intins*.6)*(h.sx||.02),h.s*(1-sq+intins+b));g.translate(-50,-111);
  const z=bs*h.s;for(const o of L['ps'+i])pune(g,o,z);
  H.abt(0,0,0,[1,1],210,180,55,55,()=>H.papusi(ACUM[i],{fata:f,aL:h.aL,aR:h.aR,lL:h.lL,lR:h.lR,cap:h.cap,pL:mrs?sn(t*11+i)*.5:0,pR:mrs?-sn(t*11+i)*.5:0,blink,t,look:[.7,-.35],ocupR:oR,ocupL:oL}));
  for(const o of L['pf'+i])pune(g,o,z);g.restore()};
const drag=(g,t,dt,mic)=>{const n=ziu(),f=D.fl,c=culori(),m=li(.66,1,tr.k),dorm=f.doarme,y=dg.y+dS.y+dL.y;D.py=y;
  let F='mari',look=[-.85,.25+sn(t*.9)*.18],spr=.35,pup=.5,lac=0,ob=0;const act=dec.n&&dec.k>.5;if(act)spr=.75;if(f.speriat)F='speriat';else if(f.ametit)F='spirala';else if(dorm)F='inchis';else if(f.vesel){F=(t%2.4)<1.2?'rade':'inimi';ob=.25}else if(f.plange){F='trist';lac=1}if(D.fE&&n<D.fE[1])F=D.fE[0];if(dec.n==='foame'&&act&&F==='mari'){F='rade'}
  const cade=n<D.tr?sn(t*70)*3:0,asc=(dec.n==='ascuns'&&dec.k>.5),ht=sn(t*(dorm?1.1:1.9))*(dorm?.05:.03);
  g.save();g.translate(286+dg.x+dS.x+dL.x+cade,350);const sus=cl(-y/200);g.save();g.globalAlpha=.17*(1-sus*.7);g.fillStyle='#1d3a4a';g.beginPath();g.ellipse(0,0,92*m*(1-sus*.4),13*m,0,0,7);g.fill();g.restore();
  g.translate(0,y);g.rotate((dg.r+dL.r)*RAD);const s=1.36*m*dg.s*dS.s;g.scale(s,s*(1+sn(t*1.9)*.008));g.translate(-124,-216);
  const arip=y<-60||f.fuge?sn(t*(f.fuge?34:15))*.5:sn(t*2.6)*.13+(act?.08:0),cd=sn(t*(f.vesel?7:2.1))*(f.vesel?.16:.06);
  H.abt(0,0,0,[1,1],262,300,16,58,()=>H.dragon({c,F,look,spr,pup,lac,t,cap:(D.cap*RAD)+ht+(dorm?.16:0),falca:Math.max(0,D.falca+(dorm?.06+sn(t*1.1)*.05:0)),aripa:arip,coada:cd,brat:sn(t*2.4)*.07+(f.vesel?sn(t*9)*.2:0),piept:sn(t*1.9)*.12+D.foc*.6,obraz:Math.max(ob,D.foc*.4),foc:D.foc*.9,blink:(t*.21)%1<.03?1:0}),D.al);
  if(D.flash>.02){g.globalAlpha=D.flash*.55;g.globalCompositeOperation='screen';H.abt(0,0,0,[1,1],262,300,16,58,()=>H.dragon({c:['#ffffff','#ffffff','#ffffff','#ffffff'],F,t,cap:D.cap*RAD+ht,falca:Math.max(0,D.falca),aripa:arip,coada:cd}),D.flash*.7);g.globalCompositeOperation='source-over'}
  g.restore();
  if(f.ametit)for(let i=0;i<4;i++){const a=t*3.4+i*1.57,x=(224+dg.x+dS.x)*1,Y=350+y-(258*m*dS.s)+sn(a)*13;H.st5(li(286,x,m)+Math.cos(a)*56*m,Y,9*m,'#ffc53d',a)}};
let cT=[0,0,1];const amC=(a,b,k)=>{const x=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),y=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return'#'+x.map((v,i)=>Math.round(li(v,y[i],k)).toString(16).padStart(2,'0')).join('')},culori=()=>{const [a,b]=cT,k=cT[2];return k>=1?CULD[b]:CULD[a].map((c,i)=>amC(c,CULD[b][i],k))},faza=(f,ms=0)=>{if(!ms){cT=[f,f,1];return}const o={k:0};cT=[cT[1],f,0];tw(o,{k:1},ms);const u=()=>{cT[2]=o.k;if(o.k<1&&cT[1]===f)requestAnimationFrame(u);else cT[2]=1};u()};
// Puiul spectator: se îmbracă după vreme și arată câte steluțe a făcut lovitura.
const HAINE={ploaie:['umbrela',0,-40,.8],cald:['ochelari',0,-11,.62],gheata:['fular',0,8,.62],zapada:['fular',0,8,.62],foc:['ochelari',0,-11,.62],cut:['balon',22,-46,.6],raget:['casti',0,-9,.8],val:['scafandru',0,-9,.6],noapte:['lanterna',22,2,.45],fum:['masca',0,-2,.5],microbi:['masca',0,-2,.5],vant:['zmeu',26,-34,.6],somn:['zzz',22,-24,.5],foame:['lingura',22,2,.55],trist:['floare',22,2,.55],furios:['note',22,-20,.5],zbor:['elicopter',0,-34,.6],ascuns:['lupa',18,-6,.6],groapa:['sapca',0,-20,.6],noroi:['sapca',0,-20,.6],miere:['lingura',22,2,.55],spini:['cizme',20,16,.45],fulger:['umbrela',0,-40,.8],bule:['scafandru',0,-9,.6]};
const puiul=(g,t,mic)=>{if(mic&&tr.k<.02)return;const n=ziu(),a=n<pui.sar;g.save();g.globalAlpha=cl(tr.k*1.4);g.translate(358,410-(a?Math.abs(sn(t*9))*16:0));g.scale(.92,.92*(1+sn(t*3)*.02));g.rotate(a?sn(t*9)*.08:0);H.lipeste(H.des(`<g transform="translate(0-10)">${OBJ.pui}</g>`),.92);const u=HAINE[dec.n];if(u&&dec.k>.3){g.save();g.translate(u[1],u[2]);g.scale(u[3]*dec.k,u[3]*dec.k);H.lipeste(H.des(OBJ[u[0]]),u[3]);g.restore()}
  if(n<pui.pana){const k=cl((n-pui.t0)/260);g.translate(-34,-34);g.scale(k,k);H.lipeste(H.des(`<path d="M0 34V8" stroke="#94603a" stroke-width="5" stroke-linecap="round"/><rect x="-32" y="-22" width="64" height="32" rx="9" fill="#fff8e6"/>`),.9);for(let i=0;i<3;i++)H.st5(-19+i*19,-6,7,i<pui.st?'#ffc53d':'#dcd3bd',0)}g.restore()};
const nota3=(st0,ms=3200)=>{pui.st=st0;pui.t0=ziu()+300;pui.pana=ziu()+ms;if(st0>1)pui.sar=ziu()+1500};
const deseneaza=(g,t,dt,mic)=>{const n=ziu();H.lume(t,dec.n,dec.k);for(const o of toate)if(!o.viu)o.html=null;
  const inain=dec.n==='ascuns'||dec.n==='spini';drag(g,t,dt,mic);
  for(const o of L.asit)pune(g,o,1);for(const o of L.asit2)pune(g,o,1);puiul(g,t,mic);
  g.save();g.translate(ec.x+92,ec.y+410);g.rotate(ec.r*RAD);g.scale(ec.s,ec.s);g.translate(-92,-410);for(const o of L.vsp)pune(g,o,ec.s);erou(g,1,t,dt);erou(g,0,t,dt);for(const o of L.vfa)pune(g,o,ec.s);g.restore();
  if(scutK.v>.02){g.save();g.translate(92,346);g.scale(scutK.v,scutK.v);g.fillStyle='rgba(223,241,251,.32)';g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.ellipse(0,0,98,86,0,0,7);g.fill();g.stroke();g.lineCap='round';g.lineWidth=7;g.beginPath();g.moveTo(-64,-34);g.quadraticCurveTo(-46,-62,-14,-66);g.stroke();g.restore()}
  H.lumeSus(t,dec.n,dec.k);
  part=part.filter(q=>n-q.t<q.ms);for(const q of part){const k=(n-q.t)/q.ms,u=1-(1-k)**3;g.globalAlpha=cl((1-k)*2.2);const x=q.x+q.dx*u,y=q.y+q.dy*u+k*k*26,r=q.z*(1-k*.55);g.fillStyle='#fff';g.beginPath();g.arc(x,y,r+2,0,7);g.fill();g.fillStyle=q.c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.globalAlpha=1;
  inele=inele.filter(q=>n-q.t<q.ms);for(const q of inele){const k=(n-q.t)/q.ms;g.globalAlpha=1-k;g.strokeStyle=q.c;g.lineWidth=8*(1-k)+2;g.beginPath();g.arc(q.x,q.y,q.r*(.1+1.2*(1-(1-k)**2)),0,7);g.stroke()}g.globalAlpha=1;
  for(const o of L.afx)pune(g,o,1);
  if(mic&&tr.k<.5&&arataS){const [x,y,s]=POZ[turnM];g.save();g.globalAlpha=1-tr.k*2;g.translate(x,y-138*s+sn(t*4)*4);H.lipeste(H.des('<path d="M-13-13H13L0 5Z" fill="#ffc53d" stroke="#ffc53d" stroke-width="5" stroke-linejoin="round"/>'),1);g.restore()}
  g.textBaseline='alphabetic';for(const o of L.atxt)pune(g,o,1)};
let ult=0,par=0;const bucla=now=>{merge=0;const vM=cvM&&!cvM.hidden&&!$('joc').hidden,vA=cvA&&!cvA.hidden;if((!vM&&!vA)||document.hidden){ult=0;return}merge=requestAnimationFrame(bucla);const dt0=ult?now-ult:33;if(!vA&&dt0<30)return;ult=now;const dt=Math.min(.05,dt0/1000);T0+=dt;H.pasi();const t0=performance.now();
  if(vA){const W=innerWidth,Hh=innerHeight,q=potriv(cvA,W,Hh),jr=$('ajos')?.getBoundingClientRect(),hr=$('ahud')?.getBoundingClientRect(),sus=(hr?hr.height:90)+4,jos=(jr?jr.top:Hh)+22,a=ar.v?1-Math.exp(-dt*7):1;ar.sus=li(ar.sus,sus,a);ar.jos=li(ar.jos,jos,a);ar.v=1;
    const v=Math.min(W/390,(ar.jos-ar.sus)/402),A={v,ox:W/2-195*v,oy:ar.jos-444*v},r=rama(),k=tr.k,m=k>=1||!r.height?A:vedM(r),V={v:Math.exp(li(Math.log(m.v),Math.log(A.v),k)),ox:0,oy:0};const u=(V.v-m.v)/((A.v-m.v)||1),uu=Math.abs(A.v-m.v)<.01?k:u;V.ox=li(m.ox,A.ox,uu);V.oy=li(m.oy,A.oy,uu);
    gA.setTransform(1,0,0,1,0,0);if(k<1)gA.clearRect(0,0,cvA.width,cvA.height);scena(gA,q,V,k<1?{x:li(r.left,0,k),y:li(r.top,0,k),w:li(r.width,W,k),h:li(r.height,Hh,k),r:32*(1-k)}:null,dt,T0,k<.99);if(inch&&$('joc').hidden)gataInch()}
  else{const r=rama();if(r.bottom>0){const q=potriv(cvM,r.width,r.height),m=vedM({left:0,top:0,width:r.width,height:r.height});scena(gM,q,m,null,dt,T0,true)}}
  lung=li(lung,performance.now()-t0,.08);if(lung>21&&PXm>1&&T0-par>2){PXm=Math.max(1,PXm-.35);par=T0;H.goleste()}};
const porneste=()=>{if(!merge)merge=requestAnimationFrame(bucla)};document.addEventListener('visibilitychange',()=>{if(!document.hidden)porneste()});
let gataI=null;const gataInch=()=>{if(!inch)return;inch=0;const a=$('arena');a.hidden=true;a.innerHTML='';a.className='';cvA=null;tr.k=0;gataI?.();gataI=null};
return{H,R,st,ec,he,dg,dS,dL,D,cam,dec,pui,tr,w,vf,vs,jos,p,am,cls,ech,er,dm,hop,leg,note,dans,trem,tremA,sup,scoate,cadeS,df,dcap,dnu,dda,semne,rage,sperie,inimi,jet,scuipa,stropi,mananca,quake,claxon,nas,pufi,inel,spart,zbor,cutremur,gura,lovit,sare,piru,tremD,leganD,golS,muta,decor,scut,faza,fataD,fataE,uita,nota3,nt,sc,PI,GU,ER,CR,INI,L,
  toate:()=>toate,curataT(){toate.forEach(o=>o.viu&&o.u!=='asit'&&o.off(260));toate=toate.filter(o=>o.viu);scr=[];ech(0,0,320);[0,1].forEach(i=>{er(i,0,0,320);['hai','dans','sup','mers'].forEach(c=>cls(i,c,0));he[i].o=1;he[i].sx=1;he[i].fE=null;he[i].tr=0});dm(0,0,320);df('speriat',0);D.tr=0},
  zero(){STR.forEach(k=>L[k]=[]);toate=[];part=[];inele=[];scr=[];[0,1].forEach(i=>Object.assign(he[i],erouN()));Object.assign(ec,{x:0,y:0,r:0,s:1});Object.assign(dg,{x:0,y:0,r:0,s:1});Object.assign(dS,{x:0,y:0,s:1});Object.assign(dL,{x:0,y:0,r:0});Object.assign(D,{falca:0,cap:0,flash:0,foc:0,fl:{},fE:null,tr:0,al:1});dec.k=0;dec.n=null;cam.pana=0;pui.pana=0;pui.sar=0},
  panzaMica(turn,on){if(!cvM){cvM=document.createElement('canvas');cvM.id='scenaD';$('scena').after(cvM);gM=cvM.getContext('2d');cvM.onclick=e=>{const r=rama(),m=vedM({left:0,top:0,width:r.width,height:r.height}),x=(e.clientX-r.left-m.ox)/m.v;if(x>200){fataD('rade',900);dcap([0,-8,8,0],600)}else{const i=x>92?1:0;cls(i,'hai',1);sare(i);setTimeout(()=>cls(i,'hai',0),900)}K.atins?.(e)}}cvM.hidden=!on;$('scena').toggleAttribute('hidden',!!on);turnM=turn;arataS=1;if(on)porneste()},
  sageata(x){arataS=x},
  deschide(ms=720){const a=$('arena');cvA=a.querySelector('canvas');gA=cvA.getContext('2d');inch=0;gataI=null;ar.v=0;const j=!$('joc').hidden&&cvM&&!cvM.hidden;tr.k=j?0:1;porneste();return j?tw(tr,{k:1},ms,'cubic-bezier(.45,0,.2,1)'):Promise.resolve()},
  inchide(ms=560){inch=1;if($('joc').hidden||!cvM||cvM.hidden)return gataInch();tw(tr,{k:0},ms,'cubic-bezier(.45,0,.2,1)').then(()=>gataInch())},
  opreste:gataInch,inchizand:()=>!!inch,bucla:porneste}};
