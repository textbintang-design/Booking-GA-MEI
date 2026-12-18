/* ===== data ===== */
const KANTOR_URL='https://maps.app.goo.gl/LBXG5xHdNz4YmpwA8';
const AMBIL_URL='https://maps.app.goo.gl/s5MKdf7aeJBpG1hJ8';
const KANTOR_TXT='Alamat kantor';
const AMBIL_TXT='Alamat pengambilan mobil';
const PIC_WA='62895391164392'; // PIC: Bintang
const BBM={c1:'/api/qr/c1',c2:'/api/qr/c2',c3:'/api/qr/c3',c4:'/api/qr/c4'};
const IMG={calya:'assets/calya.jpg',innova:'assets/innova.jpg',ayla:'assets/ayla.jpg'};
const SPECS={
 kosong:[['Mesin','-'],['Tenaga / torsi','-'],['Transmisi','-'],['Kursi / penggerak','-']],
 calya:[['Mesin','1.197 cc, 4 silinder'],['Tenaga / torsi','88 PS / 108 Nm'],['Transmisi','Otomatis 4 percepatan'],['Kursi / penggerak','7 · FWD, bensin']],
 innova:[['Mesin','2.000 cc, 4 silinder'],['Tenaga','Tergantung varian'],['Transmisi','Otomatis 4 percepatan'],['Kursi / penggerak','7 · RWD, bensin']],
 ayla:[['Mesin','998 cc, 3 silinder'],['Tenaga / torsi','65 PS / 88 Nm'],['Transmisi','Otomatis'],['Kursi / penggerak','5 · FWD, bensin']]};
const VIEWS=['Depan','Belakang','Samping kiri','Samping kanan'];
const FUEL=['Kosong','1/4','1/2','3/4','Penuh'];
const SEED={cars:[
 {id:'c1',name:'Calya 2022',plate:'B 1867 JFM',kind:'calya',seats:7,km:12512,fuel:'1/2',status:'Tersedia'},
 {id:'c2',name:'Calya 2022',plate:'B 1398 JFM',kind:'calya',seats:7,km:12450,fuel:'3/4',status:'Dipakai'},
 {id:'c3',name:'Kijang Innova ±2011',plate:'B 2143 JUE',kind:'innova',seats:7,km:184200,fuel:'1/2',status:'Tersedia'},
 {id:'c4',name:'Unit B 1396 JFM',plate:'B 1396 JFM',kind:'kosong',seats:5,km:98300,fuel:'1/4',status:'Tersedia'}],
 bookings:[{code:'BK-0001',name:'Budi',wa:'081234567890',tujuan:'Bandara Soekarno-Hatta',perlu:'Jemput tamu',tgl:'2026-12-17',j1:'09:00',j2:'13:00',pen:3,carId:'c2',kmAwal:12450,status:'Dipakai',at:Date.now()-36e5}],
 history:[],draft:null,sel:0,photos:{}};
const DMG={
 'Mesin dan performa':['Mesin overheat','Mesin brebet / tersendat','Bunyi mesin kasar','Lampu check engine menyala'],
 'Ban dan kaki-kaki':['Ban bocor','Ban gundul / aus','Suspensi bunyi','Setir bergetar'],
 'Body dan kaca':['Baret / penyok','Kaca retak / pecah','Spion rusak','Lampu mati / pecah'],
 'Kelistrikan dan kabin':['AC tidak dingin','Aki soak / tidak mau hidup','Klakson / wiper mati','Interior kotor / rusak'],
 'Pengaduan lain':['Kecelakaan / tabrakan','Kehilangan barang','Pengaduan pengguna lain','Lainnya']};
const KIND_EXTRA={calya:['Transmisi otomatis hentak'],innova:['Power steering berat','Kaki-kaki bunyi (usia unit)'],ayla:['Kopling / transmisi kasar']};
const PERLU=['Jemput tamu','Dinas luar kota','Kunjungan klien','Antar dokumen','Acara kantor','Lainnya'];
const SOP=['Pengemudi wajib punya SIM aktif','Dilarang merokok di mobil','Kembalikan sesuai jadwal','Jaga kebersihan mobil','Segera lapor jika ada kerusakan'];
