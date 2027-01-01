/* SO Tim Pengawas Teknik Konservasi Batubara (disahkan 28 Agustus 2026)
   Satu berkas = satu bagan (satu versi). Penjelasan semua kolom ada di data/struktur-organisasi.js.
   jenis       : kelompok tab utama (sama untuk semua versi SO yang sejenis)
   disahkan    : "TAHUN-BULAN" pengesahan; dasar urutan versi (terbaru tampil lebih dulu) dan label tab
   aktif       : false = bagan ini disembunyikan dari situs (berkas tetap boleh disimpan) */
(window.MIP_SO=window.MIP_SO||[]).push({
  id:"konservasi-2026-08",jenis:"konservasi",jenisLabel:"Tim Konservasi",disahkan:"2026-08",aktif:true,
  judul:"Struktur Organisasi Tim Pengawas Teknik Konservasi Batubara",berlaku:"Disahkan 28 Agustus 2026",
  pdf:"dokumen/struktur-organisasi/so-konservasi-2026-08.pdf",
  tanda:[{peran:"Dibuat oleh",nama:"Ersha Amanah",jabatan:"Staff KTT",tgl:"27 Agustus 2026"},
         {peran:"Disetujui oleh",nama:"Krishna",jabatan:"Pjs. Kepala Teknik Tambang",tgl:"28 Agustus 2026"}],
  bagan:[
    {pohon:{t:"Pjs. Kepala Teknik Tambang",p:["Krishna"],gaya:"utama",buka:true,kolom:true,c:[
      {t:"Kepala Konservasi Batubara",p:["Rochmad Mujiono"],buka:true,kolom:true,c:[
        {t:"Recovery Pengolahan, Pengelolaan Sisa Hasil Pengolahan & Pengelolaan Batubara Kualitas Rendah",p:["Rusidi"],buka:true,kolom:true,c:[
          {t:"Pengawasan Recovery Pengolahan",p:["Iwan Harijadi","Muhammad Ja'far"]},
          {t:"Pendataan Recovery Pengolahan & Pengelolaan Sisa Hasil Pengolahan",p:["Darjat Gotama","Andhi Triyono"]},
          {t:"Pengawasan Batubara Kualitas Rendah",p:["Toni Irawan","Aditia Akbar P"]}]},
        {t:"Recovery Penambangan, Pendataan & Perencanaan Batubara Kualitas Rendah",p:["Ardi Nashri Sofwan"],buka:true,kolom:true,c:[
          {t:"Pengawasan Recovery Penambangan",p:["Tony Franky H","Michael K. Tandiabang"]},
          {t:"Pendataan Recovery Penambangan",p:["Satwika Abhimantra","Hasanudin"]},
          {t:"Pendataan Batubara Tidak Tertambang",p:["Khairani Ritonga","M Wardiman Manan"]},
          {t:"Pendataan Cadangan Marginal & Batubara Kualitas Rendah",p:["Freddy Leonardo S","Fachriyadin UT"]}]}
      ]}
    ]}}
  ]
});
