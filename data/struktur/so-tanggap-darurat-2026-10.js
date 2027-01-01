/* SO Tanggap Darurat (dikeluarkan 30 Oktober 2026, MIP/FRM/OHS/072 Revisi 11)
   Satu berkas = satu bagan (satu versi). Penjelasan semua kolom ada di data/struktur-organisasi.js.
   jenis       : kelompok tab utama (sama untuk semua versi SO yang sejenis)
   disahkan    : "TAHUN-BULAN" pengesahan; dasar urutan versi (terbaru tampil lebih dulu) dan label tab
   aktif       : false = bagan ini disembunyikan dari situs (berkas tetap boleh disimpan) */
(window.MIP_SO=window.MIP_SO||[]).push({
  id:"tanggap-darurat-2026-10",jenis:"tanggap-darurat",jenisLabel:"Tanggap Darurat",disahkan:"2026-10",aktif:true,
  judul:"Struktur Organisasi Tanggap Darurat",berlaku:"Dikeluarkan di Site Krassi, 30 Oktober 2026",
  pdf:"dokumen/struktur-organisasi/so-tanggap-darurat-2026-10.pdf",
  catatan:"Form MIP/FRM/OHS/072, Revisi 11.",
  tanda:[{peran:"Dikeluarkan oleh",nama:"Krishna",jabatan:"Pjs. Kepala Teknik Tambang",tgl:"30 Oktober 2026"}],
  bagan:[
    {pohon:{t:"Komando Tanggap Darurat",p:["Site Manager","Krishna"],gaya:"utama",buka:true,kolom:true,c:[
      {t:"Koordinator Tanggap Darurat",p:["Deputy Site Manager","Rochmad Mujiono"],buka:true,kolom:true,c:[
        {t:"Dokter Klinik",p:["dr. Qotrunnada Alwi Zubaidah","Dokter Klinik"]},
        {t:"K3 dan Lingkungan",p:["M Hasin Dwi P","Gilang Prima Kusuma"]},
        {t:"Security",p:["Kepala Keamanan"]}]}
    ]}},
    {judul:"Penanggung Jawab Area",pohon:{wadah:true,kolom:true,c:[
      {t:"Zona 1",p:["Andhi Triyono (Koord)","Wahyudi Ibra, Security Pos 1"],buka:true,c:[
        {t:"First aid",p:["Genaldy, Alamsyah"]},
        {t:"Tanggap Kebakaran",p:["Syafruddin R, Sandra, Suang andi Palimbong"]},
        {t:"Tanggap Tumpahan",p:["Octo Albert W; Imam Solikin; Sakaria, Wildan"]}]},
      {t:"Zona 2",p:["Rusidi (Koord.)","Tony F","Semua KaBag"],c:[
        {t:"First aid",p:["Razlan; Wayan; Tito S; Andi A; Yobel Parisa K; Supardi; Yodianus; Amirul Mukminin, M Rusman F, Adi Gunawan"]},
        {t:"Tanggap Kebakaran",p:["Mursalim; Sabarudin; Sandra,"]},
        {t:"Tanggap Tumpahan",p:["Munawir, Yuli P, Dimas Ragil,"]}]},
      {t:"Zona 3",p:["Didik Setyawan (Koord)","Wilhelmus Y Nikky","Security"],c:[
        {t:"First aid",p:["M. Risky; Hatim; Hamdilah; ,Danang, sarmin , Hendra , Rijas"]},
        {t:"Tanggap Kebakaran",p:["Abdul Rohim; Tamzir, Abdul Halim;"]},
        {t:"Tanggap Tumpahan",p:["Gilang Prima K; M. Nuh ; Zakaria"]}]},
      {t:"Zona 4",p:["Yogi Aditya Widodo (Koord.)","Teguh Waguri","Semua KaBag"],c:[
        {t:"First aid",p:["Andi Subhan F, Muhlis EKo P, Marhadi, Barasion, Indra"]},
        {t:"Tanggap Kebakaran",p:["Ibnu Rizal; Wahid; Ismail H; Rully fadliansyah, Fauzy k."]},
        {t:"Tanggap Tumpahan",p:["Fauzan Suyuti, Rizky Okta, Sigit"]}]},
      {t:"Zona 5",p:["Khristiawan S. (Koord.)","M. Tasrif","Semua KaBag"],c:[
        {t:"First aid",p:["Panca; Suparman; Saudi Arabia, Eko Ardi, Muh Ilham"]},
        {t:"Tanggap Kebakaran",p:["Mulyadi; Luther D A; Ediwansyah; Abidin; Jasman,"]},
        {t:"Tanggap Tumpahan",p:["Liberty Sormin S; Imam Solikin; Dian S; Riswan Maing, Yustinus"]}]},
      {t:"Zona 6",p:["Iwan Harijadi (Koord.), M. Jafar","Darjat","Security"],c:[
        {t:"First aid",p:["Rudi; Marthen Upa; Tri Wahyu; Darwinson, Achmad Nur M"]},
        {t:"Tanggap Kebakaran",p:["Roni; Lukas A; M. Edy"]},
        {t:"Tanggap Tumpahan",p:["Jan Herman, M. Rifai, Joni B, Lukas, Wildan"]}]}
    ]}},
    {judul:"Tim Tanggap Darurat",pohon:{t:"Ketua ERT",p:["Emergency Response Team","Razlan"],gaya:"utama",buka:true,samping:[{t:"Bendahara",p:["Emergency Response Team","Abdul Rohim"]}],kolom:true,c:[
      {t:"Wakil Ketua",p:["Emergency Response Team","Ary Kurniawan","Wahid"],buka:true,kolom:true,c:[
        {t:"Sekretaris 1 & 2",p:["Emergency Response Team","Januarius J L P"],buka:true,kolom:true,
         c:[{t:"Seksi Peralatan",p:["Emergency Response Team","David Arianto","Panca Nugraha","Ismail Hamzah","Ivan Kholid"]},
            {t:"Seksi Informasi Komunikasi",p:["Emergency Response Team","Christoper Leonardo H","Rendra Pambudi","Marhadi","Muhtadibillah"]},
            {t:"Seksi Konsumsi",p:["Emergency Response Team","Ahmad Fauzan","Tamzir","Junaidy","Abdul Halim"]}],
         bawah:[{t:"Anggota",p:["Emergency Response Team","Fatah Fauzan","Ahmad","Andi Subhan","Sigit Purnomo","Akbar Adira Tama","Alrian Musa lambi","Sabri"]}]}
      ]}
    ]}}
  ]
});
