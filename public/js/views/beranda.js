/* ----- Beranda ----- */
R['#/']=()=>{
 const free=S.cars.filter(c=>c.status==='Tersedia').length;
 const lb=[...S.bookings].reverse().find(b=>b.status!=='Selesai');
 const okc=lb?`<a class="okc" href="#/disetujui?${lb.code}">${ic('ok',30)}<div><b>Booking disetujui · ${lb.code}</b><div>${esc(car(lb.carId).name)} · ${car(lb.carId).plate}<br>${fd(lb.tgl)}, ${lb.j1}–${lb.j2}</div></div></a>`:'';
 return `<div class="brand">MEI</div><h1>Mau apa hari ini?</h1>
 <div class="hero"><small>MEI</small><div style="font:500 20px Georgia,serif;margin-top:4px">Terus berjalan</div><div class="slide">${['calya','innova','ayla'].map((k,i)=>`<img src="${IMG[k]}" alt="" style="animation-delay:${i*4}s">`).join('')}</div><div style="color:#B9B2A3;font-size:12px">${S.cars.length} unit operasional · ${free} siap dipesan</div></div>
 ${okc}
 <a class="t-book" href="#/booking"><div class="ic">${ic('plus',28)}</div><div><b>Booking mobil</b><span>Diisi sebelum berangkat</span></div></a>
 <a class="t-ret" href="#/kembali"><b>Kembalikan mobil</b><span class="sub">Diisi setelah perjalanan selesai</span><div class="steps"><span>KM</span><span>Bensin</span><span>4 foto</span><span>Absen wajah</span></div></a>
 <button class="t-bbm" id="bbm"><div class="bc" style="color:#111827">${ic('qr',30,1.6)}</div><div><b>Barcode bensin</b><span>Tunjukkan di SPBU saat isi BBM</span></div></button>
 <a class="t-help" href="#/bantuan"><div class="ic">${ic('help')}</div><div><b style="font-size:15px">Bantuan</b><span class="sub">Kendala dan pengaduan</span></div></a>
 <h2>Status armada</h2><div class="chips">${S.cars.map(c=>`<div class="chip ${c.status==='Dipakai'?'use':''}"><i></i>${c.name.split(' ')[0]} · ${c.plate}<span class="sub">${c.status}</span></div>`).join('')}</div>
 <h2>Riwayat KM dan bensin</h2><div class="card">${S.cars.map(c=>`<div class="kv"><span>${c.plate}</span><b>KM ${nf(c.km)} · ${c.fuel}</b></div>`).join('')}</div>
 <h2>Lokasi</h2><div class="card">
  <a class="loc" href="${KANTOR_URL}" target="_blank" rel="noopener"><small>Kantor</small><span>${KANTOR_TXT} ↗</span></a>
  <a class="loc" href="${AMBIL_URL}" target="_blank" rel="noopener"><small>Pengambilan mobil</small><span>${AMBIL_TXT} ↗</span></a></div>
 <h2>SOP pemakaian</h2><div class="card"><details class="sop"><summary>${SOP.length} aturan pemakaian<span>▾</span></summary><ul>${SOP.map(s=>`<li>${s}</li>`).join('')}</ul></details></div>`};
R['#/!']=m=>{$('#bbm',m).onclick=()=>showBBM()};
function showBBM(sel){
 const act=[...S.bookings].reverse().find(b=>b.status!=='Selesai');
 const id=sel||(act?act.carId:S.cars[0].id);
 const o=modal(`<div style="display:flex;justify-content:space-between;align-items:center"><h3>Barcode bensin</h3><button class="x" data-close aria-label="Tutup">×</button></div><div class="sub">Pilih mobil, lalu tunjukkan QR ke petugas SPBU.</div>
 <select class="inp" id="bsel" style="margin-top:12px">${S.cars.map(c=>`<option value="${c.id}"${c.id===id?' selected':''}>${c.plate} · ${esc(c.name)}</option>`).join('')}</select>
 <div class="bcbox" id="bbox" style="aspect-ratio:auto;max-width:none;padding:0;border:0"></div>`);
 const draw=()=>{const v=$('#bsel',o).value;$('#bbox',o).innerHTML=BBM[v]?`<img src="${BBM[v]}" alt="QR bensin ${car(v).plate}" style="height:auto;border-radius:12px">`:'<div class="empty">QR belum tersedia</div>'};
 $('#bsel',o).onchange=draw;draw()}
