/* ===== ilustrasi mobil (vektor) ===== */
const VK={'Depan':'depan','Belakang':'belakang','Samping kiri':'kiri','Samping kanan':'kanan'};
const PAINT={calya:['#8B95A7','#525B6D','#2F3645'],innova:['#9AA4B2','#626C7C','#3A4250'],ayla:['#FF6B61','#DC2F35','#951B27']};
const SIDE={
 calya:{f:108,r:298,body:'M42 214Q36 184 52 172Q70 160 116 154L164 118Q174 111 192 110L292 112Q322 116 340 140L356 164Q366 176 362 214Q360 222 348 222L56 222Q44 222 42 214Z',glass:'M132 154L172 121Q178 117 192 117L290 119Q314 122 330 154Z',p:[198,262]},
 innova:{f:104,r:302,body:'M30 214Q26 180 46 170Q68 158 112 153L158 112Q168 103 190 102L320 104Q346 107 355 132L368 172Q374 188 370 214Q368 222 356 222L44 222Q32 222 30 214Z',glass:'M128 153L167 116Q174 110 190 110L318 112Q338 114 346 154Z',p:[200,272]},
 ayla:{f:120,r:282,body:'M66 214Q60 184 76 172Q92 160 126 154L170 116Q180 108 198 108L282 110Q310 114 320 138L336 168Q342 188 338 214Q336 222 324 222L80 222Q68 222 66 214Z',glass:'M142 154L176 120Q184 115 198 115L278 117Q300 120 310 154Z',p:[214,268]}};
const wheel=x=>`<circle cx="${x}" cy="220" r="34" fill="#E9EEF6" opacity=".25"/><circle cx="${x}" cy="220" r="30" fill="#161A22"/><circle cx="${x}" cy="220" r="19" fill="#D5DBE5"/>`+[0,72,144,216,288].map(a=>`<path d="M${x-3} 220L${x-4} 203H${x+4}L${x+3} 220Z" fill="#5B6474" transform="rotate(${a} ${x} 220)"/>`).join('')+`<circle cx="${x}" cy="220" r="5" fill="#F8FAFC"/>`;
function sideCar(k){const d=SIDE[k],[a,b,c]=PAINT[k];
 return `<path d="${d.body}" fill="url(#p)"/><path d="${d.glass}" fill="url(#g)" stroke="#161A22" stroke-width="3" stroke-linejoin="round"/>`
 +d.p.map(x=>`<path d="M${x} 116V154" stroke="#161A22" stroke-width="6"/><path d="M${x} 154V212" stroke="${c}" stroke-width="1.5"/><rect x="${x-24}" y="166" width="15" height="5" rx="2.5" fill="#E5E9F0"/>`).join('')
 +`<path d="M62 182Q200 166 348 172" stroke="#fff" stroke-opacity=".45" stroke-width="2.5" fill="none"/><path d="M${d.f+38} 210H${d.r-38}" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`
 +`<path d="M${d.f+34} 152q-2 -13 14 -12l6 12z" fill="${b}"/>`
 +`<path d="M${d.f-56} 178q14 -10 34 -9l-6 12q-14 2 -28 -3z" fill="#FFF4C7"/><rect x="${d.r+42}" y="164" width="10" height="24" rx="5" fill="#FF3B4E"/>`
 +wheel(d.f)+wheel(d.r)}
