/* Isi halaman Beranda (halaman pertama saat situs dibuka).
   Semua bagian boleh dikosongkan; bagian yang kosong otomatis tidak tampil.

   PENGUMUMAN  (tampil paling atas; yang penting:true diurutkan lebih dulu)
     judul   : judul singkat (wajib)
     isi     : teks. Boleh pakai **tebal**, *miring*, dan baris baru (\n). Alamat http:// otomatis jadi tautan.
     tanggal : "2026-10-23" (boleh dikosongkan)
     sampai  : "2026-11-30" -> otomatis disembunyikan setelah tanggal ini (boleh dikosongkan)
     penting : true untuk tampilan merah "Penting"
     link, tombol : tombol opsional. link harus diawali https:// atau #/

   POSTER      foto/gambar poster. File ditaruh di folder hublink2026/beranda/
     src (wajib), judul, tanggal, sampai, alt, link
   GALERI      foto kegiatan: src (wajib), caption, alt

   Menambah gambar: simpan file di hublink2026/beranda/ (disarankan JPG/WebP, lebar maks 1600 px,
   di bawah 500 KB per file supaya cepat dibuka), lalu tulis nama file-nya di bawah. */
window.MIP_BERANDA={
  eyebrow:"Beranda",
  judul:"Dokumen dan informasi Produksi",
  deskripsi:"Pusat dokumen SOP, instruksi kerja, standar, formulir, tautan kerja, dan kontak Departemen Produksi PT Mandiri Intiperkasa.",

  pengumuman:[
    /* contoh (hapus tanda komentar lalu ubah isinya):
    {judul:"Contoh pengumuman penting", isi:"Isi pengumuman. **Teks tebal** dan baris baru bisa dipakai.", tanggal:"2026-10-23", sampai:"2026-11-30", penting:true, link:"https://example.com", tombol:"Buka detail"},
    */
  ],

  poster:[
    /* {src:"hublink2026/beranda/poster-k3.jpg", judul:"Poster K3 Oktober", tanggal:"2026-10-01"}, */
  ],

  galeri:[
    /* {src:"hublink2026/beranda/kegiatan-1.jpg", caption:"Kegiatan produksi di pit"}, */
  ]
};
