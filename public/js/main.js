const refresh=async()=>{if(pending)return;await pull();if(['','#/','#/riwayat'].includes(location.hash)&&!$('#ovs').children.length)route()};
pull().then(route).catch(()=>{$('#main').textContent='Server tidak bisa dihubungi. Muat ulang halaman.'});
window.addEventListener('hashchange',()=>{if(S)refresh().catch(()=>{})});
setInterval(()=>{if(S&&!document.hidden)refresh().catch(()=>{})},30000);
