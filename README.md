# Hub Link DOC

Halaman statis berisi kumpulan link meeting, materi, dan data DOC untuk MIP, MKP, RML, dan MHA dalam satu alamat. Dibuat dengan HTML, CSS, dan JavaScript biasa, tanpa framework dan tanpa proses build.

## Fitur

- Link dikelompokkan per bagian dan per perusahaan.
- Tombol **Expand semua** dan **Minimize semua**, serta buka/tutup per bagian dan per grup dengan klik judulnya.
- Kolom pencarian untuk menyaring link.
- Tombol **Salin** untuk Meeting ID dan Passcode Zoom.
- Link yang belum tersedia ditampilkan sebagai kartu abu-abu "Belum tersedia".
- Tampilan responsif untuk HP dan desktop.

## Struktur Folder

```
hub-link-doc/
├── index.html      Halaman utama (semua link ada di dalamnya)
├── README.md       Panduan ini
└── logos/
    ├── mip.png     PT Mandiri Intiperkasa
    ├── mkp.png     PT Mandala Karya Prima
    ├── rml.png     PT Riung Mitra Lestari
    └── mha.png     PT Mandiri Herindo Adiperkasa
```

## Mengubah atau Menambah Link

Semua link ada di bagian `DATA` pada file `index.html`. Contoh satu grup:

```js
{ title:"Google Meet — MKP", logos:["mkp"], items:[
  ["DOC Produksi",   "https://meet.google.com/xxx-xxxx-xxx"],
  ["DOC Engineering","https://meet.google.com/yyy-yyyy-yyy"]
]}
```

- **Menambah link:** tambahkan baris `["Nama Link", "https://..."]` di dalam `items`.
- **Link belum ada:** isi alamatnya dengan tanda kutip kosong `""`. Kartunya akan tampil sebagai "Belum tersedia".
- **Menambah grup atau bagian:** salin satu blok `{ title: ... }` yang sudah ada, lalu ubah isinya.
- **Logo pada grup:** isi `logos` dengan kode `mip`, `mkp`, `rml`, atau `mha`.
- **Ikon link** (Meet, Zoom, Drive, Sheet) dipilih otomatis dari alamatnya.
- Meeting ID dan Passcode Zoom diatur lewat `zoom:{ id:"...", pass:"..." }`.

Pastikan setiap alamat diawali `https://` supaya bisa diklik.

## Mengganti Logo

Timpa file di folder `logos` dengan nama yang sama. Format yang dikenali: `png`, `jpg`, `jpeg`, `webp`, dan `svg`. Sebaiknya gunakan gambar beresolusi cukup besar (lebar minimal sekitar 600 px) supaya tetap tajam. Jika file logo tidak ditemukan, halaman menampilkan singkatan perusahaan sebagai gantinya.

## Menjalankan di Komputer

Buka `index.html` langsung di browser, atau jalankan server lokal dari folder ini:

```bash
npx serve .
```

## Deploy ke Vercel

### Opsi 1: Vercel CLI

```bash
npm i -g vercel
cd hub-link-doc
vercel
```

Ikuti petunjuk di terminal. Untuk rilis ke alamat produksi, jalankan `vercel --prod`.

### Opsi 2: Lewat GitHub

1. Upload seluruh isi folder ini ke sebuah repository GitHub.
2. Di vercel.com pilih **Add New → Project**, lalu import repository tersebut.
3. Biarkan pengaturan build kosong (tidak ada build command), lalu klik **Deploy**.

Setiap kali kamu mengubah `index.html` dan melakukan push, Vercel otomatis men-deploy ulang.

> Upload **seluruh folder**, termasuk `logos`. Jika hanya `index.html` yang diupload, logo tidak akan tampil.

## Catatan Privasi

- Halaman ini bisa dibuka siapa saja yang memiliki alamatnya, termasuk Meeting ID dan Passcode Zoom serta link folder Drive.
- Halaman sudah diberi `noindex` supaya tidak muncul di hasil pencarian, tetapi itu bukan pengaman akses.
- Pastikan pengaturan berbagi pada folder Google Drive dan Sheet sudah sesuai, dan hindari membagikan alamat halaman ini di tempat umum.
