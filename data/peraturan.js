/* PERATURAN MIP (data/peraturan.js) — daftar tab dan versi. Isi tiap versi ada di folder peraturan/.
   Versi baru: taruh .js dan .pdf di peraturan/, lalu tambah SATU blok di "versi" (urutan bebas).
     v      : "TAHUN-BULAN" pengesahan, sama dengan akhiran nama berkas
     berkas : jalur tanpa ekstensi (.js = isi, .pdf = PDF resmi)
     kunci  : teks di dalam [" "] pada baris pertama berkas .js
     mulai / sampai : masa berlaku "YYYY-MM-DD" (sampai boleh dikosongkan)
   Tab baru: tambah satu blok di "tab". */
window.MIP_PERATURAN={
  eyebrow:"Kebijakan dan Aturan",
  judul:"Peraturan MIP",
  deskripsi:"Peraturan Perusahaan dan kebijakan MK3L PT Mandiri Intiperkasa: baca isinya di sini atau unduh PDF resminya.",
  tab:[
    {id:"perusahaan", label:"Peraturan Perusahaan", versi:[
      {v:"2025-08", judul:"Peraturan Perusahaan PT Mandiri Intiperkasa", mulai:"2025-08-08", sampai:"2027-08-07",
       berkas:"peraturan/peraturan_perusahaan-MIP-2025-08", kunci:"250808_Peraturan_Perusahaan_PT_MIP_2025"}
    ]},
    {id:"mk3l", label:"Peraturan MK3L", versi:[
      {v:"2026-06", judul:"Kebijakan MK3L PT Mandiri Intiperkasa", mulai:"2026-06-01",
       berkas:"peraturan/kebijakan-MK3L-MIP-2026-06", kunci:"260601_Kebijakan_MK3L_PT_MIP_Tahun_2026"}
    ]}
  ]
};
