/* SO Program Penilaian Peringkat Kinerja Lingkungan / PROPER (disahkan 11 Agustus 2025)
   Satu berkas = satu bagan (satu versi). Penjelasan semua kolom ada di data/struktur-organisasi.js.
   jenis       : kelompok tab utama (sama untuk semua versi SO yang sejenis)
   disahkan    : "TAHUN-BULAN" pengesahan; dasar urutan versi (terbaru tampil lebih dulu) dan label tab
   aktif       : false = bagan ini disembunyikan dari situs (berkas tetap boleh disimpan) */
(window.MIP_SO=window.MIP_SO||[]).push({
  id:"proper-2025-08",jenis:"proper",jenisLabel:"PROPER",disahkan:"2025-08",aktif:true,label:"PROPER 2025",
  judul:"Struktur Organisasi Program Penilaian Peringkat Kinerja Lingkungan (PROPER)",berlaku:"Disahkan 11 Agustus 2025",
  pdf:"dokumen/struktur-organisasi/so-proper-2025-08.pdf",
  catatan:"Pada tiap tim, nama pertama adalah koordinator (Manager Lingkungan pada Tim Penilaian Daur Hidup dan Manager Energi pada Tim Efisiensi Energi); nama berikutnya adalah anggota.",
  tanda:[{peran:"Dibuat oleh",nama:"M. Hasim Dwi Prajitno",jabatan:"Act. Superintendent HSE",tgl:"10 Agustus 2025"},
         {peran:"Diketahui oleh",nama:"M. Robert Boro",jabatan:"General Manager",tgl:"11 Agustus 2025"},
         {peran:"Disetujui oleh",nama:"Handy Glivirgo",jabatan:"Direktur Utama",tgl:"11 Agustus 2025"}],
  bagan:[
    {pohon:{t:"Board of Director",p:["Handy Glivirgo"],gaya:"utama",buka:true,kolom:true,c:[
      {t:"Kepala Teknik Tambang Penasehat",p:["M. Robert Boro"],buka:true,kolom:true,c:[
        {t:"Ketua dan Wakil Ketua",p:["Ardi Nashri Sofwan (Ketua)","Gilang Prima Kusuma (Wakil)"],buka:true,samping:[{t:"Sekretaris",p:["M. Hasim Dwi Prajitno"]}],kolom:true,c:[
          {t:"Tim Penilaian Daur Hidup",p:["Eva Dwi R (Manager Lingkungan)","Wardiman","Abdul Rohim","Andi Tryono"]},
          {t:"Tim Implementasi SML",p:["Didik Setyawan (Koordinator)","Riyan Hidayat","M Akmal Sabili"]},
          {t:"Tim Efisiensi Energi",p:["Rochmad M (Manager Energi)","Delafany R","Arif (Minedev)"]},
          {t:"Tim Penurunan Emisi",p:["Wilhelmus Nikky (Koordinator)","M Nuh","July Rezky Purba","Pranata Mahardika"]},
          {t:"Tim Efisiensi Air dan Penurunan Beban",p:["Ricky J Hutagalung (Koordinator)","Erwin Haryanto","Risky Musalamat","Yatno","Zulkarnain"]},
          {t:"Tim Pengurangan dan Pemanfaatan LB3",p:["Sakaria (Koordinator)","Budiman","Ibrahim","Indra Solihin"]},
          {t:"Tim Pengurangan dan Pemanfaatan Limbah Non B3",p:["Eko Saptono (Koordinator)","Darjat Gotama","Dimas Ragil","Yuli Prasetiyo Wibowo","Mustadir"]},
          {t:"Tim Pengurangan dan Pemanfaatan Sampah",p:["Johanes Suwandi Wijaya (Koordinator)","Syamsudin","Hairil Syahputra","Aminudin","Martani","Abdul Hatim"]},
          {t:"Tim Perlindungan dan Keanekaragaman Hayati",p:["Heru Rizka Santosa (Koordinator)","M. Bayu","Januarius Jubellum LMP","David Arianto"]},
          {t:"Tim Pemberdayaan Masyarakat",p:["Aris Setiawan (Koordinator)","Kms. Dirga Aditya Fahlevi","Herry Irawan","Eldwin Bin Luther S"]},
          {t:"Tim Tanggap Kebencanaan",p:["Razlan (Koordinator)","Rendra Pambudi","Ary Kurniawan","Christopher Leonardo Halim"]}
        ]}]}]}}
  ]
});
