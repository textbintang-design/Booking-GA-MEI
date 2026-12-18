/* ----- Booking langkah 1 ----- */
const TIMES=[];for(let h=6;h<=22;h++){TIMES.push(String(h).padStart(2,'0')+':00');if(h<22)TIMES.push(String(h).padStart(2,'0')+':30')}
R['#/booking']=()=>{const d=S.draft||{};
 return `<div class="brand">Langkah 1 dari 3</div><h1>Booking Mobil</h1><div class="sub">Isi data perjalanan</div><div class="prog"><i style="width:33%"></i></div>
 <form id="f1" novalidate>
 ${fld('n','Nama',`<input class="inp" id="n" autocomplete="name" placeholder="Nama lengkap" value="${esc(d.name||'')}">`)}
 ${fld('w','No. WhatsApp',`<input class="inp" id="w" inputmode="tel" placeholder="08xx-xxxx-xxxx" value="${esc(d.wa||'')}">`)}
 ${fld('b','Tujuan perjalanan',`<input class="inp" id="b" placeholder="Contoh: Bandara Soekarno-Hatta" value="${esc(d.tujuan||'')}">`)}
 ${fld('k','Keperluan',`<select class="inp" id="k">${opts(PERLU,d.perlu,'Pilih keperluan')}</select>`)}
 ${fld('t','Tanggal',`<input class="inp" id="t" type="date" min="${today()}" value="${d.tgl||''}">`)}
 <div class="row">${fld('m','Berangkat',`<select class="inp" id="m">${opts(TIMES,d.j1,'Pilih')}</select>`)}${fld('s','Kembali',`<select class="inp" id="s">${opts(TIMES,d.j2,'Pilih')}</select>`)}</div>
 ${fld('p','Jumlah penumpang',`<select class="inp" id="p">${opts([1,2,3,4,5,6,7].map(String),String(d.pen||''),'Pilih jumlah')}</select>`)}
 <button class="btn" style="margin-top:22px" type="submit">Cari mobil kosong</button></form>`};
R['#/booking!']=m=>{const f=$('#f1',m);fixBad(f);
 f.onsubmit=e=>{e.preventDefault();const v=id=>$('#'+id).value.trim();
  const wa=v('w').replace(/[\s-]/g,'');
  const errs=validate([
   ['n',v('n').length<3?'Nama minimal 3 huruf':null],
   ['w',!/^(08|\+?628)\d{8,12}$/.test(wa)?'No. WhatsApp tidak valid (contoh 081234567890)':null],
   ['b',v('b').length<3?'Tujuan perjalanan wajib diisi':null],
   ['k',!v('k')?'Pilih keperluan perjalanan':null],
   ['t',!v('t')?'Tanggal wajib diisi':(v('t')<today()?'Tanggal tidak boleh sudah lewat':null)],
   ['m',!v('m')?'Pilih jam berangkat':null],
   ['s',!v('s')?'Pilih jam kembali':(v('m')&&v('s')<=v('m')?'Jam kembali harus setelah jam berangkat':null)],
   ['p',!v('p')?'Pilih jumlah penumpang':null]]);
  if(errs.length)return errorBox(errs);
  S.draft={name:v('n'),wa,tujuan:v('b'),perlu:v('k'),tgl:v('t'),j1:v('m'),j2:v('s'),pen:+v('p')};S.sel=0;save();
  toast('Data perjalanan tersimpan','ok');location.hash='#/pilih'}};

/* ----- Booking langkah 2 ----- */
let sopOk=false;
function showGallery(i,start=0){
 const c=S.cars[i];let p=start;
 const o=modal(`<div class="top"><div><b style="font-size:17px">${esc(c.name)}</b><div class="sub">${c.plate}</div></div><button class="x" data-close aria-label="Tutup">×</button></div>
 <div class="pic" id="gp" style="touch-action:pan-y"></div>
 <div style="display:flex;justify-content:space-between;margin-top:10px;align-items:center"><b id="gl"></b><span class="sub" id="gc"></span></div><div class="dots" id="gd"></div>
 <button class="nv" id="gprev" style="left:22px;top:46%" aria-label="Sebelumnya">‹</button><button class="nv" id="gnext" style="right:22px;top:46%" aria-label="Berikutnya">›</button>`,{cls:'gal'});
 o.firstChild.style.position='relative';
 const draw=()=>{$('#gp',o).innerHTML=carArt(c,VIEWS[p]);$('#gl',o).textContent=VIEWS[p];$('#gc',o).textContent=`${p+1} / 4`;
  $('#gd',o).innerHTML=VIEWS.map((v,k)=>`<button class="${k===p?'on':''}" aria-label="${v}"></button>`).join('');
  $('#gd',o).querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{p=k;draw()})};
 const go=d=>{p=(p+d+4)%4;draw()};
 $('#gprev',o).onclick=()=>go(-1);$('#gnext',o).onclick=()=>go(1);
 const k=e=>{if(!o.isConnected)return document.removeEventListener('keydown',k);if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)};document.addEventListener('keydown',k);
 let x0=null;const g=$('#gp',o);g.onpointerdown=e=>x0=e.clientX;g.onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40)go(e.clientX<x0?1:-1);x0=null};
 draw()}
