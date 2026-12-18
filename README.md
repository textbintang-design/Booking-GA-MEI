# MEI Booking

Aplikasi booking mobil kantor. Front-end statis di `public/`, backend satu Netlify Function di `netlify/functions/api.mjs`
(data di Netlify Blobs). **Tanpa login / PIN** — siapa pun yang punya link bisa memakai, mengedit, dan menghapus data.

## Fitur edit & hapus
- **Riwayat → ketuk item → Edit / Hapus** untuk booking, pengembalian, dan pengaduan.
- **Halaman "Booking disetujui" → Edit booking / Hapus booking.**
- Edit booking: nama, WhatsApp, tujuan, keperluan, tanggal, jam, penumpang, dan (selama masih dipakai) ganti mobil.
- Edit pengembalian: KM akhir, bensin, liter, biaya, dan ganti foto satu per satu.
- Hapus booking → mobil kembali *Tersedia*. Hapus pengembalian → booking dibuka lagi (*Dipakai*) agar bisa diisi ulang
  (ditolak bila mobilnya sudah dipakai booking lain).
- Kode booking (BK-xxxx) dan pengaduan (BT-xxxx) memakai penghitung yang terus naik, jadi kode yang sudah dihapus tidak dipakai lagi.

## Deploy
Tidak ada environment variable yang perlu diisi.

```
npm install
npx netlify-cli login
npx netlify-cli link --id <SITE_ID>      # atau: npx netlify-cli init  (site baru)
npx netlify-cli deploy --prod
```
(Drag & drop folder di dashboard Netlify tidak cocok: dependensi function tidak ikut ter-install.)

## Perhatian
- **Barcode bensin** (`/api/qr/c1`…`c4`, data di `netlify/lib/qr-data.mjs`) sekarang bisa diunduh siapa pun yang tahu alamat situs.
  Jangan sebar link ke luar kantor dan jangan taruh folder ini di repo publik.
- Tidak ada riwayat perubahan: data yang dihapus tidak bisa dikembalikan.
