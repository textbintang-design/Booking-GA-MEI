/* ===== edit & hapus: booking, pengembalian, pengaduan ===== */

/* kode berikutnya; penghitung naik terus sehingga kode yang sudah dihapus tidak dipakai lagi */
function nextCode(kind){
 S.seq[kind]=(S.seq[kind]||0)+1;
 return (kind==='bk'?'BK-':'BT-')+String(S.seq[kind]).padStart(4,'0')}

/* satu booking tersimpan di beberapa tempat (daftar booking, riwayat booking, riwayat pengembalian); samakan semuanya */
function syncBooking(b){
 S.history.forEach(h=>{if(h.code!==b.code)return;
  if(h.type==='booking'){h.data={...b};h.carId=b.carId}
  if(h.type==='return'&&h.data)h.data.booking={...b}})}

const modHead=t=>`<div style="display:flex;justify-content:space-between;align-items:center"><h3>${t}</h3><button class="x" data-close aria-label="Tutup">×</button></div>`;
const modActs=`<div class="acts"><button type="button" class="btn out sm" data-close>Batal</button><button class="btn sm" type="submit">Simpan</button></div>`;
const editBar=(a,b)=>`<div class="acts"><button type="button" class="btn del sm" id="${a}">Hapus</button><button type="button" class="btn sm" id="${b}">Edit</button></div>`;

/* ---------- booking ---------- */
function editBooking(b,done){
 const active=b.status!=='Selesai';
 const cars=S.cars.filter(c=>c.id===b.carId||(active&&c.status==='Tersedia'));
 const o=modal(`${modHead('Edit booking '+b.code)}<form id="fe" novalidate>
  ${fld('en','Nama',`<input class="inp" id="en" value="${esc(b.name)}">`)}
  ${fld('ew','No. WhatsApp',`<input class="inp" id="ew" inputmode="tel" value="${esc(b.wa)}">`)}
  ${fld('eb','Tujuan perjalanan',`<input class="inp" id="eb" value="${esc(b.tujuan)}">`)}
  ${fld('ek','Keperluan',`<select class="inp" id="ek">${opts(PERLU,b.perlu,'Pilih keperluan')}</select>`)}
  ${fld('et','Tanggal',`<input class="inp" id="et" type="date" value="${b.tgl}">`)}
  <div class="row">${fld('em','Berangkat',`<select class="inp" id="em">${opts(TIMES,b.j1,'Pilih')}</select>`)}${fld('es','Kembali',`<select class="inp" id="es">${opts(TIMES,b.j2,'Pilih')}</select>`)}</div>
  ${fld('ep','Jumlah penumpang',`<select class="inp" id="ep">${opts([1,2,3,4,5,6,7].map(String),String(b.pen),'Pilih jumlah')}</select>`)}
  ${active?fld('ec','Mobil',`<select class="inp" id="ec">${cars.map(c=>`<option value="${c.id}"${c.id===b.carId?' selected':''}>${esc(c.name)} · ${c.plate}</option>`).join('')}</select>`):''}
  ${modActs}</form>`);
 fixBad(o);
 $('#fe',o).onsubmit=e=>{e.preventDefault();const v=id=>$('#'+id,o).value.trim();
  const wa=v('ew').replace(/[\s-]/g,'');
  const cid=active?v('ec'):b.carId,nc=car(cid);
  const errs=validate([
   ['en',v('en').length<3?'Nama minimal 3 huruf':null],
   ['ew',!/^(08|\+?628)\d{8,12}$/.test(wa)?'No. WhatsApp tidak valid (contoh 081234567890)':null],
   ['eb',v('eb').length<3?'Tujuan perjalanan wajib diisi':null],
   ['ek',!v('ek')?'Pilih keperluan perjalanan':null],
   ['et',!v('et')?'Tanggal wajib diisi':(v('et')<today()&&v('et')!==b.tgl?'Tanggal tidak boleh sudah lewat':null)],
   ['em',!v('em')?'Pilih jam berangkat':null],
   ['es',!v('es')?'Pilih jam kembali':(v('em')&&v('es')<=v('em')?'Jam kembali harus setelah jam berangkat':null)],
   ['ep',!v('ep')?'Pilih jumlah penumpang':(nc&&+v('ep')>nc.seats?`${nc.name} hanya ${nc.seats} kursi`:null)]]);
  if(errs.length)return errorBox(errs);
  if(cid!==b.carId){const old=car(b.carId);if(old&&old.status==='Dipakai')old.status='Tersedia';nc.status='Dipakai';b.carId=cid;b.kmAwal=nc.km}
  Object.assign(b,{name:v('en'),wa,tujuan:v('eb'),perlu:v('ek'),tgl:v('et'),j1:v('em'),j2:v('es'),pen:+v('ep')});
  syncBooking(b);save();o.close();toast('Booking diperbarui','ok');done&&done()}}

