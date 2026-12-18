R['#/kembali']=()=>{ret={ph:{},face:null,faceAt:null,gps:null};
 const act=[...S.bookings].reverse().find(b=>b.status!=='Selesai');
 return `<div class="brand">Diisi setelah perjalanan</div><h1>Kembalikan Mobil</h1><div class="sub" id="info">${act?'Masukkan kode booking atau No. WhatsApp':'Belum ada mobil yang sedang dipakai'}</div>
 <form id="f4" novalidate>
 ${fld('kb','Kode booking atau No. WhatsApp',`<input class="inp" id="kb" placeholder="BK-0001 atau 08xx" value="${act?act.code:''}" autocomplete="off">`)}
 <div class="card" id="bi" style="margin-top:10px;display:none"></div>
 ${fld('km','KM akhir',`<input class="inp" id="km" inputmode="numeric" placeholder="Contoh 12.512">`)}
 ${fld('bb','Posisi bensin',`<select class="inp" id="bb">${opts(FUEL,'','Pilih posisi jarum bensin')}</select>`)}
 <div class="row">${fld('l','Isi bensin (liter)',`<input class="inp" id="l" inputmode="decimal" placeholder="0">`)}${fld('rp','Biaya (Rp)',`<input class="inp" id="rp" inputmode="numeric" placeholder="0">`)}</div>
 <h2>Foto saat pulang <span class="sub" style="font-weight:400">· ketuk untuk upload</span></h2>
 <div class="ph">${RSLOT.map((l,i)=>slotHtml('ps'+i,l,null)).join('')}</div><div class="err" id="e_ps">Lengkapi keempat foto</div>
 <h2>Absen wajah pengembalian</h2>
 <div class="card"><div class="clock" id="clk"></div><div class="sub" style="text-align:center" id="dt"></div>
 <button type="button" class="face" id="face">Posisikan wajah<br>(ketuk untuk foto)</button><div class="err" id="e_face" style="text-align:center">Absen wajah wajib</div>
 <div class="kv"><span>Lokasi</span><b id="gps">Belum direkam</b></div><div class="kv"><span>Jam kembali</span><b id="jr">Belum direkam</b></div>
 <button type="button" class="btn out sm" id="snap" style="margin-top:10px">${ic('cam',20)} Ambil foto dan rekam jam</button></div>
 <button class="btn" style="margin-top:22px" type="submit">Selesaikan perjalanan</button></form>`};
R['#/kembali!']=m=>{const f=$('#f4',m);fixBad(f);
 const clk=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');const c=$('#clk');if(!c)return clearInterval(tm);c.textContent=`${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;$('#dt').textContent=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][d.getDay()]+', '+fd(today())};
 clk();const tm=setInterval(clk,1000);
 const showB=()=>{const b=findBooking($('#kb').value||''),bi=$('#bi');if(!b){bi.style.display='none';return null}
  const c=car(b.carId);bi.style.display='block';bi.innerHTML=`<div class="kv"><span>Booking</span><b>${b.code} · ${esc(b.name)}</b></div><div class="kv"><span>Mobil</span><b>${esc(c.name)} · ${c.plate}</b></div><div class="kv"><span>KM awal</span><b>${nf(b.kmAwal)}</b></div>`;return b};
 $('#kb').oninput=showB;showB();
 const redraw=()=>{RSLOT.forEach((l,i)=>{$('#ps'+i).outerHTML=slotHtml('ps'+i,l,ret.ph[l]);});bindSlots()};
 const bindSlots=()=>RSLOT.forEach((l,i)=>{const s=$('#ps'+i);s.onclick=async e=>{
   if(e.target.dataset.rm){delete ret.ph[l];toast(`Foto ${l} dihapus`);return redraw()}
   const d=await pickPhoto('environment');if(d){ret.ph[l]=d;$('#e_ps').classList.remove('on');toast(`Foto ${l} tersimpan`,'ok',1800);redraw()}}});
 bindSlots();
 const faceShot=async()=>{const d=await pickPhoto('user');if(!d)return;ret.face=d;ret.faceAt=Date.now();
  const fe=$('#face');fe.classList.add('has');fe.innerHTML=`<img src="${d}" alt="Foto wajah">`;mark('face',null);$('#e_face').classList.remove('on');
  const dt=new Date(ret.faceAt);$('#jr').textContent=`${String(dt.getHours()).padStart(2,'0')}.${String(dt.getMinutes()).padStart(2,'0')}`;
  toast('Absen wajah terekam','ok');
  if(navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>{ret.gps=`${p.coords.latitude.toFixed(4)}, ${p.coords.longitude.toFixed(4)}`;const g=$('#gps');if(g)g.textContent=ret.gps},()=>{const g=$('#gps');if(g)g.textContent='Lokasi tidak diizinkan'},{timeout:6000});
  else $('#gps').textContent='Tidak tersedia'};
 $('#face').onclick=faceShot;$('#snap').onclick=faceShot;
 f.onsubmit=e=>{e.preventDefault();
  const b=findBooking($('#kb').value||'');const kmv=$('#km').value.replace(/\D/g,'');const lit=parseFloat(($('#l').value||'0').replace(',','.'));const rp=$('#rp').value.replace(/\D/g,'');
  const miss=RSLOT.filter(l=>!ret.ph[l]);
  const errs=validate([
   ['kb',!$('#kb').value.trim()?'Isi kode booking atau No. WhatsApp':(!b?'Booking tidak ditemukan atau sudah selesai':null)],
   ['km',!kmv?'KM akhir wajib diisi':(b&&+kmv<b.kmAwal?`KM akhir tidak boleh kurang dari KM awal (${nf(b.kmAwal)})`:null)],
   ['bb',!$('#bb').value?'Pilih posisi bensin':null],
   ['l',isNaN(lit)||lit<0?'Liter tidak valid':(lit>80?'Isi bensin tidak masuk akal (maks 80 liter)':null)],
   ['rp',lit>0&&!rp?'Biaya wajib diisi jika isi bensin':null]]);
  if(miss.length){errs.push('Foto belum lengkap: '+miss.join(', '));$('#e_ps').classList.add('on');RSLOT.forEach((l,i)=>$('#ps'+i).classList.toggle('bad',!ret.ph[l]))}
  if(!ret.face){errs.push('Absen wajah wajib diambil');$('#face').classList.add('bad');$('#e_face').classList.add('on')}
  if(errs.length)return errorBox(errs);
  const c=car(b.carId);
  confirmBox({title:'Selesaikan perjalanan?',body:`${b.code} · ${esc(c.name)} · ${c.plate}<br>Jarak tempuh <b>${nf(+kmv-b.kmAwal)} km</b> · bensin ${$('#bb').value}`,ok:'Ya, selesaikan',onOk:()=>{
   const rep={prevFuel:c.fuel,kmAwal:b.kmAwal,kmAkhir:+kmv,tempuh:+kmv-b.kmAwal,fuel:$('#bb').value,liter:lit||0,biaya:+rp||0,photos:{...ret.ph},face:ret.face,jam:ret.faceAt,gps:ret.gps,booking:b};
   c.km=+kmv;c.fuel=$('#bb').value;c.status='Tersedia';b.status='Selesai';
   S.history.push({id:'h'+Date.now(),type:'return',code:b.code,title:'Pengembalian selesai',carId:c.id,at:Date.now(),status:'Selesai',data:rep});
   save();toast('Pengembalian tercatat di riwayat','ok');location.hash='#/riwayat'}}) }};