function faceCar(k,front,plate){const c=PAINT[k][2],T={calya:{w:200,h:142},innova:{w:220,h:156},ayla:{w:182,h:132}}[k];
 const l=200-T.w/2,r=200+T.w/2,t=232-T.h,m=t+T.h*.48;
 const pl=y=>`<rect x="164" y="${y}" width="72" height="18" rx="3" fill="#fff" stroke="#111827"/><text x="200" y="${y+13}" font-size="11" font-weight="700" text-anchor="middle" font-family="Arial" fill="#111827">${plate}</text>`;
 let s=`<rect x="${l+6}" y="200" width="32" height="44" rx="10" fill="#161A22"/><rect x="${r-38}" y="200" width="32" height="44" rx="10" fill="#161A22"/>`
 +`<rect x="${l-12}" y="${m-8}" width="22" height="15" rx="6" fill="${c}"/><rect x="${r-10}" y="${m-8}" width="22" height="15" rx="6" fill="${c}"/>`
 +`<path d="M${l+10} ${m}L${l+32} ${t+14}Q${l+38} ${t} ${l+56} ${t}H${r-56}Q${r-38} ${t} ${r-32} ${t+14}L${r-10} ${m}Z" fill="url(#p)"/><path d="M${l+24} ${m-4}L${l+42} ${t+16}Q${l+46} ${t+10} ${l+58} ${t+10}H${r-58}Q${r-46} ${t+10} ${r-42} ${t+16}L${r-24} ${m-4}Z" fill="url(#g)"/>`
 +`<rect x="${l}" y="${m-4}" width="${T.w}" height="${232-m}" rx="24" fill="url(#p)"/><rect x="${l+6}" y="208" width="${T.w-12}" height="22" rx="11" fill="#161A22" opacity=".85"/>`
 +`<path d="M${l+30} ${m+4}Q200 ${m-4} ${r-30} ${m+4}" stroke="#fff" stroke-opacity=".45" stroke-width="2.5" fill="none"/>`;
 if(front)s+=`<path d="M${l+10} ${m+10}l44 6l-8 14l-34 -4z" fill="#FFF4C7"/><path d="M${r-10} ${m+10}l-44 6l8 14l34 -4z" fill="#FFF4C7"/><path d="M160 ${m+16}H240L228 ${m+34}H172Z" fill="#161A22"/><path d="M168 ${m+22}H232M173 ${m+28}H227" stroke="#D5DBE5" stroke-width="2"/>`+pl(209);
 else s+=`<rect x="${l+9}" y="${m+6}" width="17" height="36" rx="8" fill="#FF3B4E"/><rect x="${r-26}" y="${m+6}" width="17" height="36" rx="8" fill="#FF3B4E"/><path d="M${l+40} ${m+10}H${r-40}" stroke="#E5E9F0" stroke-width="3" stroke-linecap="round"/>`+pl(m+22);
 return s}
/* latar: langit lembut, kota, jalan */
function art(kind,view,plate=''){const [a,b,c]=PAINT[kind],side=view.startsWith('Samping');
 const bg=kind==='ayla'?['#FFF1E8','#FFD9D2']:kind==='innova'?['#E8FBF6','#CBEBF2']:['#EEF4FF','#D3DFFF'];
 let car=side?sideCar(kind):faceCar(kind,view==='Depan',plate);
 if(view==='Samping kanan')car=`<g transform="matrix(-1 0 0 1 400 0)">${car}</g>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="800" height="600"><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#CBE7FF"/><stop offset=".5" stop-color="#5D7FA8"/><stop offset="1" stop-color="#24344F"/></linearGradient></defs>`
 +`<rect width="400" height="300" fill="url(#bg)"/><circle cx="312" cy="92" r="34" fill="#fff" opacity=".85"/><path d="M0 222V170H28V145H58V185H88V128H118V176H156V152H184V188H232V138H262V168H296V150H324V180H356V132H386V166H400V222Z" fill="#fff" opacity=".5"/>`
 +`<rect y="232" width="400" height="68" fill="#3B4356"/><path d="M14 274H386" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-dasharray="30 26"/><ellipse cx="200" cy="246" rx="${side?168:120}" ry="8" fill="#000" opacity=".3"/>${car}</svg>`;
 return 'data:image/svg+xml,'+encodeURIComponent(svg)}
function carArt(c,v){if(c.kind==='kosong')return '<div class="np">Belum ada gambar</div>';return `<img src="${art(c.kind,v,c.plate)}" alt="Ilustrasi ${esc(c.name)} ${v.toLowerCase()}">`}
