/* ----- Bantuan ----- */
let helpPh=[];
R['#/bantuan']=()=>{helpPh=[];return `<div class="brand">Layanan</div><h1>Bantuan</h1><div class="sub">Laporkan kerusakan atau pengaduan lain</div>
 <form id="f5" novalidate>
 ${fld('hc','Jenis mobil',`<select class="inp" id="hc">${opts(S.cars.map(c=>`${c.name} · ${c.plate}`),'','Pilih mobil')}</select>`)}
 ${fld('hd','Jenis kerusakan / pengaduan',`<select class="inp" id="hd"><option value="">Pilih jenis masalah</option></select>`)}
 ${fld('hx','Ceritakan masalahnya',`<textarea class="inp" id="hx" maxlength="400" placeholder="Apa yang terjadi, kapan, dan di mana?"></textarea>`)}
 <h2 style="margin-top:14px">Foto bukti <span class="sub" style="font-weight:400">· kerusakan atau pengaduan, maks 4</span></h2>
 <div class="ph" id="hph"></div><div class="err" id="e_hph">Unggah minimal 1 foto bukti</div>
 <button class="btn" style="margin-top:20px" type="submit">Kirim pengaduan</button>
 <button class="btn out" style="margin-top:10px" type="button" id="wa">WhatsApp PIC (Bintang)</button></form>`};
R['#/bantuan!']=m=>{const f=$('#f5',m);fixBad(f);
 const drawPh=()=>{const g=$('#hph');g.innerHTML=helpPh.map((d,i)=>`<div class="slot has"><img src="${d}" alt="Bukti ${i+1}"><span class="tag">Bukti ${i+1}</span><span class="rm" data-i="${i}">×</span></div>`).join('')+(helpPh.length<4?`<button type="button" class="slot" id="addp">${ic('cam',24)}<span>Tambah foto</span></button>`:'');
  const a=$('#addp');if(a)a.onclick=async()=>{const d=await pickPhoto();if(d){helpPh.push(d);$('#e_hph').classList.remove('on');toast('Foto bukti ditambahkan','ok',1800);drawPh()}};
  g.querySelectorAll('.rm').forEach(r=>r.onclick=()=>{helpPh.splice(+r.dataset.i,1);drawPh()})};
 drawPh();
 $('#hc').onchange=()=>{const c=S.cars[$('#hc').selectedIndex-1];const hd=$('#hd');
  if(!c){hd.innerHTML='<option value="">Pilih jenis masalah</option>';return}
  let h='<option value="">Pilih jenis masalah</option>';
  const g=Object.assign({},DMG);if(KIND_EXTRA[c.kind])g['Khusus '+c.name.split(' ')[0]]=KIND_EXTRA[c.kind];
  for(const k in g)h+=`<optgroup label="${k}">${g[k].map(v=>`<option>${v}</option>`).join('')}</optgroup>`;hd.innerHTML=h};
 $('#wa').onclick=()=>{window.open('https://wa.me/'+PIC_WA,'_blank')};
 f.onsubmit=e=>{e.preventDefault();const tx=$('#hx').value.trim();
  const errs=validate([['hc',!$('#hc').value?'Pilih jenis mobil':null],['hd',!$('#hd').value?'Pilih jenis kerusakan atau pengaduan':null],['hx',tx.length<10?'Ceritakan masalah minimal 10 huruf':null]]);
  if(!helpPh.length){errs.push('Unggah minimal 1 foto bukti');$('#e_hph').classList.add('on')}
  if(errs.length)return errorBox(errs);
  const c=S.cars[$('#hc').selectedIndex-1];
  confirmBox({title:'Kirim pengaduan?',body:`${esc(c.name)} · ${c.plate}<br>${esc($('#hd').value)}<br>${helpPh.length} foto bukti`,ok:'Kirim',onOk:()=>{
   S.history.push({id:'h'+Date.now(),type:'help',code:nextCode('bt'),title:$('#hd').value,carId:c.id,at:Date.now(),status:'Dilaporkan',data:{jenis:$('#hd').value,cerita:tx,photos:[...helpPh]}});
   save();toast('Pengaduan terkirim dan masuk riwayat','ok');location.hash='#/riwayat'}})}};
