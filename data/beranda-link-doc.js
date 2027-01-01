/* HUB LINK DOC di Beranda (diambil dari repo linkMIP2026).
   Tampil sebagai bagian "Hub Link DOC" di halaman Beranda, lengkap dengan pencarian, filter perusahaan,
   dan tombol buka/tutup. Untuk menyembunyikan seluruh bagian ini, ubah tampil:true menjadi false.

   perusahaan : logo di hublink2026/perusahaan/<kode>.webp (mip, mkp, rml, mha). Bila logo tidak ada, tampil kotak singkatan.
   bagian     : tiap bagian punya id, judul, dan grup tautan.
     grup     : title (judul), sub (keterangan), logos (kode perusahaan pemilik grup), items ([nama, alamat], ...)
                all:true = grup tetap tampil di semua filter perusahaan
                zoom:{id, pass} = kotak Meeting ID dan Passcode dengan tombol salin
     items    : ["Nama tautan","https://..."]. Alamat kosong "" tampil sebagai "Belum tersedia".
                Alamat yang diawali #/ membuka halaman di situs ini (contoh "#/dokumen").
   ikonKategori: nama tautan (huruf kecil) -> berkas ikon di hublink2026/kategori/<nama>.webp */
window.MIP_HUB={
  tampil:true,
  judul:"Hub Link DOC",
  keterangan:"Semua link meeting, materi, dan data DOC dalam satu tempat.",

  perusahaan:{
    mip:{abbr:"MIP", name:"PT Mandiri Intiperkasa",        color:"#E30613"},
    mkp:{abbr:"MKP", name:"PT Mandala Karya Prima",        color:"#E8A317"},
    rml:{abbr:"RML", name:"PT Riung Mitra Lestari",        color:"#27348B"},
    mha:{abbr:"MHA", name:"PT Mandiri Herindo Adiperkasa", color:"#FF5A00"}
  },

  bagian:[
  { id:"meeting", tab:"Link Meeting", title:"Link Meeting DOC", groups:[
    { title:"Google Meet — MKP", logos:["mkp"], items:[
      ["DOC Produksi","https://meet.google.com/thp-vnwh-zbb"],
      ["DOC Engineering","https://meet.google.com/ech-gmnw-dje"] ]},
    { title:"Google Meet — RML", logos:["rml"], items:[
      ["DOC Produksi","https://meet.google.com/coz-mjmd-mzb"],
      ["DOC Engineering","https://meet.google.com/fmg-jjcd-qoh"],
      ["DOC Open Channel","https://meet.google.com/pne-oxij-nfv"] ]},
    { title:"Google Meet — Gabungan", sub:"MKP, RML, MHA", logos:["mkp","rml","mha"], items:[
      ["DOC Pit Service","https://meet.google.com/hbs-djeg-boc"],
      ["DOC MHA","https://meet.google.com/ire-ymtn-bkg"] ]},
    { title:"Zoom Meeting", all:true, items:[
      ["Link Zoom DOC","https://us06web.zoom.us/j/84530605800?pwd=yeJNLfxbYQubx1ZbHEtObcrgI8qA8n.1"] ],
      zoom:{ id:"845 3060 5800", pass:"55555" } }
  ]},
  { id:"materi", tab:"Link Materi", title:"Link Materi DOC", groups:[
    { title:"MKP", sub:"PT Mandala Karya Prima", logos:["mkp"], items:[
      ["Front & Staging Pit","https://drive.google.com/drive/folders/1Ehdn3esTH7TEwNUY2EggMkqGPrgRxy2E"],
      ["Disposal","https://drive.google.com/drive/folders/1wNivpXt-2tFhFMNE_HSr5nkkb7LhlPUy"],
      ["Pit Service","https://drive.google.com/drive/folders/1nGGH8F6Dde4i3T3SY_XkMKLneBLqMpIE"],
      ["Google Sheet DOC","https://docs.google.com/spreadsheets/d/1_trW18fgBAxREdUC_wIU9PkhRiDOlGOB24h8fUqWnuY/edit?gid=1133907742#gid=1133907742"],
      ["Google Sheet Dewatering","https://docs.google.com/spreadsheets/d/1bwvNJ6yRu3cABMgHV9KBDQfNndPeP2t-1W3TDgsSi7E/edit?gid=1839051424#gid=1839051424"],
      ["Pengajuan Overcut","https://drive.google.com/drive/folders/18LX6srIEm2_C4J0_gVMwyyQl811JTOQi"],
      ["Form Overstrip","https://docs.google.com/spreadsheets/d/10dSk9hNs8zZJv4dX0PE7XmPdHDuoH03A0RdGe2CA_k4/edit?gid=1385285817#gid=1385285817"] ]},
    { title:"RML", sub:"PT Riung Mitra Lestari", logos:["rml"], items:[
      ["Front & Staging Pit","https://drive.google.com/drive/folders/1KwXNLrtdJhdKw68C52QW7ZSEUVGtm4lw"],
      ["Disposal","https://drive.google.com/drive/folders/1th99rd6cSr-uif57dxsy-CKg1JNrqgkz"],
      ["Pit Service","https://drive.google.com/drive/folders/1eoklTxVu9prmICsa0ezhwcWvOxjuc2-U"],
      ["Google Sheet DOC","https://docs.google.com/spreadsheets/d/1sxFR5CqjlLZEmhhHUZ2afE0mx-loqyPzgGOYPF2FUuk/edit?gid=1296908563#gid=1296908563"],
      ["Google Sheet Dewatering","https://docs.google.com/spreadsheets/d/1klcXrper-PeYU0QRr5pl_YhgzFyJvRDj67tIc6IuJnM/edit?gid=348810818#gid=348810818"],
      ["Pengajuan Overcut","https://drive.google.com/drive/folders/1Z326FWH3McTAQ_P05ZZwpkWJkWSUiKPd"],
      ["Form Overstrip","https://docs.google.com/spreadsheets/d/10dSk9hNs8zZJv4dX0PE7XmPdHDuoH03A0RdGe2CA_k4/edit?gid=1385285817#gid=1385285817"] ]}
  ]},
  { id:"data", tab:"Data Lainnya", title:"Link Data Lainnya", groups:[
    { title:"Data & Dokumen", sub:"PT Mandiri Intiperkasa", logos:["mip"], items:[
      ["Data Rekonsil Reklamasi","https://drive.google.com/drive/folders/1imIaxg-AZRSPZwtKSP7rjIUsKQU9gZuO"],
      ["Dokumen SOP & STD Engineering","https://dokumen-eng-mip.vercel.app/#/dokumen"],
      ["Dokumen SOP & STD Produksi","#/dokumen"] ]}
  ]}
],

  ikonKategori:{
    "front & staging pit":"front-staging-pit",
    "disposal":"disposal",
    "pit service":"pit-service",
    "google sheet dewatering":"dewatering",
    "dewatering":"dewatering",
    "pengajuan overcut":"overcut",
    "overcut":"overcut",
    "form overstrip":"overstrip",
    "overstrip":"overstrip",
    "data rekonsil reklamasi":"reklamasi",
    "reklamasi":"reklamasi",
    "dokumen sop & std engineering":"sop-std",
    "dokumen sop & std produksi":"sop-std",
    "dokumen sop & std":"sop-std"
  }
};