function delBooking(b,done){
 const c=car(b.carId),fin=b.status==='Selesai';
 confirmBox({title:`Hapus booking ${b.code}?`,
  body:(fin?'Booking ini sudah selesai. Data booking dan data pengembaliannya akan dihapus dari riwayat.':`${esc(c.name)} · ${c.plate} akan kembali berstatus Tersedia.`)+'<br>Tindakan ini tidak bisa dibatalkan.',
  ok:'Ya, hapus',onOk:()=>{
   S.bookings=S.bookings.filter(x=>x.code!==b.code);
   S.history=S.history.filter(h=>!(h.code===b.code&&(h.type==='booking'||h.type==='return')));
   if(!fin&&c&&c.status==='Dipakai')c.status='Tersedia';
   save();toast('Booking dihapus','ok');done&&done()}})}

/* ---------- pengembalian ---------- */
function editReturn(h,done){
 const d=h.data,ph={...d.photos};let face=d.face;
 const slots=()=>[...RSLOT.filter(l=>ph[l]).map(l=>[l,ph[l],'environment']),...(face?[['Absen wajah',face,'user']]:[])];
 const o=modal(`${modHead('Edit pengembalian '+h.code)}<form id="fe" novalidate>
  ${fld('rk','KM akhir',`<input class="inp" id="rk" inputmode="numeric" value="${d.kmAkhir}">`)}
  ${fld('rb','Posisi bensin',`<select class="inp" id="rb">${opts(FUEL,d.fuel,'Pilih posisi jarum bensin')}</select>`)}
  <div class="row">${fld('rl','Isi bensin (liter)',`<input class="inp" id="rl" inputmode="decimal" value="${d.liter||0}">`)}${fld('rr','Biaya (Rp)',`<input class="inp" id="rr" inputmode="numeric" value="${d.biaya||0}">`)}</div>
  <h2 style="margin-top:14px">Foto <span class="sub" style="font-weight:400">· ketuk untuk ganti</span></h2><div class="ph" id="rph"></div>
  ${modActs}</form>`);
 fixBad(o);
 const draw=()=>{const g=$('#rph',o);
  g.innerHTML=slots().map(([l,src],i)=>`<button type="button" class="slot has" data-i="${i}"><img src="${esc(src)}" alt="${esc(l)}"><span class="tag">${esc(l)}</span></button>`).join('');
  g.querySelectorAll('.slot').forEach(b=>b.onclick=async()=>{const [l,,cap]=slots()[+b.dataset.i];
   const n=await pickPhoto(cap);if(!n)return;
   if(l==='Absen wajah')face=n;else ph[l]=n;toast(`Foto ${l} diganti`,'ok',1800);draw()})};
 draw();
 $('#fe',o).onsubmit=e=>{e.preventDefault();const v=id=>$('#'+id,o).value;
  const kmv=v('rk').replace(/\D/g,''),lit=parseFloat((v('rl')||'0').replace(',','.')),rp=v('rr').replace(/\D/g,'');
  const errs=validate([
   ['rk',!kmv?'KM akhir wajib diisi':(+kmv<d.kmAwal?`KM akhir tidak boleh kurang dari KM awal (${nf(d.kmAwal)})`:null)],
   ['rb',!v('rb')?'Pilih posisi bensin':null],
   ['rl',isNaN(lit)||lit<0?'Liter tidak valid':(lit>80?'Isi bensin tidak masuk akal (maks 80 liter)':null)],
   ['rr',lit>0&&!rp?'Biaya wajib diisi jika isi bensin':null]]);
  if(errs.length)return errorBox(errs);
  const c=car(h.carId);
  if(c&&c.km===d.kmAkhir){c.km=+kmv;c.fuel=v('rb')}               // mobil ikut diperbarui hanya jika ini pengembalian terakhirnya
  Object.assign(d,{kmAkhir:+kmv,tempuh:+kmv-d.kmAwal,fuel:v('rb'),liter:lit||0,biaya:+rp||0,photos:ph,face});
  save();o.close();toast('Pengembalian diperbarui','ok');done&&done()}}

