/* SO Engineering Management 2025 (berlaku 20 September 2025)
   Satu berkas = satu bagan (satu versi). Penjelasan semua kolom ada di data/struktur-organisasi.js.
   jenis       : kelompok tab utama (sama untuk semua versi SO yang sejenis)
   disahkan    : "TAHUN-BULAN" pengesahan; dasar urutan versi (terbaru tampil lebih dulu) dan label tab
   aktif       : false = bagan ini disembunyikan dari situs (berkas tetap boleh disimpan) */
(window.MIP_SO=window.MIP_SO||[]).push(
{id:"engineering-2025-09",
     jenis:"engineering",jenisLabel:"Engineering",disahkan:"2025-09",aktif:true,label:"Engineering 2025",judul:"Struktur Organisasi Engineering Management",berlaku:"Berlaku 20 September 2025",
     pdf:"dokumen/struktur-organisasi/so-engineering-2025-09.pdf",
     catatan:"** Plan promosi. * Proses promosi.",
     tanda:[{peran:"Dibuat oleh",nama:"Ardi Nashri S",jabatan:"Engineering Dept. Head",tgl:"20 September 2025"},
            {peran:"Diperiksa oleh",nama:"J. Suwandi W.",jabatan:"HRD",tgl:"20 September 2025"},
            {peran:"Disetujui oleh",nama:"M. Robert Boro",jabatan:"Kepala Teknik Tambang",tgl:"20 September 2025"}],
     bagan:[
       {pohon:{t:"Engineering Dept. Head",p:["Ardi Nashri S"],gaya:"utama",buka:true,kolom:true,c:[
         {t:"Mine Development",p:["Finaldi Hari M"],buka:true,kolom:true,c:[
           {t:"Project, Road & System",p:["Arif"]},
           {t:"Waste & Water Management Plan",p:["Wildan R"]}]},
         {t:"Mine Plan",p:["Khairani Ritonga"],buka:true,kolom:true,c:[
           {t:"Shortterm Plan",p:["Joniardi","Tri Nugroho"]},
           {t:"Longterm Plan",p:["Muh. Wardiman M."]}]},
         {t:"Mine Service",p:["Luther Tuntunan"],buka:true,kolom:true,c:[
           {t:"Outpit & Open Channel",p:["Kenny T."],c:[
             {t:"Crew",p:["Herman Carles","Dani Irawan","Akbal","Eka Ferdiansyah"]}]},
           {t:"Inpit & Reklamasi",p:["Hendry C"]}]},
         {t:"Mine Survey",p:["Hasanudin","Andri Triyanto **"],buka:true,kolom:true,c:[
           {t:"General (CPP, Enviro, Civil)",p:["Ambar Waskito S","Vacant"],c:[
             {t:"Ass. Survey General",p:["Vacant"],c:[
               {t:"Instrument & Crew",p:["Muhamad Ridwan H","Alan Abdul Fajar","Ari Indar Jaya","Ridwansyah","Abetman"]}]}]},
           {t:"PIT",p:["Dicky I Parrangan","Vacant"],c:[
             {t:"Ass. Surveyor PIT",p:["Didik Agus Y","Muhammad Aris"],c:[
               {t:"Instrument & Crew",p:["Joni Paliling","Aris Sigit P","Salim","Agus Jamhari","Restudiansya","Tamzir","Vacant"]}]}]},
           {t:"Aero Drone",p:["Bosi Api Rambe"],c:[
             {t:"Ass. Aero Survey",p:["Rifai H"]}]}]}
       ]}}
     ]}
);