R['#/pilih']=()=>{
 if(!S.draft){return `<div class="empty">${ic('warn',34)}<p style="margin:10px 0 16px">Isi data perjalanan dulu.</p><a class="btn" href="#/booking">Ke langkah 1</a></div>`}
 const i=S.sel,c=S.cars[i];sopOk=false;
 return `<div class="brand">Langkah 2 dari 3</div><h1>Showroom Mobil</h1><div class="prog"><i style="width:66%"></i></div>
 <button class="show" id="hero" aria-label="Lihat 4 ilustrasi ${esc(c.name)}"><div class="pic" id="hp">${carArt(c,'Samping kiri')}</div>
  <div class="cap"><b>${esc(c.name)}</b><span class="sub">${c.plate}</span> <span class="badge ${c.status==='Tersedia'?'b-ok':'b-wn'}">${c.status}</span><div class="hint">${ic('cam',18)} Ketuk untuk lihat 4 sisi</div></div></button>
 <div class="pager"><button class="ar" id="pv" aria-label="Sebelumnya">‹</button>${S.cars.map((_,k)=>`<button data-k="${k}" class="${k===i?'on':''}" aria-label="Mobil ${k+1}">${k+1}</button>`).join('')}<button class="ar" id="nx" aria-label="Berikutnya">›</button></div>
 <label class="chk"><input type="checkbox" id="sop"> <span>Saya sudah membaca dan setuju <a class="link" href="#" id="sopl">SOP</a></span></label><div class="err" id="e_sop"></div>
 <div class="card" style="margin-top:10px"><b>Spesifikasi · ${esc(c.name)}</b>${SPECS[c.kind].map(([k,v])=>`<div class="kv"><span>${k}</span><b>${v}</b></div>`).join('')}</div>
 <button class="btn" id="go" style="margin-top:18px">Booking sekarang</button>`};
R['#/pilih!']=m=>{if(!S.draft)return;
 const set=k=>{S.sel=(k+4)%4;save();route()};
 $('#hero',m).onclick=()=>showGallery(S.sel);$('#pv',m).onclick=()=>set(S.sel-1);$('#nx',m).onclick=()=>set(S.sel+1);
 m.querySelectorAll('.pager [data-k]').forEach(b=>b.onclick=()=>set(+b.dataset.k));
 $('#sopl',m).onclick=e=>{e.preventDefault();modal(`<h3>SOP pemakaian</h3><ul>${SOP.map(s=>`<li>${s}</li>`).join('')}</ul><div class="acts"><button class="btn sm" data-close>Tutup</button></div>`)};
 $('#sop',m).onchange=()=>{const e=$('#e_sop');e.classList.remove('on')};
 $('#go',m).onclick=()=>{const c=S.cars[S.sel],d=S.draft;
  if(c.status!=='Tersedia'){toast(`${c.plate} sedang dipakai`,'er');return modal(`<h3 style="color:var(--er)">Mobil tidak tersedia</h3><div class="sub">${esc(c.name)} · ${c.plate} sedang dipakai. Pilih mobil lain yang berstatus Tersedia.</div><div class="acts"><button class="btn sm" data-close>Pilih mobil lain</button></div>`)}
  if(d.pen>c.seats){toast('Penumpang melebihi kapasitas','er');return modal(`<h3 style="color:var(--er)">Kapasitas tidak cukup</h3><div class="sub">${esc(c.name)} hanya ${c.seats} kursi, sedangkan penumpang ${d.pen} orang. Pilih mobil lain atau kurangi penumpang.</div><div class="acts"><button class="btn sm" data-close>Mengerti</button></div>`)}
  if(!$('#sop',m).checked){const e=$('#e_sop');e.textContent='Centang persetujuan SOP dulu';e.classList.add('on');toast('Setujui SOP sebelum booking','er');return}
  confirmBox({title:'Konfirmasi booking',body:`${esc(c.name)} · ${c.plate}<br>${fd(d.tgl)}, ${d.j1}–${d.j2}<br>Tujuan: ${esc(d.tujuan)}`,ok:'Booking sekarang',onOk:()=>{
   const code=nextCode('bk');
   const b={...d,code,carId:c.id,kmAwal:c.km,status:'Dipakai',at:Date.now()};
   S.bookings.push(b);c.status='Dipakai';
   S.history.push({id:'h'+Date.now(),type:'booking',code,title:'Booking disetujui',carId:c.id,at:b.at,status:'Disetujui',data:b});
   S.draft=null;S.sel2=code;save();toast('Booking disetujui otomatis','ok');location.hash='#/disetujui'}})}};

