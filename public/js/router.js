/* ===== router ===== */
const NAV=[['#/','Beranda','home'],['#/booking','Booking','plus'],['#/kembali','Kembali','back'],['#/bantuan','Bantuan','help'],['#/riwayat','Riwayat','hist']];
const R={};
function route(){
 const h=(location.hash||'#/').split('?')[0];
 const base=['#/pilih','#/disetujui'].includes(h)?'#/booking':h;
 $('#nav').innerHTML=NAV.map(([u,l,i])=>`<a href="${u}" class="${u===base?'on':''}">${ic(i)}${l}</a>`).join('');
 const fn=R[h]||R['#/'];
 $('#main').innerHTML='<div class="page">'+fn()+'</div>';
 const m=$('#main .page');(R[h+'!']||(()=>{}))(m);
 window.scrollTo(0,0)}
window.addEventListener('hashchange',route);
