/* SO Struktur Organisasi MIP Site dan Kantor Pusat (2026) · UPDATE KONDISI SAAT INI (26 Desember 2026). BUKAN SO RESMI.
   Dibuat dari Template-Update-SO-Existing.xlsx (sheet SITE). Dasar: SO resmi site-2026.
   resmi:false = tampil di tab versi 'Update kondisi saat ini' (banner + stempel 'bukan SO resmi'), terpisah dari SO resmi.
   aktif:false = sembunyikan dari situs tanpa menghapus berkas. */
(window.MIP_SO=window.MIP_SO||[]).push({
  id:"site-update-2026-12",jenis:"site",disahkan:"2026-12",aktif:true,resmi:false,
  label:"Update kondisi saat ini",judul:"Struktur Organisasi MIP Site dan Kantor Pusat (2026)",berlaku:"Update kondisi saat ini, 26 Desember 2026 (bukan SO resmi)",
  update:{tgl:"2026-12-26",dasar:"site-2026",disusun:""},
  catatan:"*Staff koordinator khusus Support Office Tarakan.",
  golongan:{"VI": "Manager", "V": "Superintendent", "IV": "Supervisor", "III": "Staff"},
  bagan:[
    {judul:"Kantor Pusat", pohon:
      {t:"Board of Director",p:["Handy Glivirgo"],gaya:"utama",kolom:true,samping:[{t:"Internal Auditor",gaya:"independen"}],c:[
        {t:"EXIM",lv:"VI"},
        {t:"Procurement",lv:"VI"},
        {t:"Marketing",lv:"VI"},
        {t:"Technical & SHE",lv:"VI"},
        {t:"Accounting",lv:"VI"},
        {t:"GM Operasional",p:["Eddy Marlon"],lv:"VI"},
        {t:"Finance",lv:"VI"},
        {t:"HRD - GA",p:["Abdul Muid"],lv:"VI"},
        {t:"ITE",lv:"VI"},
        {t:"Legal",lv:"VI"}]}},
    {pemisah:"MIP Site"},
    {pohon:
      {t:"Site Manager / Kepala Teknik Tambang",p:["Krishna"],lv:"VI",gaya:"utama",buka:true,kolom:true,samping:[{t:"Staff KTT",p:["Agustini Pardosi", "Ersha Amanah"]}],c:[
        {t:"Deputy Site Manager",p:["Rochmad Mujiono"],lv:"VI",buka:true,kolom:true,c:[
          {t:"Engineering Superintendent",p:["Ardi Nashri"],lv:"V",buka:true,g:"Pengawas operasional",c:[
            {t:"Mine Plan Supervisor",p:["Khairani Ritonga"]},
            {t:"Survey Supervisor",p:["Hasanudin"]},
            {t:"Mine Development Supervisor",p:["Finaldy Hari Mulia"]},
            {t:"Mine Service & Project Supervisor",p:["Luther Tuntunan"]}]},
          {t:"Geology & QC Superintendent",p:["Freddy Leonardo"],lv:"V",g:"Pengawas operasional",c:[
            {t:"Geotechnic & Geohydrology",p:["Effraim Alexander"]},
            {t:"Geology Supervisor",p:["Satwika Abhimantra"]},
            {t:"Quality Control Supervisor",p:["Fachriyadin U.T"]},
            {t:"Drilling Supervisor",p:["Ariel Habel W"]}]},
          {t:"Production Superintendent",p:["Vacant"],lv:"V",g:"Pengawas operasional",c:[
            {t:"Production Section A Supervisor",p:["Michael Karel T"]},
            {t:"Production Section B Supervisor",p:["Tony Franky H"]}]},
          {t:"CPP Superintendent",p:["Iwan Harijadi"],lv:"V",g:"Pengawas operasional",c:[
            {t:"CPP Krassi Supervisor",p:["Andhi Triyono", "Darjat Gotama"]},
            {t:"CPP Sesayap Supervisor",p:["M Jafar"]},
            {t:"Washing Plant Supervisor",p:["Rusidi"]}]},
          {t:"GA & WHS Superintendent",p:["Vacant"],lv:"V",g:"Pengawas teknis",c:[
            {t:"M / E Supervisor",p:["Wilhelmus Y Nikky"]},
            {t:"Construction Supervisor",p:["Vacant"]},
            {t:"General Services Supervisor",p:["Hairil Syahputra"]},
            {t:"Warehouse Supervisor",p:["Budiman"]}]},
          {t:"IT Supervisor",p:["Herdadi Purwalaksana"],lv:"IV",g:"Pengawas teknis"},
          {t:"HRD Supervisor",p:["Johanes Suwandi W"],lv:"IV",g:"Langsung ke Deputy"},
          {t:"Community Dev. Supervisor",p:["Aris Setiawan"],lv:"IV",g:"Langsung ke Deputy"},
          {t:"HSE Superintendent",p:["M Hasin Dwi P"],lv:"V",g:"K3",c:[
            {t:"Safety Supervisor",p:["Didik Setiawan"]},
            {t:"Environment Supervisor",p:["Gilang Prima K"]},
            {t:"Head of Clinic",p:["Qotrunnada Alwi Zubaidah"]}]},
          {t:"Kepala Kantor",p:["Dody Achmad H. S"],lv:"V",kor:"Support Office Tarakan. Koordinasi dengan Operasional Site",g:"Tarakan",c:[
            {t:"Shipping Supervisor",p:["Edy Ba'an"]},
            {t:"Logistic Staff Koordinator",p:["Slamet Sutrisno"]},
            {t:"Finance Staff Koordinator",p:["Resa Oktavianie"]}]}]}]}}
  ]
});
