/* ===== ui helpers ===== */
const IC={
 home:'<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
 plus:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18M12 13v5M9.5 15.5h5"/>',
 back:'<path d="M4 12h13a4 4 0 010 8h-3M4 12l4-4M4 12l4 4"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 .3c0 1.7-2.5 2-2.5 3.7M12 17h.01"/>',
 hist:'<path d="M3 12a9 9 0 109-9 9 9 0 00-7 3.4M3 4v4h4M12 7v5l3 2"/>',
 qr:'<path d="M4 6v12M7 6v12M11 6v12M14 6v12M18 6v12M20 6v12" stroke-width="2"/>',
 car:'<path d="M5 16V12l2-5h10l2 5v4M3 16h18M7 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>',
 cam:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><circle cx="12" cy="13" r="3.5"/>',
 ok:'<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M7 12.5l3.5 3.5L17 9" stroke="#fff" stroke-width="2.2"/>',
 pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>'};
const ic=(n,s=22,sw=1.8)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

function toast(msg,type='in',ms=3200){
 const t=document.createElement('div');t.className='toast '+type;t.setAttribute('role','status');
 t.innerHTML=`<i>${type==='ok'?'✓':type==='er'?'!':'i'}</i><div>${esc(msg)}</div>`;
 $('#toasts').appendChild(t);
 setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),260)},ms)}
function modal(html,{cls='',onClose}={}){
 const o=document.createElement('div');o.className='ov';
 o.innerHTML=`<div class="mod ${cls}" role="dialog" aria-modal="true">${html}</div>`;
 const close=()=>{o.remove();document.removeEventListener('keydown',key);onClose&&onClose()};
 const key=e=>{if(e.key==='Escape')close()};
 document.addEventListener('keydown',key);
 o.addEventListener('click',e=>{if(e.target===o)close()});
 $('#ovs').appendChild(o);o.close=close;
 o.querySelectorAll('[data-close]').forEach(b=>b.onclick=close);
 return o}
function confirmBox({title,body,ok='Ya, lanjutkan',cancel='Batal',onOk}){
 const o=modal(`<h3>${title}</h3><div class="sub">${body}</div><div class="acts"><button class="btn out sm" data-close>${cancel}</button><button class="btn sm" id="cok">${ok}</button></div>`);
 $('#cok',o).onclick=()=>{o.close();onOk()}}
function errorBox(errs){
 modal(`<h3 style="color:var(--er)">Data belum lengkap</h3><div class="sub">Periksa ${errs.length} hal berikut:</div><ul>${errs.map(e=>`<li>${esc(e)}</li>`).join('')}</ul><div class="acts"><button class="btn sm" data-close>Mengerti</button></div>`);
 toast(`${errs.length} isian perlu diperbaiki`,'er')}
function mark(id,msg){const el=$('#'+id);if(!el)return;const er=$('#e_'+id);
 const slot=el.classList.contains('slot')||el.classList.contains('face');
 if(msg){el.classList.add('bad');if(er){er.textContent=msg;er.classList.add('on')}}else{el.classList.remove('bad');if(er)er.classList.remove('on')}}
function validate(rules){ // rules: [id,label,msg|null]
 const errs=[];rules.forEach(([id,msg])=>{mark(id,msg);if(msg)errs.push(msg)});
 if(errs.length){const f=rules.find(r=>r[1]);const el=$('#'+f[0]);el&&el.scrollIntoView({block:'center',behavior:'smooth'})}
 return errs}
const fld=(id,label,inner)=>`<div class="field"><label for="${id}">${label}</label>${inner}<div class="err" id="e_${id}"></div></div>`;
const opts=(arr,sel,ph)=>(ph?`<option value="">${ph}</option>`:'')+arr.map(v=>`<option${v===sel?' selected':''}>${esc(v)}</option>`).join('');
function fixBad(root){root.addEventListener('input',e=>{if(e.target.id)mark(e.target.id,null)});root.addEventListener('change',e=>{if(e.target.id)mark(e.target.id,null)})}

/* photo pick + resize */
function pickPhoto(capture){return new Promise(res=>{
 const f=$('#fpick');f.value='';if(capture)f.setAttribute('capture',capture);else f.removeAttribute('capture');
 f.onchange=()=>{const file=f.files[0];if(!file)return res(null);
  const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
   const m=720,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');
   c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
   res(c.toDataURL('image/jpeg',.6))};im.onerror=()=>{toast('File bukan gambar yang valid','er');res(null)};im.src=r.result};r.readAsDataURL(file)};
 f.click()})}
