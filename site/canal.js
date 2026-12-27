// Canalele prin care vorbesc telefoanele: deschideCanal(fel, cod, gazda, laMesaj) → {trimite(obiect), inchide()}
// net: Supabase Realtime (pe site și în aplicație) sau capabilitatea „room” (în Claude). lan: aplicația de Android, fără internet.
const CONF=window.KIDSTRIVIA||{};
async function deschideCanal(fel,cod,gazda,la){
  if(fel==='lan'){const L=window.KidsLAN;return new Promise((ok,nu)=>{const t=setTimeout(()=>{window.kidsLan=null;L.inchide();nu(Error('gol'))},7000);
    window.kidsLan=(ce,x)=>{if(ce==='gata'){clearTimeout(t);ok({trimite:m=>L.trimite(JSON.stringify(m)),inchide:()=>{window.kidsLan=null;L.inchide()}})}else if(ce==='eroare'){clearTimeout(t);nu(Error(x))}else if(ce==='mesaj'){try{la(JSON.parse(x))}catch{}}};gazda?L.gazda(cod):L.intra(cod)})}
  if(CONF.url){const ws=new WebSocket(`${CONF.url.replace('http','ws')}/realtime/v1/websocket?apikey=${encodeURIComponent(CONF.cheie)}&vsn=1.0.0`),top='realtime:kidstrivia-'+cod;let n=0,bat;const pune=(event,payload,topic=top)=>ws.readyState===1&&ws.send(JSON.stringify({topic,event,payload,ref:String(++n),join_ref:'1'}));
    return new Promise((ok,nu)=>{const t=setTimeout(()=>{ws.close();nu(Error('timp'))},9000);ws.onerror=()=>{clearTimeout(t);nu(Error('net'))};
      ws.onopen=()=>{pune('phx_join',{config:{broadcast:{ack:false,self:false},presence:{key:''},private:false}});bat=setInterval(()=>pune('heartbeat',{},'phoenix'),25000)};
      ws.onclose=()=>clearInterval(bat);
      ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.event==='phx_reply'&&m.topic===top&&m.ref==='1'){clearTimeout(t);m.payload.status==='ok'?ok({trimite:x=>pune('broadcast',{type:'broadcast',event:'k',payload:x}),inchide:()=>{pune('phx_leave',{});setTimeout(()=>ws.close(),150)}}):nu(Error('refuz'))}else if(m.event==='broadcast'&&m.topic===top&&m.payload?.payload)la(m.payload.payload)}})}
  const room=await Promise.race([Promise.resolve(window.claude?.use?.('room')??null).catch(()=>null),new Promise(r=>setTimeout(r,12000,null))]);if(!room)throw Error('fara');
  const c=await room.join('kidstrivia-'+cod);c.on('k',m=>{if(!m.sameTab&&m.data?.t)la(m.data)});return{trimite:m=>{Promise.resolve(c.emit('k',m)).catch(()=>{})},inchide:()=>c.leave?.()}}