function delReturn(h,done){
 const b=S.bookings.find(x=>x.code===h.code),c=car(h.carId);
 if(b&&S.bookings.some(x=>x.code!==b.code&&x.carId===b.carId&&x.status!=='Selesai'))
  return modal(`<h3 style="color:var(--er)">Belum bisa dihapus</h3><div class="sub">${esc(c.name)} · ${c.plate} sedang dipakai booking lain. Hapus pengembalian ini setelah mobilnya dikembalikan.</div><div class="acts"><button class="btn sm" data-close>Mengerti</button></div>`);
 confirmBox({title:`Hapus pengembalian ${h.code}?`,
  body:'Data pengembalian dihapus dan booking kembali berstatus <b>Dipakai</b>, supaya pengembalian bisa diisi ulang dengan benar.<br>Tindakan ini tidak bisa dibatalkan.',
  ok:'Ya, hapus',onOk:()=>{
   S.history=S.history.filter(x=>x.id!==h.id);
   if(b){b.status='Dipakai';if(c){c.status='Dipakai';if(c.km===h.data.kmAkhir){c.km=b.kmAwal;if(h.data.prevFuel)c.fuel=h.data.prevFuel}}syncBooking(b)}
   save();toast('Pengembalian dihapus, booking dibuka lagi','ok');done&&done()}})}

/* ---------- pengaduan ---------- */
function editHelp(h,done){
 const d=h.data,c=car(h.carId);let phs=[...d.photos];
 const g=Object.assign({},DMG);if(KIND_EXTRA[c.kind])g['Khusus '+c.name.split(' ')[0]]=KIND_EXTRA[c.kind];
 const o=modal(`${modHead('Edit pengaduan '+h.code)}<div class="sub">${esc(c.name)} · ${c.plate}</div><form id="fe" novalidate>
  ${fld('hj','Jenis kerusakan / pengaduan',`<select class="inp" id="hj"><option value="">Pilih jenis masalah</option>${Object.keys(g).map(k=>`<optgroup label="${k}">${g[k].map(x=>`<option${x===d.jenis?' selected':''}>${x}</option>`).join('')}</optgroup>`).join('')}</select>`)}
  ${fld('hk','Ceritakan masalahnya',`<textarea class="inp" id="hk" maxlength="400">${esc(d.cerita)}</textarea>`)}
  <h2 style="margin-top:14px">Foto bukti <span class="sub" style="font-weight:400">· maks 4</span></h2><div class="ph" id="hpe"></div><div class="err" id="e_hpe">Minimal 1 foto bukti</div>
  ${modActs}</form>`);
 fixBad(o);
 const draw=()=>{const gp=$('#hpe',o);
  gp.innerHTML=phs.map((p,i)=>`<div class="slot has"><img src="${esc(p)}" alt="Bukti ${i+1}"><span class="tag">Bukti ${i+1}</span><span class="rm" data-i="${i}">×</span></div>`).join('')+(phs.length<4?`<button type="button" class="slot" id="adde">${ic('cam',24)}<span>Tambah foto</span></button>`:'');
  const a=$('#adde',o);if(a)a.onclick=async()=>{const n=await pickPhoto();if(n){phs.push(n);$('#e_hpe',o).classList.remove('on');draw()}};
  gp.querySelectorAll('.rm').forEach(r=>r.onclick=()=>{phs.splice(+r.dataset.i,1);draw()})};
 draw();
 $('#fe',o).onsubmit=e=>{e.preventDefault();const tx=$('#hk',o).value.trim();
  const errs=validate([['hj',!$('#hj',o).value?'Pilih jenis kerusakan atau pengaduan':null],['hk',tx.length<10?'Ceritakan masalah minimal 10 huruf':null]]);
  if(!phs.length){errs.push('Unggah minimal 1 foto bukti');$('#e_hpe',o).classList.add('on')}
  if(errs.length)return errorBox(errs);
  h.title=$('#hj',o).value;Object.assign(d,{jenis:h.title,cerita:tx,photos:[...phs]});
  save();o.close();toast('Pengaduan diperbarui','ok');done&&done()}}

function delHelp(h,done){
 confirmBox({title:`Hapus pengaduan ${h.code}?`,body:`${esc(h.title)}<br>Tindakan ini tidak bisa dibatalkan.`,ok:'Ya, hapus',onOk:()=>{
  S.history=S.history.filter(x=>x.id!==h.id);save();toast('Pengaduan dihapus','ok');done&&done()}})}

/* ---------- pintu masuk dari halaman Riwayat ---------- */
function editItem(h){
 if(h.type==='booking'){const b=S.bookings.find(x=>x.code===h.code);return b?editBooking(b,route):toast('Data booking tidak ditemukan','er')}
 (h.type==='return'?editReturn:editHelp)(h,route)}
function delItem(h){
 if(h.type==='booking'){const b=S.bookings.find(x=>x.code===h.code);
  if(b)return delBooking(b,route);
  return confirmBox({title:`Hapus ${h.code} dari riwayat?`,body:'Tindakan ini tidak bisa dibatalkan.',ok:'Ya, hapus',onOk:()=>{S.history=S.history.filter(x=>x.id!==h.id);save();route()}})}
 (h.type==='return'?delReturn:delHelp)(h,route)}
