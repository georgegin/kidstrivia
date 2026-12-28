// „Bucătăria mea”: rețetele, economia și tot ce se rostește (pachetul de voce „b”).
// Prețurile din meniu și ingredientele sunt ca în realitate; chiria și curentul sunt scalate la o zi de joc (12–20 de clienți).
const BECO=(()=>{
// [nume rostit, preț, cât costă ingredientele, puse înainte de cuptor, puse după, cum se așază]
const PIZZA={
margherita:['Margherita',34,10,['sos','mozzarella','busuioc'],[]],
prosciutto:['Prosciutto e funghi',39,13,['sos','mozzarella','sunca','ciuperca'],[]],
salami:['cu salam',38,12,['sos','mozzarella','salam'],[]],
vegetariana:['Vegetariana',37,11,['sos','mozzarella','ardei','ciuperca','porumb','masline'],[]],
stagioni:['Quattro stagioni',42,14,['sos','mozzarella','sunca','ciuperca','anghinare','masline'],[],'sfert'],
ton:['cu ton',38,13,['sos','mozzarella','ton','ceapa','masline'],[]],
rucola:['Prosciutto și rucola',44,15,['sos','mozzarella'],['prosciutto','rucola','parmezan']],
formaggi:['Quattro formaggi',45,16,['mozzarella','gorgonzola','parmezan','cascaval'],[]]};
const START=['margherita','prosciutto','salami'],NOI=['vegetariana','stagioni','ton','rucola','formaggi'];
const ING={sos:'sosul de roșii',mozzarella:'mozzarella',busuioc:'busuiocul',sunca:'șunca',ciuperca:'ciupercile',salam:'salamul',masline:'măslinele',ardei:'ardeiul',porumb:'porumbul',anghinare:'anghinarea',ton:'tonul',ceapa:'ceapa',prosciutto:'prosciutto',rucola:'rucola',parmezan:'parmezanul',gorgonzola:'gorgonzola',cascaval:'cașcavalul'};
// Doar schimbări care au rost la rețeta respectivă.
const FARA={busuioc:'Fără busuioc, te rog!',ciuperca:'Fără ciuperci, te rog!',masline:'Fără măsline, te rog!',ceapa:'Fără ceapă, te rog!',ardei:'Fără ardei, te rog!',porumb:'Fără porumb, te rog!',anghinare:'Fără anghinare, te rog!'};
const MULT={masline:'Cu multe măsline!',ciuperca:'Cu multe ciuperci!',mozzarella:'Cu multă mozzarella!',porumb:'Cu mult porumb!',salam:'Cu mult salam!',sunca:'Cu multă șuncă!',ton:'Cu mult ton!'},EXTRA=[3,2]; // [cât plătește clientul, cât costă]
const CARNE=['sunca','salam','prosciutto','ton'];
const SUC=[10,4],ZI={chirie:90,curent:30};
// ce se cumpără: [nume rostit, preț, ce aduce, clienți mai deși]
const CUMPAR={reteta:['O rețetă nouă',120,'Ai o pizza nouă în meniu!',.02],muzica:['Muzică',250,'Clienții au mai multă răbdare!',.03],firma:['O firmă luminoasă',650,'Vin mai mulți clienți!',.12],frigider:['Un frigider cu sucuri',900,'Acum vinzi și suc!',0],terasa:['O terasă',1600,'Încap mai mulți clienți!',.18],cuptor:['Un cuptor dublu',2800,'Coci două pizza deodată!',.1]};
const ORAS=[['pizzerie','Pizzerie','#d9432f','#ffe1c2',0],['burgeri','Burgeri','#e5641a','#ffe9a8',4000],['clatite','Clătite','#d9437f','#fbd7e6',2500],['gelaterie','Gelaterie','#7a5cf0','#e6dcfb',3500],['mexican','Mexican','#3f9142','#d3efd0',4500],['paste','Paste','#2272cf','#d5e6fb',6000]];
return{PIZZA,START0:START,NOI,ING,FARA,MULT,EXTRA,CARNE,SUC,ZI,CUMPAR,ORAS,START:300}})();
const pizzaV=(k,i=0)=>`${i?'Și':'Vreau'} o pizza ${BECO.PIZZA[k][0]}!`,leiB=n=>n===1?'un leu':n%100>0&&n%100<20?`${n} lei`:`${n} de lei`,sutaB=n=>['','O sută','Două sute','Trei sute','Patru sute','Cinci sute','Șase sute','Șapte sute','Opt sute','Nouă sute'][n],mieB=n=>n===1?'O mie':`${['','','Două','Trei','Patru','Cinci','Șase','Șapte','Opt','Nouă'][n]||n} ${n>19?'de ':''}mii`;
// 1.479 de lei se rostește din bucăți: „O mie”, „patru sute”, „79 de lei.”
const banV=n=>{const m=n/1000|0,s=n%1000/100|0,r=n%100;return n<=120?[leiB(n)+'.']:[...(m?[mieB(m)+(s||r?',':' de lei.')]:[]),...(s?[sutaB(s)+(r?',':' de lei.')]:[]),...(r?[leiB(r)+'.']:[])]};
const ZBUC={oras:'Unde gătim azi?',curand:'Se deschide în curând!',deschide:'Bună dimineața! Atinge semnul și deschidem!',coca:'Pune aluatul pe masă!',aluat:'Întinde aluatul cu sucitorul!',sos:'Pune sosul de roșii!',intinde:'Întinde sosul cu degetul!',cuptor:'Pune pizza la cuptor!',scoate:'E gata! Scoate pizza!',putin:'Încă puțin!',ars:'Vai, s-a ars! Facem alta!',cutie:'Închide cutia!',cui:'Cui îi dai pizza?',altul:'Nu este a mea!',nu:'Nu am cerut asta!',ajunge:'Ajunge atât!',suc:'Și un suc, te rog!',dasuc:'Dă-i și sucul!',carne:'Nu mănânc carne. Ce îmi recomanzi?',ciuperci:'Îmi plac ciupercile. Ce îmi recomanzi?',peste:'Îmi place peștele. Ce îmi recomanzi?',multum:'Mulțumesc! Ce bună este!',grabit:'Mi-e tare foame!',pranz:'Este ora prânzului! Vine multă lume!',
dragon:'A venit dragonul flămând!',vreadr:'Vreau o pizza cu salam! O coc eu!',coace:'Dragonule, coace pizza!',satul:'Ce bună a fost! M-am săturat!',
inchis:'Este ora zece seara. Închidem!',numara:'Atinge bancnotele și le numărăm!',card:'Banii plătiți cu cardul:',ingr:'Ingredientele au costat:',chirie:'Chiria și curentul au costat:',castig:'Câștigul de azi:',cumperi:'Ce cumperi pentru pizzerie?',strangem:'Mai trebuie să strângem bani!',ai:'Îl ai deja!',maine:'Gata pe ziua de azi!'};
const ZPLT={pune:'Pune banii în sertar!',costa:'Costă',iti:'Îți dau',rest:'Dă-i restul!',mult:'E prea mult!',numara:'Mai numără o dată!',cucard:'Plătesc cu cardul!',scrie:'Scrie suma de pe bon!',verde:'Apasă butonul verde!',bon:'Uită-te pe bon!',atinge:'Acum, atinge cardul!',ok:'Plata a mers!',multum:'Mulțumesc!'};
const texteBuc=()=>[...Object.values(ZBUC),...Object.values(ZPLT),'Bucătăria mea.','Ce zi grozavă la pizzerie!','Joacă din nou.',...Object.keys(BECO.PIZZA).flatMap(k=>[pizzaV(k),pizzaV(k,1),`Pizza ${BECO.PIZZA[k][0]}.`]),...Object.values(BECO.ING).map(x=>`Pune ${x}!`),...Object.values(BECO.FARA),...Object.values(BECO.MULT),...Object.values(BECO.CUMPAR).flatMap(c=>[c[0]+'!',c[2]]),...BECO.ORAS.map(o=>o[1]+'!'),
...Array.from({length:120},(_,i)=>leiB(i+1)+'.'),...[1,2,3,4,5,6,7,8,9].flatMap(n=>[sutaB(n)+',',sutaB(n)+' de lei.',mieB(n)+',',mieB(n)+' de lei.']),'0!'];
if(typeof module!=='undefined')module.exports={...BECO,texteBuc,banV};
