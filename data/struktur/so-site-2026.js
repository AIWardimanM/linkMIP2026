/* SO MIP Site 2026 (disahkan 1 Agustus 2026)
   Satu berkas = satu bagan (satu versi). Penjelasan semua kolom ada di data/struktur-organisasi.js.
   jenis       : kelompok tab utama (sama untuk semua versi SO yang sejenis)
   disahkan    : "TAHUN-BULAN" pengesahan; dasar urutan versi (terbaru tampil lebih dulu) dan label tab
   aktif       : false = bagan ini disembunyikan dari situs (berkas tetap boleh disimpan) */
(window.MIP_SO=window.MIP_SO||[]).push(
{id:"site-2026",
     jenis:"site",jenisLabel:"MIP Site",disahkan:"2026-08",aktif:true,label:"MIP Site 2026",judul:"Struktur Organisasi MIP Site dan Kantor Pusat (2026)",berlaku:"Disahkan 1 Agustus 2026",
     pdf:"dokumen/struktur-organisasi/so-site-2026-08.pdf",
     catatan:"*Staff koordinator khusus Support Office Tarakan.",
     golongan:{VI:"Manager",V:"Superintendent",IV:"Supervisor",III:"Staff"},
     tanda:[{peran:"Prepared by",nama:"Abdul Muid B.R",jabatan:"HR Div. Head",tgl:"01 Agustus 2026"},
            {peran:"Approved by",nama:"Handy Glivirgo",jabatan:"President Director",tgl:"01 Agustus 2026"}],
     bagan:[
       {judul:"Kantor Pusat",pohon:{t:"Board of Director",gaya:"utama",samping:[{t:"Internal Auditor",gaya:"independen"}],kolom:true,c:[
         {t:"EXIM",lv:"VI"},{t:"Procurement",lv:"VI"},{t:"Marketing",lv:"VI"},{t:"Technical & SHE",lv:"VI"},{t:"Accounting",lv:"VI"},
         {t:"GM Operasional",lv:"VI"},{t:"Finance",lv:"VI"},{t:"HRD - GA",lv:"VI"},{t:"ITE",lv:"VI"},{t:"Legal",lv:"VI"}]}},
       {pemisah:"MIP Site"},
       {pohon:{t:"Site Manager / Kepala Teknik Tambang",p:["Krishna"],lv:"VI",gaya:"utama",buka:true,
         samping:[{t:"Staff KTT",p:["Agustini Pardosi","Ersha Amanah"]}],kolom:true,c:[
         {t:"Deputy Site Manager",p:["Rochmad Mujiono"],lv:"VI",buka:true,kolom:true,c:[
           {g:"Pengawas operasional",t:"Engineering Superintendent",p:["Ardi Nashri"],lv:"V",buka:true,c:[
             {t:"Mine Plan Supervisor",p:["Khairani Ritonga"]},
             {t:"Survey Supervisor",p:["Hasanudin"]},
             {t:"Mine Development Supervisor",p:["Finaldy Hari Mulia"]},
             {t:"Mine Service & Project Supervisor",p:["Luther Tuntunan"]}]},
           {g:"Pengawas operasional",t:"Geology & QC Superintendent",p:["Freddy Leonardo"],lv:"V",c:[
             {t:"Geotechnic & Geohydrology",p:["Effraim Alexander"]},
             {t:"Geology Supervisor",p:["Satwika Abhimantra"]},
             {t:"Quality Control Supervisor",p:["Fachriyadin U.T"]},
             {t:"Drilling Supervisor",p:["Ariel Habel W"]}]},
           {g:"Pengawas operasional",t:"Production Superintendent",p:["Vacant"],lv:"V",c:[
             {t:"Production Section A Supervisor",p:["Michael Karel T"]},
             {t:"Production Section B Supervisor",p:["Tony Franky H"]}]},
           {g:"Pengawas operasional",t:"CPP Superintendent",p:["Iwan Harijadi"],lv:"V",c:[
             {t:"CPP Krassi Supervisor",p:["Andhi Triyono Darjat Gotama"]},
             {t:"CPP Sesayap Supervisor",p:["M Jafar"]},
             {t:"Washing Plant Supervisor",p:["Rusidi"]}]},
           {g:"Pengawas teknis",t:"GA & WHS Superintendent",p:["Marthen Petrus"],lv:"V",c:[
             {t:"M / E Supervisor",p:["Wilhelmus Y Nikky"]},
             {t:"Construction Supervisor",p:["Christian Samara P"]},
             {t:"General Services Supervisor",p:["Hairil Syahputra"]},
             {t:"Warehouse Supervisor",p:["Budiman"]}]},
           {g:"Pengawas teknis",t:"IT Supervisor",p:["Herdadi Purwalaksana"],lv:"IV"},
           {g:"Langsung ke Deputy",t:"HRD Supervisor",p:["Johanes Suwandi W"],lv:"IV"},
           {g:"Langsung ke Deputy",t:"Community Dev. Supervisor",p:["Aris Setiawan"],lv:"IV"},
           {g:"K3",t:"HSE Superintendent",p:["M Hasin Dwi P"],lv:"V",c:[
             {t:"Safety Supervisor",p:["Didik Setiawan"]},
             {t:"Environment Supervisor",p:["Gilang Prima K"]},
             {t:"Head of Clinic",p:["Qotrunnada Alwi Zubaidah"]}]},
           {g:"Tarakan",t:"Kepala Kantor",p:["Dody Achmad H. S"],lv:"V",kor:"Support Office Tarakan. Koordinasi dengan Operasional Site",c:[
             {t:"Shipping Supervisor",p:["Edy Ba'an"]},
             {t:"Logistic Staff Koordinator",p:["Slamet Sutrisno"]},
             {t:"Finance Staff Koordinator",p:["Resa Oktavianie"]}]}
         ]}]}}
     ]}
);
