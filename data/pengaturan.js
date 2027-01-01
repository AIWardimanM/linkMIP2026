/* PENGATURAN SITUS (data/pengaturan.js) — semua teks dan pilihan khas departemen diatur di sini.
   sistem/mesin.js dan sistem/tampilan.css dipakai bersama oleh semua departemen.

   dept        : nama departemen, dipakai di judul halaman dan teks.
   kode        : kode departemen pada nomor dokumen (MIP/SOP/PRD/001 -> "PRD").
   menu        : true = halaman tampil di menu, false = disembunyikan (alamatnya diarahkan ke Beranda).
                 Tab daftar dokumen tiap departemen memakai kunci "dokumen-prd", "dokumen-eng", dst.
                 Catatan: menyembunyikan hanya mengubah tampilan, berkas datanya tetap bisa dibuka.
   daftar      : satu tab Dokumen per departemen. Urutan tab, nama tab, alamat (#/dokumen-prd), teks halaman,
                 dan apakah filter "kelompok alur kegiatan" dipakai. Datanya ada di data/daftar-dokumen-<dept>.js.
   zoom        : tautan rapat di kanan atas. Kosongkan [] bila tidak perlu.
   jenis       : jenis dokumen, urutan tampil, dan warnanya.
   kelompok    : pengelompokan dokumen menurut alur kegiatan (filter berwarna di atas daftar dokumen).
                 Satu blok per departemen: kelompok:{PRD:{...}, ENG:{...}}. Tiap blok berisi judul, petunjuk,
                 daftar kelompok, dan "peta" (ID dokumen -> kunci kelompok). Dokumen juga bisa dimasukkan
                 dengan mengisi field "kelompok" langsung pada barisnya di data/daftar-dokumen-<dept>.js.
                 Filter kelompok hanya tampil di tab yang mengaktifkannya (daftar -> kelompok:true).
                 Ikon: isi SVG 24x24 (garis), boleh dibiarkan seperti contoh. */