/* ----- Booking langkah 3 ----- */
const shownBooking=()=>{const code=location.hash.split('?')[1]||S.sel2;return S.bookings.find(x=>x.code===code)||S.bookings[S.bookings.length-1]};
R['#/disetujui']=()=>{
 const b=shownBooking();
 if(!b)return `<div class="empty">Belum ada booking.<br><br><a class="btn" href="#/booking">Booking sekarang</a></div>`;
 const c=car(b.carId);
 return `<div class="brand">Langkah 3 dari 3</div><h1>Booking disetujui</h1><div class="sub">Otomatis, karena mobil kosong</div><div class="prog"><i style="width:100%"></i></div>
 <div class="pic" style="border-radius:16px;margin-top:12px;aspect-ratio:16/10" role="img" aria-label="${esc(c.name)} ${c.plate}">${carArt(c,'Samping kiri')}<span class="badge b-ok" style="position:absolute;left:10px;top:10px;z-index:2;font-size:12px">✓ Disetujui</span></div>
 <div class="card" style="margin-top:12px"><div class="kv"><span>Kode</span><b>${b.code}</b></div><div class="kv"><span>Mobil</span><b>${esc(c.name)} · ${c.plate}</b></div><div class="kv"><span>Jadwal</span><b>${fd(b.tgl)}, ${b.j1}–${b.j2}</b></div><div class="kv"><span>Tujuan</span><b>${esc(b.tujuan)}</b></div><div class="kv"><span>Penumpang</span><b>${b.pen} orang</b></div><div class="kv"><span>KM awal</span><b>${nf(b.kmAwal)}</b></div></div>
 <h2>Alamat</h2><div class="card"><a class="loc" href="${KANTOR_URL}" target="_blank" rel="noopener"><small>Kantor</small><span>${KANTOR_TXT} ↗</span></a><a class="loc" href="${AMBIL_URL}" target="_blank" rel="noopener"><small>Ambil mobil di</small><span>${AMBIL_TXT} ↗</span></a></div>
 <a class="btn" href="#/" style="margin-top:18px">Selesai</a>
 <div class="row" style="margin-top:10px"><button class="btn del sm" id="bdel">Hapus booking</button><button class="btn out sm" id="bedit">Edit booking</button></div>`};
R['#/disetujui!']=m=>{const b=shownBooking();if(!b)return;
 $('#bedit',m).onclick=()=>editBooking(b,route);
 $('#bdel',m).onclick=()=>delBooking(b,()=>{location.hash='#/'})};

/* ----- Pengembalian ----- */
let ret={ph:{},face:null,faceAt:null,gps:null};
const RSLOT=['Depan','Belakang','Dashboard KM','Struk bensin'];
const slotHtml=(id,l,d)=>`<button type="button" class="slot ${d?'has':''}" id="${id}" data-l="${l}">${d?`<img src="${d}" alt="Foto ${l}"><span class="tag">${l}</span><span class="rm" data-rm="${l}">×</span>`:`${ic('cam',24)}<span>${l}</span><small style="font-weight:400">Ketuk untuk foto</small>`}</button>`;
function findBooking(q){q=q.trim().toUpperCase();const w=q.replace(/[\s-]/g,'');
 return [...S.bookings].reverse().find(b=>b.status!=='Selesai'&&(b.code===q||b.wa===w))}
