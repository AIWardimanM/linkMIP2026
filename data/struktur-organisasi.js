/* Isi halaman "Struktur Organisasi" (#/struktur). Setiap bagan (satu versi SO) disimpan di BERKAS SENDIRI di folder data/struktur/ (so-<jenis>-<tahun>-<bulan>.js)
   dan dimuat lewat satu baris <script> di index.html. Berkas ini hanya berisi judul halaman dan urutan tab. Dua bentuk bagan dikenali:

   A. BAGAN POHON (garis atasan-bawahan; dipakai tab "MIP Site 2026")
      Kolom tab : id (unik, huruf kecil), label (teks tombol tab), judul, berlaku (mis. "Disahkan 1 Agustus 2026"),
                  pdf (opsional) PDF asli di dokumen/struktur-organisasi/, dinamai so-<jenis>-<tahun>-<bulan>.pdf
                  (jenis dan tahun-bulan sama dengan kolom jenis dan disahkan; huruf kecil, ekstensi .pdf), catatan (opsional),
                  golongan (opsional) {VI:"Manager",...} untuk keterangan golongan di legenda, legenda:false (opsional) untuk
                  menyembunyikan legenda, tanda (opsional) kotak pengesahan [{peran,nama,jabatan,tgl}].
      bagan     : daftar bagian dari atas ke bawah. Tiap bagian berupa
                    {judul:"Kantor Pusat", pohon:<jabatan>}    satu pohon dengan judul (judul boleh dihilangkan)
                    {pemisah:"MIP Site"}                       garis putus-putus pemisah antarbagian
      <jabatan> : {t:"Nama jabatan", p:["Nama pejabat",...], lv:"V", c:[<jabatan>,...], ...}
                    t      judul jabatan                         p   nama orang; "Vacant" = posisi kosong (kotak merah)
                    p     "Nama **" = ditulis dengan label "Plan promosi"
                    lv     golongan, mis. "VI", "V", "IV"        c   bawahan langsung (garis solid atasan ke bawahan)
                    kolom  true = bawahan c tampil berjajar sebagai kolom bercabang (layar lebar); tanpa ini bawahan
                           tampil sebagai daftar bertingkat di bawah atasannya. Kolom boleh bertingkat (manajer yang
                           berkolom:true di dalam kolom atasannya); lebar tiap kolom otomatis mengikuti jumlah kolom isinya
                    g      (diisi pada bawahan) nama kelompok kolom; kolom berurutan dengan g sama digabung di bawah satu label
                    samping [<jabatan>] kartu di samping atasan dengan garis (mis. Staff KTT; gaya:"independen" = garis putus-putus)
                    gaya   "utama" (kartu biru tua) atau "independen" (garis putus-putus)
                    kor    teks garis koordinasi: jabatan dan bawahannya dibingkai titik-titik dengan teks ini di bawahnya
                    buka   true = cabang ini terbuka saat pertama tampil di HP (di layar lebar semua cabang selalu terbuka)

   B. KARTU BERKELOMPOK (bentuk lama; tidak dipakai lagi oleh tab yang ada, tetap dikenali bila ada tab yang memakainya)
      Kolom tab : id, label, judul, berlaku, pdf, catatan, top:{t,p}, groups:[{title,sub,nodes:[{t,p,c}]} atau {title,sub,chips:[...]}]

   Cara menambah bagan Departemen Produksi (contoh paling sederhana, bentuk A):
     {id:"produksi",label:"Departemen Produksi",judul:"Struktur Organisasi Departemen Produksi",berlaku:"Disahkan ...",
      bagan:[{pohon:{t:"Production Superintendent",p:["Nama"],lv:"V",c:[
        {t:"Production Section A Supervisor",p:["Nama"]},{t:"Production Section B Supervisor",p:["Nama"]}]}}]}

   TAB BERTINGKAT (tab SO tidak membengkak saat ada versi baru)
     Tab utama   = satu per JENIS SO (mis. MIP Site, Tim Konservasi). Dibuat dari kolom jenis + jenisLabel pada berkas SO.
     Baris versi = semua versi SO sejenis: terbaru di kiri (diberi tanda "terbaru"), diurutkan menurut kolom disahkan.
     Klik tab utama = versi terbaru yang tampil. Label versi = tahun ("2026"); bila satu tahun punya dua versi atau lebih,
     labelnya "Bulan Tahun" ("Oktober 2026") dan diurutkan dari bulan terbaru.
     Alamat langsung:  #/struktur/<jenis>/<tahun>  atau  #/struktur/<jenis>/<tahun-bulan>
     Kolom wajib per berkas SO: id (unik), jenis, jenisLabel, disahkan ("TAHUN-BULAN"), judul, bagan.
     aktif:false menyembunyikan satu versi; urutan (di bawah) mengatur urutan tab utama.

   KOLOM TAMBAHAN BAGAN POHON
                    w      (angka) lebar kolom bila ingin lebih lebar dari kolom lain
                    lajur  (angka) pada jabatan dengan daftar nama panjang: nama dibagi beberapa lajur di layar lebar
                    wadah  true = jabatan tanpa kartu, hanya kolom bercabang di bawahnya (mis. daftar zona)
                    bawah  [<jabatan>] kartu di bawah semua bawahan, tersambung garis (mis. Anggota tim)

   BUKA / TUTUP CABANG
     Klik kartu yang punya angka kecil di sudutnya untuk membuka atau menutup cabangnya (komputer dan HP).
     Tombol "Buka semua" dan "Tutup semua" ada di atas bagan. Awalnya semua cabang terbuka di layar lebar;
     di HP hanya cabang yang diberi buka:true.

   UPDATE KONDISI SAAT INI (bukan SO resmi). SO resmi diperbarui setahun sekali; perubahan di antaranya dicatat sebagai bagan update.
   Berkas dibuat otomatis dari Template-Update-SO-Existing.xlsx (so_xlsx_ke_js.py), bernama so-<jenis>-update-<tahun>-<bulan>.js, dan bercirikan:
     resmi:false                          bagan tampil di tab versi tersendiri ("Update kondisi saat ini"), lengkap dengan banner dan stempel "bukan SO resmi"
     update:{tgl,dasar,disusun}           tanggal update (YYYY-MM-DD), id SO resmi yang menjadi dasar, nama penyusun
   Mesin membandingkan bagan update dengan SO resmi dasarnya: GANTI (pejabat berubah), VACANT BARU, UNIT BARU, dan daftar unit yang dihapus.
   Unit dicocokkan lewat jalur judul dari puncak bagan, jadi mengganti judul unit dihitung sebagai unit baru + unit dihapus.
   Hanya update terbaru per jenis yang tampil, dan update otomatis tersembunyi bila ada SO resmi yang lebih baru (bulan pengesahan lebih besar).
   Alamat langsung: #/struktur/<jenis>/update
*/
(window.MIP_PAGES=window.MIP_PAGES||{}).struktur={
  judul:"Struktur Organisasi MIP",
  deskripsi:"Bagan struktur organisasi PT Mandiri Intiperkasa. Pilih jenis bagan, lalu pilih versinya.",
  urutan:["site","engineering","proper","konservasi","komite-kp","tanggap-darurat"],
  data:{tabs:[]}
};
