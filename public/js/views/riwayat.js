/* ----- Riwayat ----- */
let filt='Semua';
const TL={booking:['Booking','b-bl'],return:['Pengembalian','b-ok'],help:['Bantuan','b-wn']};
R['#/riwayat']=()=>{
 const items=[...S.history].reverse().filter(h=>filt==='Semua'||TL[h.type][0]===filt);
 return `<div class="brand">Laporan</div><h1>Riwayat</h1><div class="sub">Booking, pengembalian, dan bantuan dalam satu daftar</div>
 <div class="fl">${['Semua','Booking','Pengembalian','Bantuan'].map(x=>`<button class="${x===filt?'on':''}" data-f="${x}">${x}${x==='Semua'?` (${S.history.length})`:''}</button>`).join('')}</div>
 ${items.length?items.map(h=>{const c=car(h.carId);return `<button class="hi" data-id="${h.id}"><div class="t"><span class="badge ${TL[h.type][1]}">${TL[h.type][0]}</span><span class="badge ${h.status==='Dilaporkan'?'b-wn':'b-ok'}">${h.status}</span></div>
 <div style="margin-top:6px"><b>${esc(h.title)}</b> <span class="sub">${h.code}</span></div><div class="m">${esc(c.name)} · ${c.plate} · ${fts(h.at)}</div>
 ${h.type==='return'?`<div class="m">Tempuh ${nf(h.data.tempuh)} km · bensin ${h.data.fuel}</div>`:''}</button>`}).join(''):'<div class="empty">Belum ada riwayat untuk kategori ini.</div>'}`};
R['#/riwayat!']=m=>{m.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filt=b.dataset.f;route()});
 m.querySelectorAll('.hi').forEach(b=>b.onclick=()=>detail(S.history.find(h=>h.id===b.dataset.id)))};
function detail(h){const c=car(h.carId),d=h.data;let body='';
 const th=(obj)=>`<div class="thumbs">${Object.entries(obj).map(([k,v])=>`<div><img src="${v}" alt="${esc(k)}"><span>${esc(k)}</span></div>`).join('')}</div>`;
 if(h.type==='booking')body=`<div class="kv"><span>Peminjam</span><b>${esc(d.name)}</b></div><div class="kv"><span>Jadwal</span><b>${fd(d.tgl)}, ${d.j1}–${d.j2}</b></div><div class="kv"><span>Tujuan</span><b>${esc(d.tujuan)}</b></div><div class="kv"><span>Keperluan</span><b>${esc(d.perlu)}</b></div><div class="kv"><span>Penumpang</span><b>${d.pen}</b></div><div class="kv"><span>KM awal</span><b>${nf(d.kmAwal)}</b></div>`;
 if(h.type==='return'){const ph={...d.photos};if(d.face)ph['Absen wajah']=d.face;
  body=`<div class="kv"><span>KM awal → akhir</span><b>${nf(d.kmAwal)} → ${nf(d.kmAkhir)}</b></div><div class="kv"><span>Jarak tempuh</span><b>${nf(d.tempuh)} km</b></div><div class="kv"><span>Posisi bensin</span><b>${d.fuel}</b></div><div class="kv"><span>Isi bensin</span><b>${d.liter} L · Rp ${nf(d.biaya)}</b></div><div class="kv"><span>Jam kembali</span><b>${d.jam?fts(d.jam):'-'}</b></div><div class="kv"><span>Lokasi</span><b>${esc(d.gps||'-')}</b></div>${th(ph)}`}
 if(h.type==='help')body=`<div class="kv"><span>Jenis</span><b>${esc(d.jenis)}</b></div><p style="margin-top:10px">${esc(d.cerita)}</p>${th(Object.fromEntries(d.photos.map((p,i)=>['Bukti '+(i+1),p])))}`;
 const o=modal(`<div style="display:flex;justify-content:space-between;align-items:flex-start"><div><span class="badge ${TL[h.type][1]}">${TL[h.type][0]}</span> <span class="badge ${h.status==='Dilaporkan'?'b-wn':'b-ok'}">${h.status}</span><h3 style="margin-top:8px">${esc(h.title)}</h3><div class="sub">${h.code} · ${esc(c.name)} · ${c.plate}<br>${fts(h.at)}</div></div><button class="x" data-close aria-label="Tutup">×</button></div><div style="margin-top:8px">${body}</div>${editBar('hdel','hedit')}`);
 $('#hedit',o).onclick=()=>{o.close();editItem(h)};$('#hdel',o).onclick=()=>{o.close();delItem(h)}}
