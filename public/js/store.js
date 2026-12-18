/* state: data bersama di server, draft per perangkat */
let S, etag=null, lastShared='', queue=Promise.resolve(), pending=0;
const shared=()=>JSON.stringify({cars:S.cars,bookings:S.bookings,history:S.history,seq:S.seq});
const api=(path,opt)=>fetch('/api/'+path,opt);
async function pull(){
  const r=await api('state'); if(!r.ok)throw new Error(r.status);
  const j=await r.json(); etag=j.etag;
  const local=JSON.parse(localStorage.getItem('mei-local')||'{}');
  S={...JSON.parse(JSON.stringify(SEED)),history:[],...local,...(j.data||{})};
  /* penghitung kode: naik terus, tidak turun saat ada yang dihapus (data lama: mulai dari kode terbesar yang ada) */
  const num=(c,p)=>{const m=String(c||'').match(new RegExp('^'+p+'-(\\d+)$'));return m?+m[1]:0};
  S.seq={bk:0,bt:0,...S.seq};
  S.bookings.forEach(b=>S.seq.bk=Math.max(S.seq.bk,num(b.code,'BK')));
  S.history.forEach(h=>{if(h.type==='help')S.seq.bt=Math.max(S.seq.bt,num(h.code,'BT'));else S.seq.bk=Math.max(S.seq.bk,num(h.code,'BK'))});
  if(!j.data){
    const c=S.cars.find(x=>x.id==='c4'); c.name='Unit B 1396 JFM'; c.kind='kosong';
    S.history=[{id:'h0',type:'booking',code:'BK-0001',title:'Booking disetujui',carId:'c2',at:S.bookings[0].at,status:'Disetujui',data:S.bookings[0]}];
    lastShared=''; save()}
  else lastShared=shared()}
function save(){
  localStorage.setItem('mei-local',JSON.stringify({draft:S.draft,sel:S.sel,sel2:S.sel2}));
  const body=shared(); if(body===lastShared)return;
  lastShared=body; pending++;
  queue=queue.then(async()=>{
    const r=await api('state',{method:'PUT',body:JSON.stringify({etag,data:JSON.parse(body)})});
    if(r.status===409){await pull();route();toast('Data baru saja diubah orang lain. Silakan ulangi.','er',7000);return}
    if(!r.ok)throw new Error(r.status);
    etag=(await r.json()).etag;
  }).catch(()=>{lastShared='';toast('Gagal menyimpan ke server. Cek internet.','er',7000)}).finally(()=>pending--)}
