/* SO MIP Site 2025 (disahkan 1 Juli 2025)
   Satu berkas = satu bagan (satu versi). Penjelasan semua kolom ada di data/struktur-organisasi.js.
   jenis       : kelompok tab utama (sama untuk semua versi SO yang sejenis)
   disahkan    : "TAHUN-BULAN" pengesahan; dasar urutan versi (terbaru tampil lebih dulu) dan label tab
   aktif       : false = bagan ini disembunyikan dari situs (berkas tetap boleh disimpan) */
(window.MIP_SO=window.MIP_SO||[]).push(
{id:"site-2025",
     jenis:"site",jenisLabel:"MIP Site",disahkan:"2025-07",aktif:true,label:"MIP Site 2025",judul:"Struktur Organisasi MIP Site dan Kantor Pusat (2025)",berlaku:"Disahkan 1 Juli 2025",pdf:"dokumen/struktur-organisasi/so-site-2025-07.pdf",
     catatan:"*act. = pelaksana tugas. Tanggal disahkan diambil dari tanda tangan pada bagan.",
     bagan:[
       {judul:"Kantor Pusat",pohon:{t:"Board of Director",gaya:"utama",samping:[{t:"Internal Auditor",gaya:"independen"}],kolom:true,c:[
         {t:"EXIM"},{t:"Procurement"},{t:"Marketing"},{t:"Technical & SHE"},{t:"Accounting"},
         {t:"GM Operasional"},{t:"Finance"},{t:"HRD - GA"},{t:"ITE"},{t:"Legal"}]}},
       {pemisah:"MIP Site"},
       {pohon:{t:"GM Support / Kepala Teknik Tambang",p:["M. Robert Boro"],gaya:"utama",buka:true,
         samping:[{t:"Staf Kepala Teknik Tambang",p:["Rochmad Mujiono","Ardi Nashri","Agustini Pardosi","M Hasim Dwi P","Gilang Prima K","Christian Samara P","Heru Rizka","Ersha Amanah"]}],kolom:true,c:[
         {g:"Operasional Site",t:"Operational Manager",p:["Krishna"],buka:true,kolom:true,c:[
           {t:"Engineering Superintendent",p:["Ardi Nashri"],buka:true,c:[
             {t:"Mine Plan Supervisor",p:["Khairani Ritonga"]},
             {t:"Survey Supervisor",p:["Hasanudin"]},
             {t:"Mine Development Supervisor",p:["Finaldy Hari Mulia"]},
             {t:"Mine Service & Project Supervisor",p:["Luther Tuntunan"]}]},
           {t:"Geology & QC Superintendent",p:["Freddy Leonardo"],c:[
             {t:"Geotechnic & Geohydrology Supervisor",p:["Efraim Alexander"]},
             {t:"Geology Supervisor",p:["Satwika Abhimantra"]},
             {t:"Quality Control Supervisor",p:["Fachriyadin U.T"]}]},
           {t:"Production Superintendent",p:["Vacant"],c:[
             {t:"Production Section A Supervisor",p:["Michael Karel T"]},
             {t:"Production Section B Supervisor",p:["Tony Franky H"]}]},
           {t:"CPP Superintendent",p:["Iwan Harijadi"],c:[
             {t:"CPP Krassi Supervisor",p:["Andhi Triyono","Darjat Gotama"]},
             {t:"CPP Sesayap Supervisor",p:["M Jafar"]},
             {t:"Washing Plant Supervisor",p:["Rusidi"]}]}]},
         {g:"Support",t:"Support Manager",p:["Rochmad Mujiono"],kolom:true,c:[
           {t:"GA & WHS Superintendent",p:["Marthen Petrus"],c:[
             {t:"M / E Supervisor",p:["Wilhelmus Y Nikky"]},
             {t:"Construction Supervisor",p:["Christian Samara P"]},
             {t:"General Services Supervisor",p:["Hairil Syahputra"]},
             {t:"Warehouse Supervisor",p:["Budiman"]}]},
           {t:"IT Supervisor",p:["Herdadi Purwalaksana"]},
           {t:"HRD Supervisor",p:["Johanes Suwandi W"]},
           {t:"Community Dev. Supervisor",p:["Aris Setiawan"]}]},
         {g:"K3",t:"HSE Superintendent",p:["M Hasim Dwi P *act."],c:[
           {t:"Safety Supervisor",p:["Didik Setiawan"]},
           {t:"Environment Supervisor",p:["Gilang Prima K"]},
           {t:"Head of Clinic",p:["Qotrunnada Alwi Zubaidah"]}]}
       ]}}
     ]}
);