window.MIP_SITUS={
  dept:"Produksi",
  kode:"PRD",
  perusahaan:"PT Mandiri Intiperkasa",
  namaSitus:"Hub Link MIP 2026",

  /* nama departemen menurut kode pada nomor dokumen (MIP/SOP/<KODE>/001).
     Kode ini juga menjadi bagian nama berkas: sop-eng-001.js, sop-prd-001.js. */
  departemen:{
    ENG:"Engineering MIP",
    PRD:"Produksi MIP",
    CDV:"Community Development",
    CPP:"Coal Processing Plant",
    DCO:"Document Control",
    ENV:"Environment",
    GAW:"General Affair & Warehouse",
    GEO:"Geologi & Geoteknik",
    HRD:"Human Resources",
    ITE:"Information Technology",
    KLN:"Klinik",
    MRE:"Management Representative",
    OHS:"K3 (OHS)",
    QCO:"Quality Control",
    WSP:"Washing Plant"
  },

    menu:{
    beranda:true,
    "dokumen-prd":true,
    "dokumen-eng":true,
    "dokumen-lain":true,
    peraturan:true,
    agenda:false,     /* aktifkan setelah data/agenda-tim.js diarahkan ke spreadsheet tim Produksi */
    cuti:false,       /* aktifkan setelah data/roster-cuti.js diarahkan ke roster tim Produksi */
    tautan:true,
    struktur:true,
    email:true
  },

  /* menu yang diberi lencana BARU (Beranda tidak pernah). Hapus dari daftar untuk mencabutnya; [] = tanpa lencana. */
  lencanaBaru:["dokumen-prd","dokumen-eng","dokumen-lain","peraturan","agenda","cuti","tautan","struktur","email"],

  zoom:[
    {nama:"DOC Selasa sd. Minggu", url:"https://us06web.zoom.us/j/89572906444?pwd=Zjkq8L7PfS8JYvo5nIai6w0vfDfZYm.1"},
    {nama:"DOC Senin",             url:"https://us06web.zoom.us/j/84530605800?pwd=yeJNLfxbYQubx1ZbHEtObcrgI8qA8n.1"},
    {nama:"Meeting BOD",           url:"https://us02web.zoom.us/j/89564881040?pwd=N3aMroX1dLE4VjIcaaud54eYCGxEb8.1"}
  ],

  jenis:{
    urutan:["MAN","SOP","INK","STD","FRM"],
    MAN:{nama:"Manual", warna:"#9B1C31", aksen:"#E30613", latar:"#FBEDEF"},
    SOP:{nama:"Standar Operasional Prosedur", warna:"#27348B", aksen:"#E8A317", latar:"#EEF0FA"},
    INK:{nama:"Instruksi Kerja",              warna:"#5F6778", aksen:"#C8702A", latar:"#F1F2F5"},
    STD:{nama:"Standar Parameter",            warna:"#0E7C66", aksen:"#4FB98A", latar:"#E8F5F0"},
    FRM:{nama:"Formulir",                     warna:"#7A3E9D", aksen:"#C08AE0", latar:"#F4EEF8"},
    JSA:{nama:"Job Safety Analysis",          warna:"#B45309", aksen:"#E30613", latar:"#FDF1E6"}
  },

  kelompok:{
    LAIN:{
      judul:"Departemen",
      petunjuk:"Pilih satu departemen untuk menyaring dokumen",
      daftar:[
        {k:"cdv", n:"CDV", s:"Community Development", c:"#2E8B3E", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'},
        {k:"cpp", n:"CPP", s:"Coal Processing Plant", c:"#B45309", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'},
        {k:"dco", n:"DCO", s:"Document Control", c:"#3F4FC4", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'},
        {k:"env", n:"ENV", s:"Environment", c:"#0F8B8D", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'},
        {k:"gaw", n:"GAW", s:"General Affair & Warehouse", c:"#D98200", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'},
        {k:"geo", n:"GEO", s:"Geologi & Geoteknik", c:"#2B7BD6", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'},
        {k:"hrd", n:"HRD", s:"Human Resources", c:"#7A3E9D", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'},
        {k:"ite", n:"ITE", s:"Information Technology", c:"#2E8B3E", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'},
        {k:"kln", n:"KLN", s:"Klinik", c:"#B45309", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'},
        {k:"mre", n:"MRE", s:"Management Representative", c:"#3F4FC4", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'},
        {k:"ohs", n:"OHS", s:"K3 (OHS)", c:"#0F8B8D", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'},
        {k:"qco", n:"QCO", s:"Quality Control", c:"#D98200", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'},
        {k:"wsp", n:"WSP", s:"Washing Plant", c:"#2B7BD6", i:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'}
      ],
      peta:{}
    },
    PRD:{
      judul:"Kelompok dokumen",
      petunjuk:"Pilih satu kelompok untuk menyaring dokumen",
      daftar:[
        {k:"lahan", n:"Land Clearing dan Soil", s:"Pembukaan lahan",     c:"#2E8B3E", i:'<path d="M12 21v-8M12 13c0-4-3-6.5-7-6.5 0 4 3 6.5 7 6.5zM12 15c0-3.2 2.4-5.5 6.5-5.5 0 3.5-2.6 5.5-6.5 5.5z"/>'},
        {k:"ob",    n:"Overburden dan Disposal",s:"Gali, angkut, buang",c:"#B45309", i:'<path d="M3 19h18M5 19l5-9 3 4 2-3 4 8"/>'},
        {k:"coal",  n:"Batubara",               s:"Coal getting, timbangan",c:"#1B2566", i:'<path d="M5 15l3-6h8l3 6zM4 15h16v4H4z"/>'},
        {k:"jalan", n:"Jalan dan Hauling",      s:"Jalan tambang",       c:"#D98200", i:'<path d="M8 21L10.5 3M16 21L13.5 3M12 5.5v2.5M12 11v3M12 17v3"/>'},
        {k:"air",   n:"Dewatering dan Drainase",s:"Air tambang",         c:"#2B7BD6", i:'<path d="M12 3C9 7.5 5.5 11 5.5 15a6.5 6.5 0 0013 0C18.5 11 15 7.5 12 3z"/>'}
      ],
      peta:{
        "MIP-SOP-PRD-001":"lahan","MIP-SOP-PRD-002":"lahan","MIP-FRM-PRD-001":"lahan","MIP-FRM-PRD-002":"lahan",
        "MIP-SOP-PRD-003":"ob","MIP-STD-PRD-002":"ob","MIP-STD-PRD-003":"ob","MIP-FRM-PRD-003":"ob","MIP-FRM-PRD-013":"ob","MIP-FRM-PRD-015":"ob",
        "MIP-SOP-PRD-004":"coal","MIP-SOP-PRD-006":"coal","MIP-STD-PRD-001":"coal","MIP-INK-PRD-001":"coal","MIP-FRM-PRD-016":"coal",
        "MIP-SOP-PRD-007":"jalan","MIP-FRM-PRD-009":"jalan","MIP-FRM-PRD-010":"jalan","MIP-FRM-PRD-017":"jalan",
        "MIP-SOP-PRD-005":"air","MIP-SOP-PRD-008":"air","MIP-FRM-PRD-004":"air","MIP-FRM-PRD-005":"air","MIP-FRM-PRD-007":"air",
        "MIP-FRM-PRD-011":"air","MIP-FRM-PRD-014":"air"
      }
    },

    ENG:{
      judul:"Kelompok dokumen",
      petunjuk:"Pilih satu kelompok untuk menyaring dokumen",
      daftar:[
        {k:"plan",  n:"Perencanaan",      s:"Rencana dan desain", c:"#3F4FC4", i:'<ellipse cx="12" cy="12" rx="9" ry="6.5"/><ellipse cx="12.8" cy="12.4" rx="5" ry="3.3"/><ellipse cx="13.4" cy="12.6" rx="1.6" ry="1"/>'},
        {k:"svy",   n:"Pengukuran",       s:"Survei dan volume",  c:"#0F8B8D", i:'<circle cx="12" cy="6.5" r="3"/><path d="M12 9.5V12M12 12l-5 9M12 12l5 9M12 12v9"/>'},
        {k:"road",  n:"Jalan dan Hauling",s:"Jalan dan angkut",   c:"#D98200", i:'<path d="M8 21L10.5 3M16 21L13.5 3M12 5.5v2.5M12 11v3M12 17v3"/>'},
        {k:"drain", n:"Penyaliran",       s:"Air dan lumpur",     c:"#2B7BD6", i:'<path d="M12 3C9 7.5 5.5 11 5.5 15a6.5 6.5 0 0013 0C18.5 11 15 7.5 12 3z"/>'},
        {k:"rec",   n:"Reklamasi",        s:"Pemulihan lahan",    c:"#2E8B3E", i:'<path d="M12 21v-8M12 13c0-4-3-6.5-7-6.5 0 4 3 6.5 7 6.5zM12 15c0-3.2 2.4-5.5 6.5-5.5 0 3.5-2.6 5.5-6.5 5.5z"/>'}
      ],
      peta:{
        "MIP-SOP-ENG-002":"plan","MIP-SOP-ENG-005":"plan","MIP-SOP-ENG-007":"plan","MIP-SOP-ENG-008":"plan",
        "MIP-INK-ENG-001":"plan","MIP-STD-ENG-001":"plan","MIP-STD-ENG-002":"plan","MIP-STD-ENG-003":"plan",
        "MIP-STD-ENG-005":"plan","MIP-STD-ENG-006":"plan",
        "MIP-SOP-ENG-001":"svy","MIP-SOP-ENG-003":"svy","MIP-SOP-ENG-004":"svy","MIP-SOP-ENG-015":"svy","MIP-SOP-ENG-018":"svy",
        "MIP-INK-ENG-002":"svy","MIP-INK-ENG-008":"svy","MIP-INK-ENG-009":"svy","MIP-INK-ENG-010":"svy","MIP-STD-ENG-004":"svy",
        "MIP-SOP-ENG-009":"road","MIP-SOP-ENG-010":"road","MIP-SOP-ENG-016":"road","MIP-SOP-ENG-017":"road","MIP-SOP-ENG-019":"road",
        "MIP-INK-ENG-004":"road",
        "MIP-SOP-ENG-011":"drain","MIP-SOP-ENG-013":"drain","MIP-SOP-ENG-014":"drain","MIP-INK-ENG-003":"drain","MIP-STD-ENG-007":"drain",
        "MIP-SOP-ENG-006":"rec","MIP-SOP-ENG-012":"rec"
      }
    }
  },
  beranda:{
    judul:"Dokumen dan informasi Produksi",
    deskripsi:"Pusat dokumen SOP, instruksi kerja, standar, formulir, tautan kerja, dan kontak Departemen Produksi PT Mandiri Intiperkasa."
  },
  daftar:{
    urutan:["PRD","ENG","LAIN"],
    LAIN:{
      tab:"Dokumen MIP Lainnya", alamat:"dokumen-lain", kelompok:true,
      eyebrow:"Daftar Induk Dokumen",
      judul:"Dokumen MIP Lainnya",
      deskripsi:"Daftar induk dokumen departemen lain di PT Mandiri Intiperkasa, di luar Produksi dan Engineering."
    },
    PRD:{
      tab:"Dokumen Produksi", alamat:"dokumen-prd", kelompok:true,
      eyebrow:"Kaidah Pertambangan yang Baik",
      judul:"Dokumen Produksi",
      deskripsi:"Daftar induk SOP, INK, standar, dan formulir Departemen Produksi. Dokumen yang isinya sudah dimuat bisa dibaca langsung di sini, dicari per kata, dan diunduh sebagai PDF."
    },
    ENG:{
      tab:"Dokumen Engineering", alamat:"dokumen-eng", kelompok:true,
      eyebrow:"Kaidah Pertambangan yang Baik",
      judul:"Dokumen Engineering",
      deskripsi:"Daftar induk SOP, INK, dan standar Departemen Engineering. Dokumen yang isinya sudah dimuat bisa dibaca langsung di sini, dicari per kata, dan diunduh sebagai PDF."
    }
  }
};
