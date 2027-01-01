/* SO Komite Keselamatan Pertambangan (dikeluarkan 27 Februari 2026)
   Satu berkas = satu bagan (satu versi). Penjelasan semua kolom ada di data/struktur-organisasi.js.
   jenis       : kelompok tab utama (sama untuk semua versi SO yang sejenis)
   disahkan    : "TAHUN-BULAN" pengesahan; dasar urutan versi (terbaru tampil lebih dulu) dan label tab
   aktif       : false = bagan ini disembunyikan dari situs (berkas tetap boleh disimpan) */
(window.MIP_SO=window.MIP_SO||[]).push({
  id:"komite-kp-2026-02",jenis:"komite-kp",jenisLabel:"Komite KP",disahkan:"2026-02",aktif:true,
  judul:"Struktur Organisasi Komite Keselamatan Pertambangan",berlaku:"Dikeluarkan di Site Krassi, 27 Februari 2026",
  pdf:"dokumen/struktur-organisasi/so-komite-kp-2026-02.pdf",
  tanda:[{peran:"Dikeluarkan oleh",nama:"M. Robert Boro",jabatan:"Kepala Teknik Tambang",tgl:"27 Februari 2026"}],
  bagan:[
    {pohon:{t:"Ketua",p:["M Robert Boro"],gaya:"utama",buka:true,kolom:true,c:[
      {t:"Wakil Ketua",p:["Rochmad Mujiono","Krishna"],buka:true,samping:[{t:"Sekretaris",p:["M Hasin Dwi P"]}],kolom:true,c:[
        {t:"K3 Pertambangan",p:["Didik Setyawan","Abdul Rohim","Aditya","Syafrudin Rahmat","Fajar Setiawan","Jepri Kristiawan","Razlan","Pranata Mahardika","dr. Qotrunnada Alwi Z","dr. Aprian","dr. Rahdin A Faresy AL"]},
        {t:"KO Pertambangan",w:2,lajur:2,p:["Wilhelmus Y N","Christian Samara P","Ardi Nashri Sofwan","Efraim Alexander S","Iwan Harijadi","Muhammad Ja'far","Michael K Tandiabang","Tony Franky Hutabarat","Fachriyadin Unjung Tari","Hasanudin","Khairani Ritonga","Andhi Triyono","Darjat Gotama","Rusidi","Gilang Prima Kusuma","Marthen Petrus","Finaldy Hari Mulia","Luther Tuntunan","Satwika Abhimantra","Ariel Habel Watem","Yusran","Freddy Leonardo"]},
        {t:"Operasional Pertambangan",gaya:"utama",c:[{t:"Environment"},{t:"Produksi"},{t:"Engineering"},{t:"Geology & QC"},{t:"ITE"},{t:"GA & Warehouse"},{t:"COMDEV"},{t:"CPP"},{t:"HRD"},{t:"Drilling"}]}
      ]}
    ]}}
  ]
});
