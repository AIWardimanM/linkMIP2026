# Sitemap Dokumen Produksi

> Dibuat otomatis oleh `.github/scripts/buat-sitemap.js` setiap ada commit ke `main`. **Jangan diedit manual**, perubahan akan tertimpa. Daftar induk terakhir diperbarui: 2026-12-15.

## Halaman situs

| Halaman | Alamat | Tampil di menu | Berkas data | Folder terkait |
|---|---|---|---|---|
| Beranda | `#/beranda` | ya | `data/beranda.js`<br>`data/beranda-link-doc.js` | `hublink2026/` |
| Dokumen Produksi | `#/dokumen-prd` | ya | `data/daftar-dokumen-prd.js` | - |
| Dokumen Engineering | `#/dokumen-eng` | ya | `data/daftar-dokumen-eng.js` | - |
| Dokumen MIP Lainnya | `#/dokumen-lain` | ya | `data/daftar-dokumen-lain.js` | - |
| Isi satu dokumen | `#/dokumen/[ID]` | ya | - | `dokumen-js/`<br>`dokumen/pdf/`<br>`dokumen/png/` |
| Agenda Tim | `#/agenda` | disembunyikan | `data/agenda-tim.js` | - |
| Roster Cuti | `#/cuti` | disembunyikan | `data/roster-cuti.js` | - |
| Daftar Tautan | `#/tautan` | ya | `data/tautan.js` | - |
| Struktur Organisasi | `#/struktur` | ya | `data/struktur-organisasi.js` | `dokumen/struktur-organisasi/` |
| Daftar Email | `#/email` | ya | `data/daftar-email.js` | - |

```mermaid
flowchart LR
  h0["Beranda<br/>#35;/beranda"]
  d0(["data/beranda.js"])
  h0 --> d0
  d1(["data/beranda-link-doc.js"])
  h0 --> d1
  f0[/"hublink2026/"/]
  h0 --> f0
  h1["Dokumen Produksi<br/>#35;/dokumen-prd<br/>29 dokumen"]
  d2(["data/daftar-dokumen-prd.js"])
  h1 --> d2
  h2["Dokumen Engineering<br/>#35;/dokumen-eng<br/>33 dokumen"]
  d3(["data/daftar-dokumen-eng.js"])
  h2 --> d3
  h3["Dokumen MIP Lainnya<br/>#35;/dokumen-lain<br/>730 dokumen"]
  d4(["data/daftar-dokumen-lain.js"])
  h3 --> d4
  h4["Isi satu dokumen<br/>#35;/dokumen/[ID]"]
  f1[/"dokumen-js/"/]
  h4 --> f1
  f2[/"dokumen/pdf/"/]
  h4 --> f2
  f3[/"dokumen/png/"/]
  h4 --> f3
  h5["Agenda Tim<br/>#35;/agenda<br/>(disembunyikan)"]
  d5(["data/agenda-tim.js"])
  h5 --> d5
  h6["Roster Cuti<br/>#35;/cuti<br/>(disembunyikan)"]
  d6(["data/roster-cuti.js"])
  h6 --> d6
  h7["Daftar Tautan<br/>#35;/tautan"]
  d7(["data/tautan.js"])
  h7 --> d7
  h8["Struktur Organisasi<br/>#35;/struktur"]
  d8(["data/struktur-organisasi.js"])
  h8 --> d8
  f4[/"dokumen/struktur-organisasi/"/]
  h8 --> f4
  h9["Daftar Email<br/>#35;/email"]
  d9(["data/daftar-email.js"])
  h9 --> d9
  style h5 stroke-dasharray: 5 5
  style h6 stroke-dasharray: 5 5
```

## Dokumen

| Jenis | Jumlah | Isi lengkap | PDF |
|---|---|---|---|
| Manual (MAN) | 2 | 0 | 0 |
| Standar Operasional Prosedur (SOP) | 163 | 26 | 26 |
| Instruksi Kerja (INK) | 181 | 7 | 7 |
| Standar Parameter (STD) | 27 | 10 | 10 |
| Formulir (FRM) | 419 | 0 | 0 |
| **Total** | **792** | **43** | **43** |

| Nomor | Judul | Rev | Berlaku | Kelompok | Isi | PDF | Alamat |
|---|---|---|---|---|---|---|---|
| MIP/MAN/MRE/001 | Manual IMS | 02 | - | MRE | - | - | `#/dokumen/MIP-MAN-MRE-001` |
| MIP/MAN/MRE/002 | Manual SMKP | 02 | - | MRE | - | - | `#/dokumen/MIP-MAN-MRE-002` |
| MIP/SOP/CDV/001 | Pengembangan dan Pemberdayaan Masyarakat (PPM) | 02 | - | CDV | - | - | `#/dokumen/MIP-SOP-CDV-001` |
| MIP/SOP/CDV/002 | Community Relation | 01 | - | CDV | - | - | `#/dokumen/MIP-SOP-CDV-002` |
| MIP/SOP/CDV/003 | Government Relation | 01 | - | CDV | - | - | `#/dokumen/MIP-SOP-CDV-003` |
| MIP/SOP/CDV/004 | Land Compensation Blok C | 01 | - | CDV | - | - | `#/dokumen/MIP-SOP-CDV-004` |
| MIP/SOP/CDV/005 | Management Conflict | 01 | - | CDV | - | - | `#/dokumen/MIP-SOP-CDV-005` |
| MIP/SOP/CPP/001 | Crushing and Barging | 06 | - | CPP | - | - | `#/dokumen/MIP-SOP-CPP-001` |
| MIP/SOP/CPP/002 | Pengelolaan Hasil Peremukan Batubara | 02 | - | CPP | - | - | `#/dokumen/MIP-SOP-CPP-002` |
| MIP/SOP/CPP/003 | Maintenance Crusher & Barge Loading Plant | 00 | - | CPP | - | - | `#/dokumen/MIP-SOP-CPP-003` |
| MIP/SOP/DCO/001 | Pengendalian Dokumen | 06 | - | DCO | - | - | `#/dokumen/MIP-SOP-DCO-001` |
| MIP/SOP/ENG/001 | Pengoperasian Pesawat Drone Jenis Fixed Wings Model Wingtra V-Tol | 00 | 2022-12-06 | Pengukuran | ya | ya | `#/dokumen/MIP-SOP-ENG-001` |
| MIP/SOP/ENG/002 | Perencanaan Tambang Jangka Pendek | 02 | 2024-02-24 | Perencanaan | ya | ya | `#/dokumen/MIP-SOP-ENG-002` |
| MIP/SOP/ENG/003 | Pengukuran Jarak Angkut | 01 | 2024-03-27 | Pengukuran | ya | ya | `#/dokumen/MIP-SOP-ENG-003` |
| MIP/SOP/ENG/004 | Pengukuran Kemajuan Tambang dan Perhitungan Volume | 04 | 2024-03-27 | Pengukuran | ya | ya | `#/dokumen/MIP-SOP-ENG-004` |
| MIP/SOP/ENG/005 | Pengawasan Sekuen Penambangan | 01 | 2022-06-19 | Perencanaan | ya | ya | `#/dokumen/MIP-SOP-ENG-005` |
| MIP/SOP/ENG/006 | Perencanaan Reklamasi dan Biaya Reklamasi | 00 | 2023-08-28 | Reklamasi | ya | ya | `#/dokumen/MIP-SOP-ENG-006` |
| MIP/SOP/ENG/007 | Perencanaan Tambang Jangka Panjang | 00 | 2024-02-24 | Perencanaan | ya | ya | `#/dokumen/MIP-SOP-ENG-007` |
| MIP/SOP/ENG/008 | Optimisasi Penambangan | 00 | 2024-02-24 | Perencanaan | ya | ya | `#/dokumen/MIP-SOP-ENG-008` |
| MIP/SOP/ENG/009 | Perawatan Jalan Hauling | 00 | 2024-10-07 | Jalan dan Hauling | ya | ya | `#/dokumen/MIP-SOP-ENG-009` |
| MIP/SOP/ENG/010 | Pembuatan dan Perawatan Jalan Tambang | 00 | 2024-10-07 | Jalan dan Hauling | ya | ya | `#/dokumen/MIP-SOP-ENG-010` |
| MIP/SOP/ENG/011 | Pekerjaan Open Channel | 00 | 2025-01-11 | Penyaliran | ya | ya | `#/dokumen/MIP-SOP-ENG-011` |
| MIP/SOP/ENG/012 | Pembukaan Kembali Area Reklamasi | 00 | 2025-03-28 | Reklamasi | ya | ya | `#/dokumen/MIP-SOP-ENG-012` |
| MIP/SOP/ENG/013 | Sistem Penyaliran Tambang | 00 | 2025-06-20 | Penyaliran | ya | ya | `#/dokumen/MIP-SOP-ENG-013` |
| MIP/SOP/ENG/014 | Pengelolaan Lumpur Tambang | 00 | 2025-06-20 | Penyaliran | ya | ya | `#/dokumen/MIP-SOP-ENG-014` |
| MIP/SOP/ENG/015 | Pengukuran dan Perhitungan Volume Lumpur | 00 | 2025-06-27 | Pengukuran | ya | ya | `#/dokumen/MIP-SOP-ENG-015` |
| MIP/SOP/ENG/016 | Persimpangan Jalan Tambang | 00 | 2025-09-06 | Jalan dan Hauling | ya | ya | `#/dokumen/MIP-SOP-ENG-016` |
| MIP/SOP/ENG/017 | Perbaikan dan Perawatan Jalan Menggunakan Motor Grader | 00 | 2026-03-05 | Jalan dan Hauling | ya | ya | `#/dokumen/MIP-SOP-ENG-017` |
| MIP/SOP/ENG/018 | Pemetaan Menggunakan Teknologi UAV untuk Evaluasi Kegiatan Penambangan | 00 | 2026-05-17 | Pengukuran | ya | ya | `#/dokumen/MIP-SOP-ENG-018` |
| MIP/SOP/ENG/019 | Pembuatan Jalan Khusus Truck Batubara | 00 | 2026-06-30 | Jalan dan Hauling | ya | ya | `#/dokumen/MIP-SOP-ENG-019` |
| MIP/SOP/ENV/001 | Pembibitan | 02 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-001` |
| MIP/SOP/ENV/002 | Penanaman | 02 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-002` |
| MIP/SOP/ENV/003 | Konservasi Flora dan Fauna | 02 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-003` |
| MIP/SOP/ENV/004 | Pengelolaan Limbah B3 | 03 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-004` |
| MIP/SOP/ENV/005 | Pengendalian Erosi dan Sedimentasi | 02 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-005` |
| MIP/SOP/ENV/006 | Reklamasi | 04 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-006` |
| MIP/SOP/ENV/007 | Pengolahan Limbah B3 Dengan Menggunakan Incinerator | 03 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-007` |
| MIP/SOP/ENV/008 | Penanganan Kondisi Darurat Fasilitas Settling Pond dan Void | 02 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-008` |
| MIP/SOP/ENV/009 | Tanggap Darurat Penanganan Tumpahan Bahan Berbahaya dan Beracun (B3) dan Limbah B3 Cair | 04 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-009` |
| MIP/SOP/ENV/010 | Pengelolaan Pemantauan Lingkungan | 03 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-010` |
| MIP/SOP/ENV/011 | Inspeksi Lingkungan | 02 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-011` |
| MIP/SOP/ENV/012 | Pemantauan dan Pengelolaan Air Limbah Tambang, Oil Trap, dan Fuel Trap | 03 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-012` |
| MIP/SOP/ENV/013 | Pemantauan Kualitas Air Genangan, Air Baku, Air Bersih, dan Air Minum | 02 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-013` |
| MIP/SOP/ENV/014 | Pemantauan dan Pengelolaan Air Limbah Domestik | 03 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-014` |
| MIP/SOP/ENV/015 | Pemantauan Kualitas Air Sungai dan Biota Air | 02 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-015` |
| MIP/SOP/ENV/016 | Pemantauan Kualitas Udara dan Curah Hujan | 02 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-016` |
| MIP/SOP/ENV/017 | Perawatan dan Pemantauan Sarana Penunjang Lingkungan | 02 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-017` |
| MIP/SOP/ENV/018 | Pembuatan Petak Ukur Permanen (PUP) dan Evaluasi Keberhasilan Revegetasi | 02 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-018` |
| MIP/SOP/ENV/019 | Pengelolaan Pestisida Kimia dan Limbah Pestisida | 01 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-019` |
| MIP/SOP/ENV/020 | Pengolahan Limbah B3 dan Sampah Dari Penanganan Corona Virus Disease - 19 (Covid -19) | 01 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-020` |
| MIP/SOP/ENV/021 | Penanganan Kondisi Darurat Pencemaran Badan Air | 01 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-021` |
| MIP/SOP/ENV/022 | Pengelolaan Tanah Pucuk (Top Soil) | 01 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-022` |
| MIP/SOP/ENV/023 | Pengelolaan Settling Pond | 01 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-023` |
| MIP/SOP/ENV/024 | Kondisi Tidak Normal Alat SPARING | - | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-024` |
| MIP/SOP/ENV/025 | Pengurangan dan Pemanfaatan Sampah | 01 | - | ENV | - | - | `#/dokumen/MIP-SOP-ENV-025` |
| MIP/SOP/GAW/001 | Pembangunan Infrastruktur | 02 | - | GAW | - | - | `#/dokumen/MIP-SOP-GAW-001` |
| MIP/SOP/GAW/002 | General Maintenance | 03 | - | GAW | - | - | `#/dokumen/MIP-SOP-GAW-002` |
| MIP/SOP/GAW/003 | Stock Opname | 03 | - | GAW | - | - | `#/dokumen/MIP-SOP-GAW-003` |
| MIP/SOP/GAW/004 | Konstruksi & Infrastruktur | - | - | GAW | - | - | `#/dokumen/MIP-SOP-GAW-004` |
| MIP/SOP/GAW/005 | Pekerjaan Pemancangan | 01 | - | GAW | - | - | `#/dokumen/MIP-SOP-GAW-005` |
| MIP/SOP/GAW/006 | Peminjaman Material dari Warehouse | 01 | - | GAW | - | - | `#/dokumen/MIP-SOP-GAW-006` |
| MIP/SOP/GAW/007 | Return Barang/Material Sisa Project & Operasional Maintenance | 00 | - | GAW | - | - | `#/dokumen/MIP-SOP-GAW-007` |
| MIP/SOP/GAW/008 | Pengelolaan Catering & Kantin | 00 | - | GAW | - | - | `#/dokumen/MIP-SOP-GAW-008` |
| MIP/SOP/GAW/009 | Pengawasan Laundry | 00 | - | GAW | - | - | `#/dokumen/MIP-SOP-GAW-009` |
| MIP/SOP/GAW/010 | Pengawasan Housekeeping | 00 | - | GAW | - | - | `#/dokumen/MIP-SOP-GAW-010` |
| MIP/SOP/GAW/011 | (judul belum diisi) | - | - | GAW | - | - | `#/dokumen/MIP-SOP-GAW-011` |
| MIP/SOP/GEO/001 | MOVING UNIT JACRO BY PC200 LONG AREM DAN BULDOZER | 00 | - | GEO | - | - | `#/dokumen/MIP-SOP-GEO-001` |
| MIP/SOP/GEO/002 | Pengamatan Kestabilan Lereng | 01 | - | GEO | - | - | `#/dokumen/MIP-SOP-GEO-002` |
| MIP/SOP/GEO/003 | Core Sampling | 01 | - | GEO | - | - | `#/dokumen/MIP-SOP-GEO-003` |
| MIP/SOP/GEO/004 | Channel Sampling Pit | 01 | - | GEO | - | - | `#/dokumen/MIP-SOP-GEO-004` |
| MIP/SOP/GEO/005 | Pengelolaan Database Hasil Uji Laboratorium Kualitas Batubara | 01 | - | GEO | - | - | `#/dokumen/MIP-SOP-GEO-005` |
| MIP/SOP/GEO/006 | Eksplorasi Pengeboran | 01 | - | GEO | - | - | `#/dokumen/MIP-SOP-GEO-006` |
| MIP/SOP/GEO/007 | PENGEBORAN | 00 | - | GEO | - | - | `#/dokumen/MIP-SOP-GEO-007` |
| MIP/SOP/GEO/008 | GEOFISIKA LOGGING DAN PENANGANAN RADIASI | 00 | - | GEO | - | - | `#/dokumen/MIP-SOP-GEO-008` |
| MIP/SOP/HRD/001 | Penerimaan Karyawan | 01 | - | HRD | - | - | `#/dokumen/MIP-SOP-HRD-001` |
| MIP/SOP/HRD/002 | Pelatihan Karyawan | 01 | - | HRD | - | - | `#/dokumen/MIP-SOP-HRD-002` |
| MIP/SOP/HRD/003 | Penilaian Kinerja Karyawan | 01 | - | HRD | - | - | `#/dokumen/MIP-SOP-HRD-003` |
| MIP/SOP/HRD/004 | Promosi dan Mutasi Karyawan | 01 | - | HRD | - | - | `#/dokumen/MIP-SOP-HRD-004` |
| MIP/SOP/HRD/005 | Pemutusan Hubungan Kerja | - | - | HRD | - | - | `#/dokumen/MIP-SOP-HRD-005` |
| MIP/SOP/HRD/006 | General Affair Management | - | - | HRD | - | - | `#/dokumen/MIP-SOP-HRD-006` |
| MIP/SOP/ITE/001 | Change and Release | 04 | - | ITE | - | - | `#/dokumen/MIP-SOP-ITE-001` |
| MIP/SOP/ITE/002 | System Access Management | 03 | - | ITE | - | - | `#/dokumen/MIP-SOP-ITE-002` |
| MIP/SOP/ITE/003 | Service Delivery | 01 | - | ITE | - | - | `#/dokumen/MIP-SOP-ITE-003` |
| MIP/SOP/ITE/004 | Problem Resolution | 01 | - | ITE | - | - | `#/dokumen/MIP-SOP-ITE-004` |
| MIP/SOP/KLN/001 | Promosi Kesehatan | 02 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-001` |
| MIP/SOP/KLN/002 | Pengobatan | 02 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-002` |
| MIP/SOP/KLN/003 | Pelayanan Kesehatan | 02 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-003` |
| MIP/SOP/KLN/004 | Unit Gawat Darurat | 02 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-004` |
| MIP/SOP/KLN/005 | Pengelolahan Sanitasi dan Hygiene Lingkungan Kerja | 01 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-005` |
| MIP/SOP/KLN/006 | Penanganan TBC | 01 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-006` |
| MIP/SOP/KLN/007 | Parameter Pemeriksaan Kesehatan Kerja | 00 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-007` |
| MIP/SOP/KLN/008 | Pemeriksaan NAPZA | 01 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-008` |
| MIP/SOP/KLN/009 | Pengendalian Hepatitis B | 01 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-009` |
| MIP/SOP/KLN/010 | Pengendalian Vektor Penyakit | 00 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-010` |
| MIP/SOP/KLN/011 | Pemusnaha Obat ED | 00 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-011` |
| MIP/SOP/KLN/012 | Pelayanan Penyakit Akibat Kerja | 01 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-012` |
| MIP/SOP/KLN/013 | Pencegahan dan Pengendalian HIV-AIDS di Tempat Kerja | 01 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-013` |
| MIP/SOP/KLN/014 | Deteksi Dini dan Respon Antisipasi Corona Virus Disease Bagi Perlaku Perjalanan | 01 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-014` |
| MIP/SOP/KLN/015 | Penyimpanan Obat Narkotika dan Psikotropika | 00 | - | KLN | - | - | `#/dokumen/MIP-SOP-KLN-015` |
| MIP/SOP/MRE/001 | Risk Management | 04 | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-001` |
| MIP/SOP/MRE/002 | Komunikasi, Konsultasi dan Partisipasi | 01 | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-002` |
| MIP/SOP/MRE/003 | Objective Target Program | 01 | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-003` |
| MIP/SOP/MRE/004 | Identifikasi Perundangan dan Peraturan Lain | 01 | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-004` |
| MIP/SOP/MRE/005 | Manajemen Perubahan | 01 | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-005` |
| MIP/SOP/MRE/006 | Internal Audit | 01 | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-006` |
| MIP/SOP/MRE/007 | Tinjauan Manajemen | 02 | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-007` |
| MIP/SOP/MRE/008 | Penunjukkan, Pengesahan, dan Evaluasi Penanggung Jawab Operasional | 04 | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-008` |
| MIP/SOP/MRE/009 | Ketidaksesuaian dan Tindakan Perbaikan | 01 | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-009` |
| MIP/SOP/MRE/010 | Internal Audit SMKP | - | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-010` |
| MIP/SOP/MRE/011 | Pengelolaan Administrasi Keselamatan Pertambangan | 01 | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-011` |
| MIP/SOP/MRE/012 | Perancangan dan Rekayasa | - | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-012` |
| MIP/SOP/MRE/013 | Evaluasi dan Tindak Lanjut | - | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-013` |
| MIP/SOP/MRE/014 | Pengelolaan Perusahaan Jasa Pertambangan | - | - | MRE | - | - | `#/dokumen/MIP-SOP-MRE-014` |
| MIP/SOP/OHS/001 | Safety Induction | 06 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-001` |
| MIP/SOP/OHS/002 | Pengendalian Alat Pelindung Diri (APD) | 05 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-002` |
| MIP/SOP/OHS/003 | Ijin Kerja khusus | 03 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-003` |
| MIP/SOP/OHS/004 | Bekerja di Ketinggian | 04 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-004` |
| MIP/SOP/OHS/005 | Bekerja Dengan Panas | 04 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-005` |
| MIP/SOP/OHS/006 | Bekerja di Ruang Terbatas | 04 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-006` |
| MIP/SOP/OHS/007 | Penanganan Tabung Bertekanan | 04 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-007` |
| MIP/SOP/OHS/008 | Pemeriksaan dan Perawatan Harian (P2H) | 05 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-008` |
| MIP/SOP/OHS/009 | Lock Out Of Tag Out | 04 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-009` |
| MIP/SOP/OHS/010 | Inspeksi Terencana | 05 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-010` |
| MIP/SOP/OHS/011 | Rambu-Rambu Tambang | 04 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-011` |
| MIP/SOP/OHS/012 | Pengendalian SIMPER | 08 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-012` |
| MIP/SOP/OHS/013 | Komite Keselamatan Pertambangan (Safety Committee) | 04 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-013` |
| MIP/SOP/OHS/014 | Keselamatan Unit Operasi Tambang | 06 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-014` |
| MIP/SOP/OHS/015 | Uji Kelayakan-Commisioning | 10 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-015` |
| MIP/SOP/OHS/016 | Radio Komunikasi | 03 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-016` |
| MIP/SOP/OHS/017 | Kartu Identitas Pekerja Tambang | 04 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-017` |
| MIP/SOP/OHS/018 | Kompetisi dan Penghargaan K3 | 03 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-018` |
| MIP/SOP/OHS/019 | Pelaporan Bahaya | 04 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-019` |
| MIP/SOP/OHS/020 | Manajemen Kelelahan (Fatigue Management) | 03 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-020` |
| MIP/SOP/OHS/021 | Sistem Manajemen Keselamatan dan Kesehatan Kerja Kontraktor | 02 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-021` |
| MIP/SOP/OHS/022 | Design K3L dan Ergonomi | 01 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-022` |
| MIP/SOP/OHS/023 | Pelatihan K3 | 04 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-023` |
| MIP/SOP/OHS/024 | Pertolongan Pertama Pada Kecelakaan | 04 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-024` |
| MIP/SOP/OHS/025 | Keadaan Darurat | 06 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-025` |
| MIP/SOP/OHS/026 | Laporan dan Penyelidikan Kejadian Berbahaya/Kecelakaan | 05 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-026` |
| MIP/SOP/OHS/027 | Pemantauan dan Pengukuran K3 | 02 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-027` |
| MIP/SOP/OHS/028 | Pengukuran, Pemantauan dan Evaluasi Lingkungan Kerja | 05 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-028` |
| MIP/SOP/OHS/029 | Training Pengoperasian Unit Alat Berat | 03 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-029` |
| MIP/SOP/OHS/030 | Kerja di Area Terpencil (Remote Area) | 02 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-030` |
| MIP/SOP/OHS/031 | Konfirmasi Jadwal Pelatihan Alat-Alat Berat Bulanan | 02 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-031` |
| MIP/SOP/OHS/032 | Annual Training Master Plan | 02 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-032` |
| MIP/SOP/OHS/033 | Persiapan Pelaksanaan Pelatihan Alat-Alat Berat | 02 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-033` |
| MIP/SOP/OHS/034 | Pelaksanaan Pelatihan Alat-Alat Berat | 01 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-034` |
| MIP/SOP/OHS/035 | Evaluasi Pelatihan Alat-Alat Berat | 01 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-035` |
| MIP/SOP/OHS/036 | Fasilitas dan Perawatan Tangki Bahan Bakar Cair | 00 | - | OHS | - | - | `#/dokumen/MIP-SOP-OHS-036` |
| MIP/SOP/PRD/001 | Land Clearing | 03 | 2026-05-23 | Land Clearing dan Soil | ya | ya | `#/dokumen/MIP-SOP-PRD-001` |
| MIP/SOP/PRD/002 | Penggalian dan Pengangkutan Soil | 02 | 2026-05-14 | Land Clearing dan Soil | ya | ya | `#/dokumen/MIP-SOP-PRD-002` |
| MIP/SOP/PRD/003 | Penggalian, Pengangkutan dan Pembuangan Material Overburden | 04 | 2026-05-04 | Overburden dan Disposal | ya | ya | `#/dokumen/MIP-SOP-PRD-003` |
| MIP/SOP/PRD/004 | Coal Getting dan Hauling | 06 | 2026-05-29 | Batubara | ya | ya | `#/dokumen/MIP-SOP-PRD-004` |
| MIP/SOP/PRD/005 | Dewatering | 03 | 2026-05-04 | Dewatering dan Drainase | ya | ya | `#/dokumen/MIP-SOP-PRD-005` |
| MIP/SOP/PRD/006 | Penimbangan dan Input Data Truck Scale dengan Syscoal | 00 | 2025-09-22 | Batubara | ya | ya | `#/dokumen/MIP-SOP-PRD-006` |
| MIP/SOP/PRD/007 | Pembuatan dan Perawatan Jalan Tambang | - | - | Jalan dan Hauling | - | - | `#/dokumen/MIP-SOP-PRD-007` |
| MIP/SOP/PRD/008 | Drainase Tambang | 00 | 2023-06-20 | Dewatering dan Drainase | ya | ya | `#/dokumen/MIP-SOP-PRD-008` |
| MIP/SOP/QCO/001 | Blending Schedule | 02 | - | QCO | - | - | `#/dokumen/MIP-SOP-QCO-001` |
| MIP/SOP/QCO/002 | Barge Loading Controling | 01 | - | QCO | - | - | `#/dokumen/MIP-SOP-QCO-002` |
| MIP/SOP/QCO/003 | Shipment Controling | 02 | - | QCO | - | - | `#/dokumen/MIP-SOP-QCO-003` |
| MIP/SOP/QCO/004 | Pengukuran Temperatur Batubara Stockpile, ROM, dan Intermediate | 01 | - | QCO | - | - | `#/dokumen/MIP-SOP-QCO-004` |
| MIP/SOP/QCO/005 | Kualitas Coal Getting | 03 | - | QCO | - | - | `#/dokumen/MIP-SOP-QCO-005` |
| MIP/SOP/WSP/002 | Pengoperasian Washing Plant | 04 | - | WSP | - | - | `#/dokumen/MIP-SOP-WSP-002` |
| MIP/SOP/WSP/003 | Loading Batubara MI42 Washing Plant Menggunakan Excavator | 03 | - | WSP | - | - | `#/dokumen/MIP-SOP-WSP-003` |
| MIP/SOP/WSP/004 | Pengelolaan Material Hasil Sisa Pencucian | 05 | - | WSP | - | - | `#/dokumen/MIP-SOP-WSP-004` |
| MIP/INK/CPP/001 | Membunyikan Sirine | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-001` |
| MIP/INK/CPP/002 | Mengoperasikan Radial Loading Conveyor dan Swivel Chute | 01 | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-002` |
| MIP/INK/CPP/003 | Pengawas Barging | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-003` |
| MIP/INK/CPP/004 | Menggeser Tripper Car | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-004` |
| MIP/INK/CPP/005 | Pengisian Batubara ke Hopper | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-005` |
| MIP/INK/CPP/006 | Pengoperasian Unit Wheel Loader | 02 | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-006` |
| MIP/INK/CPP/007 | Penanganan Batubara Dengan Unit Excavator | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-007` |
| MIP/INK/CPP/008 | Penanganan Batubara Dengan Unit Bulldozer | 01 | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-008` |
| MIP/INK/CPP/009 | Manajemen ROM dan Product Stockpile | 02 | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-009` |
| MIP/INK/CPP/010 | Pemadaman Spontaneous Combustion Batubara | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-010` |
| MIP/INK/CPP/011 | Penyiraman Dengan Unit Water Tank | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-011` |
| MIP/INK/CPP/012 | Loading Batubara ke Unit Dump Truck Dengan Wheel Loader | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-012` |
| MIP/INK/CPP/013 | Maintenance Settling Pond Dengan Unit Excavator | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-013` |
| MIP/INK/CPP/014 | Bekerja di Dekat Conveyor Saat Running | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-014` |
| MIP/INK/CPP/015 | Sandar Tongkang di Jetty | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-015` |
| MIP/INK/CPP/016 | Cast Off Tongkang di Jetty | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-016` |
| MIP/INK/CPP/017 | Pembersihan di Area Crusher | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-017` |
| MIP/INK/CPP/018 | Bekerja di Dalam Tunnel | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-018` |
| MIP/INK/CPP/019 | Pembersihan di Bawah Hopper Barge Loading CPP2 | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-019` |
| MIP/INK/CPP/020 | Pengoperasian Unit Bis | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-020` |
| MIP/INK/CPP/021 | Pengoperasian Unit DT | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-021` |
| MIP/INK/CPP/022 | Pengoperasian Unit WT | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-022` |
| MIP/INK/CPP/023 | Menjalankan Emergency Stop | - | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-023` |
| MIP/INK/CPP/024 | Pengoperasian Mechanical Sampler | 00 | - | CPP | - | - | `#/dokumen/MIP-INK-CPP-024` |
| MIP/INK/ENG/001 | Instruksi Kerja Estimasi Cadangan Dengan Menggunakan MineScape Versi 2021 | 00 | 2024-03-20 | Perencanaan | - | - | `#/dokumen/MIP-INK-ENG-001` |
| MIP/INK/ENG/002 | Penggunaan Aplikasi Avenza Sebagai Metode Pengukuran Jarak Hauling | 00 | 2024-03-27 | Pengukuran | ya | ya | `#/dokumen/MIP-INK-ENG-002` |
| MIP/INK/ENG/003 | Penyambungan Pipa HDPE | 00 | 2024-11-26 | Penyaliran | ya | ya | `#/dokumen/MIP-INK-ENG-003` |
| MIP/INK/ENG/004 | Pemasangan Gorong-gorong | 00 | 2025-09-25 | Jalan dan Hauling | ya | ya | `#/dokumen/MIP-INK-ENG-004` |
| MIP/INK/ENG/008 | Pengukuran Kemajuan Tambang dan CPP | 02 | 2022-12-06 | Pengukuran | ya | ya | `#/dokumen/MIP-INK-ENG-008` |
| MIP/INK/ENG/009 | Pemetaan Kemajuan Tambang Dengan Teknologi Pesawat Drone | 00 | 2019-10-21 | Pengukuran | ya | ya | `#/dokumen/MIP-INK-ENG-009` |
| MIP/INK/ENG/010 | Monitoring dan Perawatan Patok Tapal Batas | 01 | 2022-12-06 | Pengukuran | ya | ya | `#/dokumen/MIP-INK-ENG-010` |
| MIP/INK/ENV/001 | Pengambilan Contoh Air Limbah Tambang | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-001` |
| MIP/INK/ENV/002 | Pemantauan Kualitas Air Limbah Tambang/Air Limbah Domestik, Oil Trap, dan Fuel Trap | 05 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-002` |
| MIP/INK/ENV/003 | Pengambilan Contoh Air Genangan, Air Baku, dan Air Bersih | 04 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-003` |
| MIP/INK/ENV/004 | Pengukuran Intensitas Kebisingan Udara Ambien | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-004` |
| MIP/INK/ENV/005 | Pengelolaan Air Limbah Tambang dan Air Limbah Domestik | 04 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-005` |
| MIP/INK/ENV/006 | Pengelolaan Oil Trap dan Fuel Trap | 05 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-006` |
| MIP/INK/ENV/007 | Pengelolaan Tempat Penyimpanan Sementara Limbah B3 dan Ruang Incinerator | 04 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-007` |
| MIP/INK/ENV/008 | Pengoperasian Incinerator | 02 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-008` |
| MIP/INK/ENV/009 | Pengukuran FE Dengan Alat Ukur HI 96721 | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-009` |
| MIP/INK/ENV/010 | Pengukuran MN Dengan Alat Ukur HI 96709 | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-010` |
| MIP/INK/ENV/011 | Penyimpanan Limbah Bahan Berbahaya dan Beracun (B3) | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-011` |
| MIP/INK/ENV/012 | Pemantauan Curah Hujan | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-012` |
| MIP/INK/ENV/013 | Pengambilan Contoh Air Limbah Domestik | 05 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-013` |
| MIP/INK/ENV/014 | Pengambilan Contoh Air Minum | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-014` |
| MIP/INK/ENV/015 | Pengambilan Sampel Air Sungai Dan Biota Air | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-015` |
| MIP/INK/ENV/016 | Pengelolaan Filter Bekas | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-016` |
| MIP/INK/ENV/017 | Stek Tanaman | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-017` |
| MIP/INK/ENV/018 | Kebun Pangkas | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-018` |
| MIP/INK/ENV/019 | Pembuatan Kompos Dalam Drum | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-019` |
| MIP/INK/ENV/020 | Pembuatan Media Tanam | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-020` |
| MIP/INK/ENV/021 | Pemindahan Benih Tanaman Kedalam Polybag | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-021` |
| MIP/INK/ENV/022 | Pemupukan Tanaman | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-022` |
| MIP/INK/ENV/023 | Pengendalian Hama Penyakit Tanaman | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-023` |
| MIP/INK/ENV/024 | Penggunaan Knapsack Sprayer | 02 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-024` |
| MIP/INK/ENV/025 | Penggunaan Mesin Potong Rumput | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-025` |
| MIP/INK/ENV/026 | Penyemaian Benih Tanaman | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-026` |
| MIP/INK/ENV/027 | Penyiangan Tanaman | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-027` |
| MIP/INK/ENV/028 | Penyiraman Tanaman | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-028` |
| MIP/INK/ENV/029 | Pembuatan Bedengan | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-029` |
| MIP/INK/ENV/030 | Pemangkasan Tanaman | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-030` |
| MIP/INK/ENV/031 | Penanaman Bibit Tanaman | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-031` |
| MIP/INK/ENV/032 | Penggunaan Mesin Pengebor Tanah | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-032` |
| MIP/INK/ENV/033 | Penggunaan Mesin Semprot Portable | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-033` |
| MIP/INK/ENV/034 | Pengukuran TSS, FE, MN dengan Alat Ukur DR900 dan DR1800 | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-034` |
| MIP/INK/ENV/035 | Perawatan Sensor pH, TSS, dan Debit Alat Sparing | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-035` |
| MIP/INK/ENV/036 | Bank Sampah | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-036` |
| MIP/INK/ENV/037 | Penyulingan Daun Kayu Putih | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-037` |
| MIP/INK/ENV/038 | Biodigester | 01 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-038` |
| MIP/INK/ENV/039 | Pengoperasian Alat Steril Peralatan Lab: Autoclave Elektrik GEA YX-18LDJ | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-039` |
| MIP/INK/ENV/040 | Penyimpanan Limbah B3 Medis | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-040` |
| MIP/INK/ENV/041 | Kegiatan Bongkar Muat Limbah B3 Di TPS LB3 | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-041` |
| MIP/INK/ENV/042 | Penyimpanan Bahan Berbahaya dan Beracun (B3) | 03 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-042` |
| MIP/INK/ENV/043 | Penggunaan Mesin Chopper Multifungsi | 02 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-043` |
| MIP/INK/ENV/044 | Penanganan Tumpahan Hidrokarbon di Perairan Menggunakan Oil Spill Dispersant (OSD) | 02 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-044` |
| MIP/INK/ENV/045 | Perhitungan Beban Emisi Gas Rumah Kaca (GRK) dan Konvensional | 02 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-045` |
| MIP/INK/ENV/046 | Penggunaan Mesin Pencacah Plastik | 00 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-046` |
| MIP/INK/ENV/047 | Pengelolaan Sampah Dengan Maggot | 00 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-047` |
| MIP/INK/ENV/048 | Penggunaan Alat Laboratorium | 00 | - | ENV | - | - | `#/dokumen/MIP-INK-ENV-048` |
| MIP/INK/GAW/001 | Penggunaan Mesin Fogging | 03 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-001` |
| MIP/INK/GAW/002 | Penggunaan Mesin Potong Rumput | 02 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-002` |
| MIP/INK/GAW/003 | Pengoperasian Generator Set | 02 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-003` |
| MIP/INK/GAW/004 | Pekerjaan Kayu | 02 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-004` |
| MIP/INK/GAW/005 | Pekerjaan Sipil Umum | 02 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-005` |
| MIP/INK/GAW/006 | Pengelolaan Water Treatment Process | 03 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-006` |
| MIP/INK/GAW/007 | Bongkar Barang Dari Speed Boat | 01 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-007` |
| MIP/INK/GAW/008 | Bongkar Barang Dari Kapal Motor | 03 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-008` |
| MIP/INK/GAW/009 | Penerimaan Barang | 03 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-009` |
| MIP/INK/GAW/010 | Pengeluaran Barang | 03 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-010` |
| MIP/INK/GAW/011 | Penyimpanan Dan Penyusunan Material di Gudang | 03 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-011` |
| MIP/INK/GAW/012 | Pengoperasian Unit Forklift | 02 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-012` |
| MIP/INK/GAW/013 | Pengoperasian Speedboat | 01 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-013` |
| MIP/INK/GAW/014 | Maintenance Speedboat | 00 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-014` |
| MIP/INK/GAW/015 | Create Purchase Requesition | 01 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-015` |
| MIP/INK/GAW/016 | Perbaikan Rail Radial Stacker CPP1 | 00 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-016` |
| MIP/INK/GAW/017 | Pengoperasian Excavator | 00 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-017` |
| MIP/INK/GAW/018 | Pengoperasian Dump Truck | 00 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-018` |
| MIP/INK/GAW/019 | Pengoperasian Water Truck | 00 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-019` |
| MIP/INK/GAW/020 | Pengoperasian Car Mix | 00 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-020` |
| MIP/INK/GAW/021 | Pengoperasian Mobile Crane | 00 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-021` |
| MIP/INK/GAW/022 | Perawatan & Perbaikan AC | 00 | - | GAW | - | - | `#/dokumen/MIP-INK-GAW-022` |
| MIP/INK/GEO/001 | Pembuatan Project Model Geologi Batubara | 01 | - | GEO | - | - | `#/dokumen/MIP-INK-GEO-001` |
| MIP/INK/GEO/002 | Pemeriksaan dan Pengecekan Sampel (conto) Batuan | 00 | - | GEO | - | - | `#/dokumen/MIP-INK-GEO-002` |
| MIP/INK/GEO/003 | Rekonsiliasi Litologi Batuan Dan Input Database | 00 | - | GEO | - | - | `#/dokumen/MIP-INK-GEO-003` |
| MIP/INK/GEO/004 | Rekonsiliasi Model Geologi Batubara Terhadap Aktual Penambangan | 00 | - | GEO | - | - | `#/dokumen/MIP-INK-GEO-004` |
| MIP/INK/GEO/005 | Pengujian Geser Langsung pada Tanah | 00 | - | GEO | - | - | `#/dokumen/MIP-INK-GEO-005` |
| MIP/INK/GEO/006 | Monitoring Area Pit dan Disposal | 00 | - | GEO | - | - | `#/dokumen/MIP-INK-GEO-006` |
| MIP/INK/GEO/007 | Monitoring Open Channel | 00 | - | GEO | - | - | `#/dokumen/MIP-INK-GEO-007` |
| MIP/INK/GEO/008 | Pemantauan Kestabilan Lereng Dengan Patok Monitoring | 00 | - | GEO | - | - | `#/dokumen/MIP-INK-GEO-008` |
| MIP/INK/GEO/009 | Penanganan Keretakan Disposal | 00 | - | GEO | - | - | `#/dokumen/MIP-INK-GEO-009` |
| MIP/INK/GEO/010 | KEGIATAN SURVEY TITIK PENGEBORAN EKSPLORASI | 00 | - | GEO | - | - | `#/dokumen/MIP-INK-GEO-010` |
| MIP/INK/GEO/011 | Kajian Kestabilan Lereng | 00 | - | GEO | - | - | `#/dokumen/MIP-INK-GEO-011` |
| MIP/INK/GEO/012 | Kajian Kestabilan Bundwall Air dan Lumpur | 00 | - | GEO | - | - | `#/dokumen/MIP-INK-GEO-012` |
| MIP/INK/HRD/001 | Pelaksanaan Cuti Rooster | - | - | HRD | - | - | `#/dokumen/MIP-INK-HRD-001` |
| MIP/INK/ITE/001 | SAP Database Restore | 00 | - | ITE | - | - | `#/dokumen/MIP-INK-ITE-001` |
| MIP/INK/KLN/001 | Penyuluhan Kesehatan | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-001` |
| MIP/INK/KLN/002 | Pemberian Obat Oral | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-002` |
| MIP/INK/KLN/003 | Injeksi Intravena | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-003` |
| MIP/INK/KLN/004 | Injeksi Intramuskular | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-004` |
| MIP/INK/KLN/005 | Injeksi Intracutan | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-005` |
| MIP/INK/KLN/006 | Nebulizer | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-006` |
| MIP/INK/KLN/007 | Medikasi Luka | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-007` |
| MIP/INK/KLN/008 | Pencatatan Rekam Medik | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-008` |
| MIP/INK/KLN/009 | Informed Consent | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-009` |
| MIP/INK/KLN/010 | Rawat Jalan | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-010` |
| MIP/INK/KLN/011 | Rawat Inap | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-011` |
| MIP/INK/KLN/012 | Asuhan Gizi Rawat Inap | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-012` |
| MIP/INK/KLN/013 | Rujukan | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-013` |
| MIP/INK/KLN/014 | Sterilisasi Alat | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-014` |
| MIP/INK/KLN/015 | Penerimaan Pasien Baru | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-015` |
| MIP/INK/KLN/016 | Observasi Pasien UGD | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-016` |
| MIP/INK/KLN/017 | Penyediaan Bahan, Alat, dan Obat-Obatan Kegawat Daruratan | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-017` |
| MIP/INK/KLN/018 | Pemasangan Infus | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-018` |
| MIP/INK/KLN/019 | Terapi Oksigen | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-019` |
| MIP/INK/KLN/020 | Kateter Urine | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-020` |
| MIP/INK/KLN/021 | Melakukan Hecting Luka | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-021` |
| MIP/INK/KLN/022 | Perawatan Luka Bakar | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-022` |
| MIP/INK/KLN/023 | Pembebatann dan Pembidaian | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-023` |
| MIP/INK/KLN/024 | Penggunaan Neck Collar | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-024` |
| MIP/INK/KLN/025 | Penangan Death On Arrival | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-025` |
| MIP/INK/KLN/026 | Cardiac Arrest | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-026` |
| MIP/INK/KLN/027 | Cedera Kepala | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-027` |
| MIP/INK/KLN/028 | Syok Anafilaksis | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-028` |
| MIP/INK/KLN/029 | Keracunan Makanan | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-029` |
| MIP/INK/KLN/030 | Penggunaan Brankar | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-030` |
| MIP/INK/KLN/031 | Pemakaian Ambulance | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-031` |
| MIP/INK/KLN/032 | Suctioning | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-032` |
| MIP/INK/KLN/033 | Pemeriksaan Elektrokardiografi | 02 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-033` |
| MIP/INK/KLN/034 | Penyimpanan Limbah B3 Medis | 01 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-034` |
| MIP/INK/KLN/035 | Pemeriksaan Urine Narkoba | 01 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-035` |
| MIP/INK/KLN/036 | Kejadian Luar Biasa Keracunan Pangan | 01 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-036` |
| MIP/INK/KLN/037 | Pemeriksaan Gula Darah, Asam Urat & Kolesterol | 01 | - | KLN | - | - | `#/dokumen/MIP-INK-KLN-037` |
| MIP/INK/OHS/001 | Bekerja di Ketinggian | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-001` |
| MIP/INK/OHS/002 | Bekerja Dengan Panas | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-002` |
| MIP/INK/OHS/003 | Bekerja di Ruang Terbatas | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-003` |
| MIP/INK/OHS/004 | Pemeriksaan APAR | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-004` |
| MIP/INK/OHS/005 | Pemasangan dan Pembersihan Rambu- Rambu | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-005` |
| MIP/INK/OHS/006 | Pembuatan Rambu | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-006` |
| MIP/INK/OHS/007 | Pengujian SIMPER Light Vehicle | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-007` |
| MIP/INK/OHS/008 | Penanganan Barang Manual | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-008` |
| MIP/INK/OHS/009 | Pengukuran Getaran | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-009` |
| MIP/INK/OHS/010 | Pengukuran Pencahayaan | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-010` |
| MIP/INK/OHS/011 | Pengukuran Iklim Kerja | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-011` |
| MIP/INK/OHS/012 | Pengisian APAR | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-012` |
| MIP/INK/OHS/013 | Penyemprotan Desinfektan | - | - | OHS | - | - | `#/dokumen/MIP-INK-OHS-013` |
| MIP/INK/PRD/001 | Pemeriksaan dan Pemeliharaan Harian Timbangan | 02 | 2026-03-09 | Batubara | ya | ya | `#/dokumen/MIP-INK-PRD-001` |
| MIP/INK/QCO/001 | Pit Sampling | 02 | - | QCO | - | - | `#/dokumen/MIP-INK-QCO-001` |
| MIP/INK/WSP/001 | Pengapuran di Washing Plant | - | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-001` |
| MIP/INK/WSP/002 | Pengoperasian Alat Preparasi Sample | - | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-002` |
| MIP/INK/WSP/003 | Pengoperasian Alat Calorimeter | - | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-003` |
| MIP/INK/WSP/004 | Pengoperasian Alat Thermogravimetric Analyzer (TGA) | - | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-004` |
| MIP/INK/WSP/005 | Pengoperasian Alat Total Sulfur Analyzer | - | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-005` |
| MIP/INK/WSP/006 | Pengambilan Sample Batubara di Washing Plant | - | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-006` |
| MIP/INK/WSP/007 | Pengoperasian Pompa Motor Listrik Suplai Air | - | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-007` |
| MIP/INK/WSP/008 | Loading Batubara MI42 Washing Plant Dengan Unit Loader ke Unit Dump Truck | 01 | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-008` |
| MIP/INK/WSP/009 | Management ROM MI34 dan Stockpile Washing Plant | 04 | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-009` |
| MIP/INK/WSP/010 | Loading Material Reject Washing Plant Dengan Unit Excavator ke Unit Dump Truck | - | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-010` |
| MIP/INK/WSP/011 | Loading Material Lumpur Tailing dan Lumpur Satling Pond Washing Plant Dengan Unit Excavator ke Unit Dump Truck | - | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-011` |
| MIP/INK/WSP/012 | Pengurasan Material Lumpur Tailing dan Lumpur Satling Pond Washing Plant Dengan Unit Excavator | - | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-012` |
| MIP/INK/WSP/013 | Trimming MI42 Dengan Unit Dozer | 01 | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-013` |
| MIP/INK/WSP/014 | Aktifitas Unit Wheel Loader di Area Hopper | 01 | - | WSP | - | - | `#/dokumen/MIP-INK-WSP-014` |
| MIP/STD/ENG/001 | Rencana Desain Tambang | 01 | 2026-06-25 | Perencanaan | ya | ya | `#/dokumen/MIP-STD-ENG-001` |
| MIP/STD/ENG/002 | Kriteria Kelengkapan Perencanaan dan Desain | 03 | 2026-06-25 | Perencanaan | ya | ya | `#/dokumen/MIP-STD-ENG-002` |
| MIP/STD/ENG/003 | Petunjuk Teknis Pelaksanaan Aspek Konservasi Batubara | 02 | 2025-12-03 | Perencanaan | ya | ya | `#/dokumen/MIP-STD-ENG-003` |
| MIP/STD/ENG/004 | Daftar Warna Pita Survey | 00 | 2023-10-01 | Pengukuran | ya | ya | `#/dokumen/MIP-STD-ENG-004` |
| MIP/STD/ENG/005 | Kriteria Pengajuan Perubahan Desain Tambang | 01 | 2026-06-25 | Perencanaan | ya | ya | `#/dokumen/MIP-STD-ENG-005` |
| MIP/STD/ENG/006 | Berita Acara Finalisasi Penambangan Batubara | 00 | 2024-07-19 | Perencanaan | ya | ya | `#/dokumen/MIP-STD-ENG-006` |
| MIP/STD/ENG/007 | Sump Operasional Bersama | 00 | 2025-11-08 | Penyaliran | ya | ya | `#/dokumen/MIP-STD-ENG-007` |
| MIP/STD/ENV/001 | Rencana Design Settling Pond | - | - | ENV | - | - | `#/dokumen/MIP-STD-ENV-001` |
| MIP/STD/ENV/002 | Pencegahan dan Pengendalian Pencemaran Udara Dari Sumber Tidak Bergerak | - | - | ENV | - | - | `#/dokumen/MIP-STD-ENV-002` |
| MIP/STD/ENV/003 | Rencana Design Tempat Penyimpanan Sementara (TPS) Limbah B3 | - | - | ENV | - | - | `#/dokumen/MIP-STD-ENV-003` |
| MIP/STD/ENV/004 | Rencana Desain Oil Trap dan Fuel Trap | - | - | ENV | - | - | `#/dokumen/MIP-STD-ENV-004` |
| MIP/STD/GEO/001 | Pemodelan Geologi | 01 | - | GEO | - | - | `#/dokumen/MIP-STD-GEO-001` |
| MIP/STD/GEO/002 | Geoteknik Desain Disposal | 01 | - | GEO | - | - | `#/dokumen/MIP-STD-GEO-002` |
| MIP/STD/GEO/003 | Standar Parameter Desain Pit | 01 | - | GEO | - | - | `#/dokumen/MIP-STD-GEO-003` |
| MIP/STD/GEO/004 | Standar Parameter Desain Tanggul Air dan Lumpur | 01 | - | GEO | - | - | `#/dokumen/MIP-STD-GEO-004` |
| MIP/STD/GEO/005 | Standar Parameter Pemantauan Pengukuran Deformasi Lereng | 01 | - | GEO | - | - | `#/dokumen/MIP-STD-GEO-005` |
| MIP/STD/GEO/006 | Pembuatan Peta Eksplorasi Batubara | 00 | - | GEO | - | - | `#/dokumen/MIP-STD-GEO-006` |
| MIP/STD/GEO/007 | Pengelolaan Batubara Kualitas Rendah | 00 | - | GEO | - | - | `#/dokumen/MIP-STD-GEO-007` |
| MIP/STD/KLN/001 | Pedoman Pelayanan Kesehatan Pemeriksaan Kesehatan Kerja | 02 | - | KLN | - | - | `#/dokumen/MIP-STD-KLN-001` |
| MIP/STD/OHS/001 | Panduan Pekerjaan Lifting dan Penggunaan Jack Stand | 01 | - | OHS | - | - | `#/dokumen/MIP-STD-OHS-001` |
| MIP/STD/OHS/002 | Standar Pewarnaan Pipa dan Demarkasi | 03 | - | OHS | - | - | `#/dokumen/MIP-STD-OHS-002` |
| MIP/STD/PRD/001 | Pembagian Unit Dump Truck Hauling Batubara | 00 | 2025-07-20 | Batubara | ya | ya | `#/dokumen/MIP-STD-PRD-001` |
| MIP/STD/PRD/002 | Dumping Material PAF dan NAF | 00 | 2022-06-18 | Overburden dan Disposal | ya | ya | `#/dokumen/MIP-STD-PRD-002` |
| MIP/STD/PRD/003 | Disposal Operasional Bersama | 00 | 2024-03-27 | Overburden dan Disposal | ya | ya | `#/dokumen/MIP-STD-PRD-003` |
| MIP/STD/QCO/001 | Standar Parameter Kualitas Coal | 01 | - | QCO | - | - | `#/dokumen/MIP-STD-QCO-001` |
| MIP/STD/QCO/002 | Kualitas Batubara | - | - | QCO | - | - | `#/dokumen/MIP-STD-QCO-002` |
| MIP/STD/QCO/003 | Manajemen Stockpile | - | - | QCO | - | - | `#/dokumen/MIP-STD-QCO-003` |
| MIP/FRM/CDV/001 | Tanda Terima Barang | - | - | CDV | - | - | `#/dokumen/MIP-FRM-CDV-001` |
| MIP/FRM/CDV/002 | Monev Program PPM | - | - | CDV | - | - | `#/dokumen/MIP-FRM-CDV-002` |
| MIP/FRM/CPP/001 | Laporan harian aktifitas barging | - | - | CPP | - | - | `#/dokumen/MIP-FRM-CPP-001` |
| MIP/FRM/CPP/002 | Laporan harian aktifitas crushing | - | - | CPP | - | - | `#/dokumen/MIP-FRM-CPP-002` |
| MIP/FRM/CPP/003 | Form Isian master jetty | - | - | CPP | - | - | `#/dokumen/MIP-FRM-CPP-003` |
| MIP/FRM/CPP/004 | Job Pending pengawas | - | - | CPP | - | - | `#/dokumen/MIP-FRM-CPP-004` |
| MIP/FRM/CPP/005 | Laporan Harian Aktifitas Crushing CPP2 | - | - | CPP | - | - | `#/dokumen/MIP-FRM-CPP-005` |
| MIP/FRM/CPP/006 | Monitoring ROM & STOCKPILE | - | - | CPP | - | - | `#/dokumen/MIP-FRM-CPP-006` |
| MIP/FRM/CPP/007 | Laporan Harian Aktifitas Barging CPP3 | - | - | CPP | - | - | `#/dokumen/MIP-FRM-CPP-007` |
| MIP/FRM/CPP/008 | Laporan Harian Aktifitas Crushing CPP3 | - | - | CPP | - | - | `#/dokumen/MIP-FRM-CPP-008` |
| MIP/FRM/CPP/009 | Pelaksanaan Perawatan Harian (P2H) Loader | - | - | CPP | - | - | `#/dokumen/MIP-FRM-CPP-009` |
| MIP/FRM/CPP/010 | Pelaksanaan Perawatan Harian (P2H) Bulldozer | - | - | CPP | - | - | `#/dokumen/MIP-FRM-CPP-010` |
| MIP/FRM/CPP/011 | Pelaksanaan Perawatan Harian (P2H) Excavator | - | - | CPP | - | - | `#/dokumen/MIP-FRM-CPP-011` |
| MIP/FRM/CPP/012 | Pelaksanaan Perawatan Harian (P2H) Dump Truck WT | - | - | CPP | - | - | `#/dokumen/MIP-FRM-CPP-012` |
| MIP/FRM/DCO/003 | Form Penyusunan & Perubahan Dokumen Tipe B | 00 | - | DCO | - | - | `#/dokumen/MIP-FRM-DCO-003` |
| MIP/FRM/DCO/004 | Form Penyusunan & Perubahan Dokumen Tipe A | 05 | - | DCO | - | - | `#/dokumen/MIP-FRM-DCO-004` |
| MIP/FRM/DCO/005 | Pemusnahan Dokumen dan Rekaman | 03 | - | DCO | - | - | `#/dokumen/MIP-FRM-DCO-005` |
| MIP/FRM/ENV/001 | Petak Ukur Permanen | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-001` |
| MIP/FRM/ENV/002 | Form Revegetasi | 01 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-002` |
| MIP/FRM/ENV/003 | Stok In- Stock out Benih Nursery | 01 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-003` |
| MIP/FRM/ENV/004 | Stok Pupuk dan Kompos | 01 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-004` |
| MIP/FRM/ENV/005 | Checklist Gudang Nursery | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-005` |
| MIP/FRM/ENV/006 | Kartu Stok Gudang | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-006` |
| MIP/FRM/ENV/007 | Annual Recapitulation Report | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-007` |
| MIP/FRM/ENV/008 | Form Penyimpanan LB3 di TPS Terpadu | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-008` |
| MIP/FRM/ENV/009 | Pengelolaan TPS LB3 dan Incinerator | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-009` |
| MIP/FRM/ENV/010 | Checklist Inspeksi TPS LB3 | 01 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-010` |
| MIP/FRM/ENV/011 | Pemantauan Oil Trap dan Fuel Trap | 01 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-011` |
| MIP/FRM/ENV/012 | Incinerator Form | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-012` |
| MIP/FRM/ENV/013 | Emergency Response Spill | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-013` |
| MIP/FRM/ENV/014 | Form Kartu Perawatan SP | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-014` |
| MIP/FRM/ENV/015 | Penilaian Laju Erosi | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-015` |
| MIP/FRM/ENV/016 | Inspeksi Lingkungan | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-016` |
| MIP/FRM/ENV/017 | Pemantauan Harian | 01 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-017` |
| MIP/FRM/ENV/018 | Pengukuran Kebisingan | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-018` |
| MIP/FRM/ENV/019 | P2H Mesin Potong Rumput | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-019` |
| MIP/FRM/ENV/020 | Pengukuran Harian Kualitas SP | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-020` |
| MIP/FRM/ENV/021 | Pemantauan Oil Fuel Trap | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-021` |
| MIP/FRM/ENV/022 | Checklist Pemeriksaan Oil Boom | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-022` |
| MIP/FRM/ENV/023 | Checklist Biodigester | 01 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-023` |
| MIP/FRM/ENV/024 | Form Penyimpanan B3 | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-024` |
| MIP/FRM/ENV/025A | Form Stock Tawas | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-025A` |
| MIP/FRM/ENV/025B | Form Stock PAC | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-025B` |
| MIP/FRM/ENV/025C | Form Stock Kapur | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-025C` |
| MIP/FRM/ENV/026A | JSO Pemantauan dan Pengelolaan Settling Pond dan Oil Trap/Fuel Trap | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-026A` |
| MIP/FRM/ENV/026B | JSO Pemantauan dan Pengukuran Kebisingan | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-026B` |
| MIP/FRM/ENV/026C | JSO Pengelolaan Limbah B3 | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-026C` |
| MIP/FRM/ENV/026D | JSO Pemantauan Curah Hujan | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-026D` |
| MIP/FRM/ENV/026E | JSO Pengoperasian Pesawat Angkat Angkut / Forklift | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-026E` |
| MIP/FRM/ENV/027A | Laporan Bank Sampah | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-027A` |
| MIP/FRM/ENV/027B | Laporan Keuangan Bank Sampah | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-027B` |
| MIP/FRM/ENV/028 | Form Pemakaian Forklift | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-028` |
| MIP/FRM/ENV/029A | JSO Penyetekan Tanaman | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-029A` |
| MIP/FRM/ENV/029B | JSO Pembuatan Media Tanam | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-029B` |
| MIP/FRM/ENV/029C | JSO Penyapihan Bibit | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-029C` |
| MIP/FRM/ENV/029D | JSO Penyemaian Benih | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-029D` |
| MIP/FRM/ENV/029E | JSO Penyiraman Bibit | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-029E` |
| MIP/FRM/ENV/029F | JSO Pemangkasan Bibit | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-029F` |
| MIP/FRM/ENV/029G | JSO Bank Sampah | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-029G` |
| MIP/FRM/ENV/029H | JSO Penyulingan Kayu Putih | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-029H` |
| MIP/FRM/ENV/029I | JSO Biodegester | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-029I` |
| MIP/FRM/ENV/029J | JSO Penggunaan Mesin Chopper | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-029J` |
| MIP/FRM/ENV/030 | P2H Mesin Copper Multifungsi | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-030` |
| MIP/FRM/ENV/031A | JSO Pemupukan Tanaman | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-031A` |
| MIP/FRM/ENV/031B | JSO Pengendalian Hama Penyakit Tanaman | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-031B` |
| MIP/FRM/ENV/031C | JSO Penggunaan Knapsack Sprayer | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-031C` |
| MIP/FRM/ENV/031D | JSO Penggunaan Mesin Rumput | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-031D` |
| MIP/FRM/ENV/031E | JSO Penyiangan Tanaman | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-031E` |
| MIP/FRM/ENV/031F | JSO Penanaman Bibit | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-031F` |
| MIP/FRM/ENV/031G | JSO Penggunaan Mesin Bor | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-031G` |
| MIP/FRM/ENV/031H | JSO Penggunaan Mesin Semprot Portable | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-031H` |
| MIP/FRM/ENV/032 | Form Pengukuran Debit Sungai | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-032` |
| MIP/FRM/ENV/033 | Rekapitulasi Time Sheet Alat Berat Section Enviro | 00 | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-033` |
| MIP/FRM/ENV/034 | Form Berita Acara Pengeluaran Limbah B3 Form Logbook Pemanfaatan Sampah | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-034` |
| MIP/FRM/ENV/035 | (judul belum diisi) | - | - | ENV | - | - | `#/dokumen/MIP-FRM-ENV-035` |
| MIP/FRM/GAW/001 | Checklist Aset Mess | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-001` |
| MIP/FRM/GAW/002 | Monitoring WTP | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-002` |
| MIP/FRM/GAW/003 | Monitoring Mesin RO | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-003` |
| MIP/FRM/GAW/004 | Manifest Speedboat | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-004` |
| MIP/FRM/GAW/005 | Material Requesition (MR) | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-005` |
| MIP/FRM/GAW/006 | Tanda Terima Barang | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-006` |
| MIP/FRM/GAW/007 | Kartu Stok | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-007` |
| MIP/FRM/GAW/008 | Daftar Periksa Penerimaan Barang | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-008` |
| MIP/FRM/GAW/009 | P2H Pompa Air | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-009` |
| MIP/FRM/GAW/010 | P2H Genset | 01 | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-010` |
| MIP/FRM/GAW/011 | P2H RO | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-011` |
| MIP/FRM/GAW/012 | P2H WTP | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-012` |
| MIP/FRM/GAW/013 | P2H Speedboat | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-013` |
| MIP/FRM/GAW/014 | Pemeriksaan Chain/Lever Block | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-014` |
| MIP/FRM/GAW/015 | Pengecekan Jembatan Timbang | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-015` |
| MIP/FRM/GAW/016 | Checklist Kebersihan Toilet | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-016` |
| MIP/FRM/GAW/017 | Laporan Pekerjaan Harian AC | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-017` |
| MIP/FRM/GAW/018 | Laporan Pekerjaan Harian Carpenter | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-018` |
| MIP/FRM/GAW/019 | Laporan Pekerjaan Harian Clean Up | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-019` |
| MIP/FRM/GAW/020 | Laporan Pekerjaan Harian Elektrik | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-020` |
| MIP/FRM/GAW/021 | Laporan Pekerjaan Harian Mekanik dan Welder | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-021` |
| MIP/FRM/GAW/022 | Form Monitoring Penyalur Petir | 01 | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-022` |
| MIP/FRM/GAW/023 | Laporan Pekerjaan Harian Motoris | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-023` |
| MIP/FRM/GAW/024 | Laporan Perawatan Sarana dan Prasarana | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-024` |
| MIP/FRM/GAW/025 | Work Order | 01 | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-025` |
| MIP/FRM/GAW/026 | Peminjaman Alat Kerja | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-026` |
| MIP/FRM/GAW/027 | Voucher Permintaan Pengisian BBM | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-027` |
| MIP/FRM/GAW/028 | Form Maintenance Order | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-028` |
| MIP/FRM/GAW/029 | Form Reservation | 01 | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-029` |
| MIP/FRM/GAW/030 | Form Return Material | 01 | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-030` |
| MIP/FRM/GAW/031 | Good Issue Slip(cid:9) | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-031` |
| MIP/FRM/GAW/032 | P2H Lifting Equipment | 00 | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-032` |
| MIP/FRM/GAW/033 | Form Checklist Peralatan Kerja Pengelasan dan Fabrikasi | - | - | GAW | - | - | `#/dokumen/MIP-FRM-GAW-033` |
| MIP/FRM/GEO/001 | Laporan Harian Observasi Geotek Area Pit dan Disposal | - | - | GEO | - | - | `#/dokumen/MIP-FRM-GEO-001` |
| MIP/FRM/GEO/002 | (judul belum diisi) | - | - | GEO | - | - | `#/dokumen/MIP-FRM-GEO-002` |
| MIP/FRM/GEO/003 | Pengujian Geser Langsung pada Tanah | - | - | GEO | - | - | `#/dokumen/MIP-FRM-GEO-003` |
| MIP/FRM/GEO/004 | (judul belum diisi) | - | - | GEO | - | - | `#/dokumen/MIP-FRM-GEO-004` |
| MIP/FRM/GEO/005 | Sample Submission Channel Sampling PIT | - | - | GEO | - | - | `#/dokumen/MIP-FRM-GEO-005` |
| MIP/FRM/GEO/006 | Sample Submission Bor Sample | - | - | GEO | - | - | `#/dokumen/MIP-FRM-GEO-006` |
| MIP/FRM/GEO/007 | Geological Observation Form | - | - | GEO | - | - | `#/dokumen/MIP-FRM-GEO-007` |
| MIP/FRM/GEO/008 | Unreconciled Daily Drilling Data | - | - | GEO | - | - | `#/dokumen/MIP-FRM-GEO-008` |
| MIP/FRM/HRD/001 | Permohonan Karyawan Baru | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-001` |
| MIP/FRM/HRD/002 | Form Interview | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-002` |
| MIP/FRM/HRD/003 | Data Pribadi Pelamar | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-003` |
| MIP/FRM/HRD/004 | Permintaan Pelatihan | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-004` |
| MIP/FRM/HRD/005 | Evaluasi Pelatihan | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-005` |
| MIP/FRM/HRD/006 | Daftar Riwayat Pelatihan | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-006` |
| MIP/FRM/HRD/007 | Penilaian Kinerja | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-007` |
| MIP/FRM/HRD/008 | Promosi Mutasi | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-008` |
| MIP/FRM/HRD/009 | Exit Interview | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-009` |
| MIP/FRM/HRD/010 | Permintaan Tiket | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-010` |
| MIP/FRM/HRD/011 | Surat Tugas | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-011` |
| MIP/FRM/HRD/012 | Form Cuti | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-012` |
| MIP/FRM/HRD/013 | PKWT I | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-013` |
| MIP/FRM/HRD/014 | PKWT II | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-014` |
| MIP/FRM/HRD/015 | Perencanaan Kebutuhan Karyawan | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-015` |
| MIP/FRM/HRD/016 | Form Analisa Kebutuhan Training | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-016` |
| MIP/FRM/HRD/017 | Form Konseling | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-017` |
| MIP/FRM/HRD/018 | Exit Clearance | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-018` |
| MIP/FRM/HRD/019 | Form Permintaan Layanan | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-019` |
| MIP/FRM/HRD/020 | Laporan Pelatihan | - | - | HRD | - | - | `#/dokumen/MIP-FRM-HRD-020` |
| MIP/FRM/ITE/001 | Change Request | 01 | - | ITE | - | - | `#/dokumen/MIP-FRM-ITE-001` |
| MIP/FRM/ITE/002 | Authorization Request | 00 | - | ITE | - | - | `#/dokumen/MIP-FRM-ITE-002` |
| MIP/FRM/ITE/003 | Service Request | 00 | - | ITE | - | - | `#/dokumen/MIP-FRM-ITE-003` |
| MIP/FRM/ITE/004 | Serah Terima Perangkat & Peralatan IT | 00 | - | ITE | - | - | `#/dokumen/MIP-FRM-ITE-004` |
| MIP/FRM/ITE/005 | Inspeksi dan Pemeriksaan Perangkat | 00 | - | ITE | - | - | `#/dokumen/MIP-FRM-ITE-005` |
| MIP/FRM/ITE/006 | System and Application Correction Form | 02 | - | ITE | - | - | `#/dokumen/MIP-FRM-ITE-006` |
| MIP/FRM/KLN/001 | Penyuluhan | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-001` |
| MIP/FRM/KLN/002 | Rekam Medis Pasien | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-002` |
| MIP/FRM/KLN/003 | Informed Consent | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-003` |
| MIP/FRM/KLN/004 | Pengadaan Obat dan Alat Kesehatan | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-004` |
| MIP/FRM/KLN/005 | Penerimaan Obat dan Alat kesehatan | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-005` |
| MIP/FRM/KLN/006 | Penyimpanan Obat | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-006` |
| MIP/FRM/KLN/007 | Pemusnahan dan Penarikan Obat | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-007` |
| MIP/FRM/KLN/008 | Lembar Resep Obat | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-008` |
| MIP/FRM/KLN/009 | Kecelakaan Kerja | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-009` |
| MIP/FRM/KLN/010 | Asuhan Gizi | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-010` |
| MIP/FRM/KLN/011 | Lembar Rawat Inap Instruksi Dokter | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-011` |
| MIP/FRM/KLN/012 | Lembar Rawat Inap Intervensi Keperawatan | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-012` |
| MIP/FRM/KLN/013 | Surat Rujukan | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-013` |
| MIP/FRM/KLN/014 | Surat Keterangan Berobat | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-014` |
| MIP/FRM/KLN/015 | Surat Ijin Berobat | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-015` |
| MIP/FRM/KLN/016 | Surat Keterangan Kematian | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-016` |
| MIP/FRM/KLN/017 | Surat Ijin Istirahat | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-017` |
| MIP/FRM/KLN/018 | Surat Keterangan Sehat | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-018` |
| MIP/FRM/KLN/019 | Surat Pemeriksaan Narkoba | 02 | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-019` |
| MIP/FRM/KLN/020 | Inspeksi Kantin | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-020` |
| MIP/FRM/KLN/021 | Penyimpanan Sampel Makanan | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-021` |
| MIP/FRM/KLN/022 | Pelaksanaan Vaksinasi | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-022` |
| MIP/FRM/KLN/023 | Inventaris Alat Kesehatan dan Obat-obatan | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-023` |
| MIP/FRM/KLN/024 | Surat Keterangan Pemeriksaan Kesehatan | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-024` |
| MIP/FRM/KLN/025 | Pengesahan Hasil Pemerikasaan Kesehatan Karyawan Baru | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-025` |
| MIP/FRM/KLN/026 | Surat Konsultasi Hasil Pemeriksaan Kesehatan Awal | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-026` |
| MIP/FRM/KLN/027 | Surat Pesanan Obat Mengandung Prekursor Farmasi | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-027` |
| MIP/FRM/KLN/028 | Surat Pesanan Obat-Obat Tertentu | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-028` |
| MIP/FRM/KLN/029 | Surat Pesanan Obat | - | - | KLN | - | - | `#/dokumen/MIP-FRM-KLN-029` |
| MIP/FRM/MRE/001 | Risk Assessment | 01 | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-001` |
| MIP/FRM/MRE/002 | Daftar Hadir Safety Talk | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-002` |
| MIP/FRM/MRE/003 | Daftar Hadir P5M | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-003` |
| MIP/FRM/MRE/004 | Konsultasi Pribadi | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-004` |
| MIP/FRM/MRE/005 | Konseling | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-005` |
| MIP/FRM/MRE/006 | Activity Plan | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-006` |
| MIP/FRM/MRE/007 | Identifikasi Peraturan Perundangan dan Persyaratan lainnya | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-007` |
| MIP/FRM/MRE/008 | Permintaan Perubahan | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-008` |
| MIP/FRM/MRE/009 | Jadwal Internal Audit | 02 | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-009` |
| MIP/FRM/MRE/010 | Non Conformity Report | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-010` |
| MIP/FRM/MRE/011 | Daftar Isian | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-011` |
| MIP/FRM/MRE/012 | Rekapitulasi Temuan Audit | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-012` |
| MIP/FRM/MRE/013 | Problem Identification & Corrective Action (PICA) | 02 | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-013` |
| MIP/FRM/MRE/014 | Daftar Hadir Pertemuan | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-014` |
| MIP/FRM/MRE/015 | Notulen Meeting | 01 | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-015` |
| MIP/FRM/MRE/016 | Quality Plan | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-016` |
| MIP/FRM/MRE/017 | (judul belum diisi) | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-017` |
| MIP/FRM/MRE/018 | Rapid Memo | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-018` |
| MIP/FRM/MRE/019 | Matriks Komunikasi | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-019` |
| MIP/FRM/MRE/020 | Evaluasi PJO | 03 | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-020` |
| MIP/FRM/MRE/021 | Health Risk Assessment (HRA) | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-021` |
| MIP/FRM/MRE/022 | Job Safety Analysis | 01 | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-022` |
| MIP/FRM/MRE/023 | Review Dokumen | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-023` |
| MIP/FRM/MRE/024 | Formulir Kesesuaian | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-024` |
| MIP/FRM/MRE/025 | Formulir Ketidaksesuaian dan Tindak Lanjut | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-025` |
| MIP/FRM/MRE/026 | Formulir Penilaian SMKP Minerba | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-026` |
| MIP/FRM/MRE/027 | Formulir Rekapitulasi Ketidaksesuaian | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-027` |
| MIP/FRM/MRE/028 | Formulir Rekomendasi dan OFI | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-028` |
| MIP/FRM/MRE/029 | Formulir Rencana Audit | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-029` |
| MIP/FRM/MRE/030 | Formulir Rencana Tindak Lanjut Audit | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-030` |
| MIP/FRM/MRE/031 | Pernyataan Komitmen Calon PJO | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-031` |
| MIP/FRM/MRE/032 | Form Timesheet Alat Berat | - | - | MRE | - | - | `#/dokumen/MIP-FRM-MRE-032` |
| MIP/FRM/OHS/001 | Surat Pengantar Induksi K3L | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-001` |
| MIP/FRM/OHS/002 | General Induction K3 | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-002` |
| MIP/FRM/OHS/003 | Mine Traffic Induction | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-003` |
| MIP/FRM/OHS/004 | Pengajuan APD | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-004` |
| MIP/FRM/OHS/005 | Berita acara kerusakan/kehilangan APD | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-005` |
| MIP/FRM/OHS/006 | Masa Pembagian APD | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-006` |
| MIP/FRM/OHS/007 | Permintaan barang | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-007` |
| MIP/FRM/OHS/008 | Ijin Kerja (PTW) | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-008` |
| MIP/FRM/OHS/009 | Ijin Pekerjaan Penggalian | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-009` |
| MIP/FRM/OHS/010 | Ijin Bekerja di Ketinggian | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-010` |
| MIP/FRM/OHS/011 | Ijin Bekerja dengan Panas | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-011` |
| MIP/FRM/OHS/012 | Ijin Bekerja di Ruang Terbatas | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-012` |
| MIP/FRM/OHS/013 | Checklist Tabung Bertekanan | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-013` |
| MIP/FRM/OHS/014 | P2H LV | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-014` |
| MIP/FRM/OHS/015 | P2H Small Dump Truck | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-015` |
| MIP/FRM/OHS/016 | P2H Articulated Dump Truck | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-016` |
| MIP/FRM/OHS/017 | P2H Rigid Dump Truck | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-017` |
| MIP/FRM/OHS/018 | P2H Fuel Truck | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-018` |
| MIP/FRM/OHS/019 | P2H Water Truck | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-019` |
| MIP/FRM/OHS/020 | P2H Crane | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-020` |
| MIP/FRM/OHS/021 | P2H Crane Truck | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-021` |
| MIP/FRM/OHS/022 | P2H Petty Bone | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-022` |
| MIP/FRM/OHS/023 | P2H Forklift | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-023` |
| MIP/FRM/OHS/024 | P2H Lowboy | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-024` |
| MIP/FRM/OHS/025 | P2H Bulldozer | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-025` |
| MIP/FRM/OHS/026 | P2H Motor Grader | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-026` |
| MIP/FRM/OHS/027 | P2H Wheel Loader | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-027` |
| MIP/FRM/OHS/028 | P2H Excavator | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-028` |
| MIP/FRM/OHS/029 | P2H Compactor | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-029` |
| MIP/FRM/OHS/030 | P2H CL Ambulance | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-030` |
| MIP/FRM/OHS/031 | P2H Genset | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-031` |
| MIP/FRM/OHS/032 | Form Do Not Operate Danger Tag | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-032` |
| MIP/FRM/OHS/033 | Form Out of Service Caution Tag | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-033` |
| MIP/FRM/OHS/034 | Inspeksi Tambang | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-034` |
| MIP/FRM/OHS/035 | Inspeksi CPP | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-035` |
| MIP/FRM/OHS/036 | Inspeksi Workshop | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-036` |
| MIP/FRM/OHS/037 | Inspeksi Jalan Hauling | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-037` |
| MIP/FRM/OHS/038 | Inspeksi Kantin | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-038` |
| MIP/FRM/OHS/039 | Inspeksi Office | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-039` |
| MIP/FRM/OHS/040 | Inspeksi Warehouse | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-040` |
| MIP/FRM/OHS/041 | Inspeksi Mess | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-041` |
| MIP/FRM/OHS/042 | Inspeksi Laboratorium | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-042` |
| MIP/FRM/OHS/043 | Inspeksi APAR | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-043` |
| MIP/FRM/OHS/044 | Summary Report Inspection | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-044` |
| MIP/FRM/OHS/045 | Permohonan SIMPER | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-045` |
| MIP/FRM/OHS/046 | Tes Praktek Kendaraan Ringan (LV) | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-046` |
| MIP/FRM/OHS/047 | Commissioning LV, LT, Crane Truck | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-047` |
| MIP/FRM/OHS/048 | Commissioning Heavy Equipment | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-048` |
| MIP/FRM/OHS/049 | Commissioning Forklift | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-049` |
| MIP/FRM/OHS/050 | Commissioning Bangunan, workshop, office | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-050` |
| MIP/FRM/OHS/051 | Commissioning Genset dan Welding Machine | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-051` |
| MIP/FRM/OHS/052 | Commissioning Speedboat | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-052` |
| MIP/FRM/OHS/053 | Commissioning Dermaga | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-053` |
| MIP/FRM/OHS/054 | Commissioning Lighting tower dan mega tower | 03 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-054` |
| MIP/FRM/OHS/055 | Commissioning tangki BBC | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-055` |
| MIP/FRM/OHS/056 | Commissioning Ponton pompa | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-056` |
| MIP/FRM/OHS/057 | Commissioning Air Compressor | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-057` |
| MIP/FRM/OHS/058 | Commissioning Mesin Bor | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-058` |
| MIP/FRM/OHS/059 | Permohonan KIPT | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-059` |
| MIP/FRM/OHS/060 | Berita Acara Kehilangan/Kerusakan | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-060` |
| MIP/FRM/OHS/061 | Tanda bukti serah terima mine permit karyawan baru | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-061` |
| MIP/FRM/OHS/062 | Nominasi penghargaan K3 | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-062` |
| MIP/FRM/OHS/063 | Kartu Bahaya | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-063` |
| MIP/FRM/OHS/064 | Fit to work Checklist | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-064` |
| MIP/FRM/OHS/065 | Kriteria Tender | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-065` |
| MIP/FRM/OHS/066 | Form Pre Job Activity | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-066` |
| MIP/FRM/OHS/067 | Daftar Periksa Pra-Kerja K3 Kontraktor | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-067` |
| MIP/FRM/OHS/068A | Formulir Kriteria Evaluasi Perusahaan Jasa | 03 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-068A` |
| MIP/FRM/OHS/068B | Evaluasi Akhir K3 Kontraktor | 03 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-068B` |
| MIP/FRM/OHS/069 | QHSE Qualification | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-069` |
| MIP/FRM/OHS/070 | Registrasi Peserta Pelatihan | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-070` |
| MIP/FRM/OHS/071 | Absen Peserta Pelatihan | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-071` |
| MIP/FRM/OHS/072 | Evaluasi Kegiatan | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-072` |
| MIP/FRM/OHS/073 | Pertolongan Pertama Pada Kecelakaan | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-073` |
| MIP/FRM/OHS/074 | Preliminary Incident (Laporan Awal Kecelakaan) | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-074` |
| MIP/FRM/OHS/075 | Injury Incident Report (Kejadian/Kecelakaan berakibat cidera) | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-075` |
| MIP/FRM/OHS/076 | Incindet/Accident Investigation Report (Laporan Investigasi) | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-076` |
| MIP/FRM/OHS/077 | Final Incident/Accident Report (Laporan Akhir Kejadian/Kec) | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-077` |
| MIP/FRM/OHS/078 | Data Kecelakaan Bulanan | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-078` |
| MIP/FRM/OHS/079 | Lembar Monitoring Performance K3L | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-079` |
| MIP/FRM/OHS/080 | Tabel Analisa Data Kesehatan Kerja | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-080` |
| MIP/FRM/OHS/081 | Data Pasien Rawat Inap | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-081` |
| MIP/FRM/OHS/082 | Audit Rambu | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-082` |
| MIP/FRM/OHS/083 | Speed Check | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-083` |
| MIP/FRM/OHS/084 | Inspeksi Peralatan tangan portable (listrik) | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-084` |
| MIP/FRM/OHS/085 | Inspeksi Full Body Harness | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-085` |
| MIP/FRM/OHS/086 | Monitoring Inspeksi Sidak & Kelengkapan Unit | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-086` |
| MIP/FRM/OHS/087 | Audit Kepatuhan Alat Radio Komunikasi | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-087` |
| MIP/FRM/OHS/088 | Pengukuran Kebisingan | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-088` |
| MIP/FRM/OHS/089 | Pengukuran Intensitas Penerangan Umum | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-089` |
| MIP/FRM/OHS/090 | Denah Pengukuran Intensitas Penerangan Umum | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-090` |
| MIP/FRM/OHS/091 | Denah Pengukuran Intensitas Penerangan Setempat | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-091` |
| MIP/FRM/OHS/092 | Hasil Pengukuran parameter ISBB | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-092` |
| MIP/FRM/OHS/093 | JSO Penggunaan APD | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-093` |
| MIP/FRM/OHS/094 | JSO Pengoperasian Medium Truck | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-094` |
| MIP/FRM/OHS/095 | JSO Pengisian Bahan Bakar | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-095` |
| MIP/FRM/OHS/096 | JSO Pengecatan | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-096` |
| MIP/FRM/OHS/097 | JSO Dumping Batubara di ROM | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-097` |
| MIP/FRM/OHS/098 | JSO Front Loading | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-098` |
| MIP/FRM/OHS/099 | JSO Pemeriksaan Kotak Panel Listrik | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-099` |
| MIP/FRM/OHS/100 | JSO Pengoperasian Crane Truck dan Skylift | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-100` |
| MIP/FRM/OHS/101 | JSO DT Hauling Batubara | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-101` |
| MIP/FRM/OHS/102 | JSO Lereng Tambang Material Lunak | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-102` |
| MIP/FRM/OHS/103 | JSO Kontrol Kualitas Batubara | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-103` |
| MIP/FRM/OHS/104 | Lifting Plan Pengangkatan Kategori A | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-104` |
| MIP/FRM/OHS/105 | Lifting Plan Pengangkatan Kategori B | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-105` |
| MIP/FRM/OHS/106 | Form P2H Damkar | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-106` |
| MIP/FRM/OHS/107 | Form 5R | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-107` |
| MIP/FRM/OHS/108 | Formulir Dokumen Pra-Commissioning | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-108` |
| MIP/FRM/OHS/109 | Formulir Inspeksi Tangki BBC | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-109` |
| MIP/FRM/OHS/110 | Form P2H unit Komproses SCBA | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-110` |
| MIP/FRM/OHS/111 | Form P2H unit Mesin Perahu 15 PK | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-111` |
| MIP/FRM/OHS/112 | Form Commisioning Bulldozer | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-112` |
| MIP/FRM/OHS/113 | Form Commisioning Excavator | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-113` |
| MIP/FRM/OHS/114 | Form Commisioning OHT HD | 03 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-114` |
| MIP/FRM/OHS/115 | Form Commisioning Wheel Loader | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-115` |
| MIP/FRM/OHS/116 | Form Commisioning Motor Grader | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-116` |
| MIP/FRM/OHS/117 | Form Tes Praktek Operator Buldozer | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-117` |
| MIP/FRM/OHS/118 | Form Tes Praktek Operator Dump Truck | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-118` |
| MIP/FRM/OHS/119 | Form Tes Praktek Operator Manhaul | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-119` |
| MIP/FRM/OHS/120 | Form Tes Praktek Operator Wheel Loader | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-120` |
| MIP/FRM/OHS/121 | Form Pembagian Job Desk P5M | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-121` |
| MIP/FRM/OHS/122 | Form Test Praktek Excavator | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-122` |
| MIP/FRM/OHS/123 | Form Commissioning Crusher CPP 1 | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-123` |
| MIP/FRM/OHS/124 | Form Commissioning Crusher CPP 2 | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-124` |
| MIP/FRM/OHS/125 | Form Commissioning Crusher washing plan | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-125` |
| MIP/FRM/OHS/126 | Form JSO Pengoperasian Loader | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-126` |
| MIP/FRM/OHS/127 | Form JSO Pengoperasian Excavator | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-127` |
| MIP/FRM/OHS/128 | Form JSO Pengoperasian Fiori | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-128` |
| MIP/FRM/OHS/129 | Form Inspeksi Sanitasi Higienis dan Pest Control | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-129` |
| MIP/FRM/OHS/130 | Form JSO Persimpangan Jalan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-130` |
| MIP/FRM/OHS/131 | Form Commissioning Light Vehicle | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-131` |
| MIP/FRM/OHS/132 | Form Commissioning Dump Truck | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-132` |
| MIP/FRM/OHS/133 | Form Commissioning Water Truck | 03 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-133` |
| MIP/FRM/OHS/134 | Form Commissioning Fuel Truck | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-134` |
| MIP/FRM/OHS/135 | Form Commissioning Lube Truck | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-135` |
| MIP/FRM/OHS/136 | Form Commissioning Manhaul | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-136` |
| MIP/FRM/OHS/137 | Form Commissioning Piling Crane, Tadano, Crane Truck | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-137` |
| MIP/FRM/OHS/138 | Form Commisioning Fiori & Mobile Mixer | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-138` |
| MIP/FRM/OHS/139 | Form Accident Evaluation Report | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-139` |
| MIP/FRM/OHS/140 | Form Pengajuan Training Operator/Driver | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-140` |
| MIP/FRM/OHS/141 | Form Commissioning Bar Bender & Bar Cutting | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-141` |
| MIP/FRM/OHS/142 | Form Pengajuan Training A2B | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-142` |
| MIP/FRM/OHS/143 | Form Inspeksi Rambu-Rambu Keselamatan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-143` |
| MIP/FRM/OHS/144 | Formulir Interview Insiden | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-144` |
| MIP/FRM/OHS/145 | Form JSO Pengelasan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-145` |
| MIP/FRM/OHS/146 | Form Commisioning Mesin Bor Pondasi | 02 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-146` |
| MIP/FRM/OHS/147 | Form Commisioning Copactor atau Vibrator | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-147` |
| MIP/FRM/OHS/148 | Form Safety Patrol Bulanan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-148` |
| MIP/FRM/OHS/149 | Form LOTTO Observasi Isolasi Energi | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-149` |
| MIP/FRM/OHS/150 | Form Test Praktek Operator Vibro Compactor | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-150` |
| MIP/FRM/OHS/151 | Form Checklist Kelengkapan Unit Damkar | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-151` |
| MIP/FRM/OHS/152 | Form P2H Perahu dan Mesin Perahu | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-152` |
| MIP/FRM/OHS/153 | Form P2H Kompressor | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-153` |
| MIP/FRM/OHS/154 | Form JSO Pengoperasian Bulldoser | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-154` |
| MIP/FRM/OHS/155 | Form Commissioning Trailer dan Low Buoy | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-155` |
| MIP/FRM/OHS/156 | Izin Bekerja di Area Terpencil (Remote Area) | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-156` |
| MIP/FRM/OHS/157 | Form Inspeksi Peralatan ERT | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-157` |
| MIP/FRM/OHS/158 | Form JSO Bekerja di Ruang Terbatas (Confined Space) | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-158` |
| MIP/FRM/OHS/159 | Form JSO Bekerja di Ketinggian | 01 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-159` |
| MIP/FRM/OHS/160 | Form JSO Semburan Gas | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-160` |
| MIP/FRM/OHS/161 | Form Ijin Bekerja di Dekat Air | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-161` |
| MIP/FRM/OHS/162 | Form Observasi Pengoperasian Unit - Excavator | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-162` |
| MIP/FRM/OHS/163 | Form Observasi Pengoperasian Unit - Bulldozer | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-163` |
| MIP/FRM/OHS/164 | Form Observasi Pengoperasian Unit - Wheel Loader | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-164` |
| MIP/FRM/OHS/165 | Form Observasi Pengoperasian Unit - Dump Truck | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-165` |
| MIP/FRM/OHS/166 | Form Observasi Pengoperasian Unit - Motor Grader | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-166` |
| MIP/FRM/OHS/167 | Form Observasi Pengoperasian Unit - Light Vehicle | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-167` |
| MIP/FRM/OHS/168 | Form Rencana Pelatihan Bulanan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-168` |
| MIP/FRM/OHS/169 | Form Fix Plan Pelatihan Bulanan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-169` |
| MIP/FRM/OHS/170 | Raport Kompetensi Operator A2B | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-170` |
| MIP/FRM/OHS/171 | Annual Training Master Plan | - | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-171` |
| MIP/FRM/OHS/172 | FORM RECORD ON JOB TRAINING_OJT | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-172` |
| MIP/FRM/OHS/173 | JSO Bekerja di Area Terpencil | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-173` |
| MIP/FRM/OHS/174 | Daftar Nama Calon Peserta Pelatihan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-174` |
| MIP/FRM/OHS/175 | Instruksi Pelaksanaan Pelatihan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-175` |
| MIP/FRM/OHS/176 | Data Diri Peserta Pelatihan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-176` |
| MIP/FRM/OHS/177 | Surat Pernyataan Peserta Pelatihan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-177` |
| MIP/FRM/OHS/178 | Evaluasi Efektivitas Pelatihan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-178` |
| MIP/FRM/OHS/179 | Evaluasi Pasca Pelatihan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-179` |
| MIP/FRM/OHS/180 | Form Laporan Akhir Pelatihan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-180` |
| MIP/FRM/OHS/181 | Form Transkrip Nilai Pelatihan | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-181` |
| MIP/FRM/OHS/182 | Form JSO Bekerja di Dekat Air | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-182` |
| MIP/FRM/OHS/183 | Formulir Bebas Gas Berbahaya | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-183` |
| MIP/FRM/OHS/184 | Formulir Isolasi Energi | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-184` |
| MIP/FRM/OHS/185 | Form Izin Masuk Ruang Terbatas | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-185` |
| MIP/FRM/OHS/186 | Form Commissioning Dump Truck - Damkar | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-186` |
| MIP/FRM/OHS/187 | Form Inspeksi POS P3K | 00 | - | OHS | - | - | `#/dokumen/MIP-FRM-OHS-187` |
| MIP/FRM/PRD/001 | Land Clearing | - | - | Land Clearing dan Soil | - | - | `#/dokumen/MIP-FRM-PRD-001` |
| MIP/FRM/PRD/002 | Pengelolaan Soil | - | - | Land Clearing dan Soil | - | - | `#/dokumen/MIP-FRM-PRD-002` |
| MIP/FRM/PRD/003 | Penggalian, Pengangkutan, dan Pembuangan Material OB | - | - | Overburden dan Disposal | - | - | `#/dokumen/MIP-FRM-PRD-003` |
| MIP/FRM/PRD/004 | Form Condition Monitoring Pompa | - | - | Dewatering dan Drainase | - | - | `#/dokumen/MIP-FRM-PRD-004` |
| MIP/FRM/PRD/005 | Form Condition Monitoring Pengelasan Pipa HDPE | - | - | Dewatering dan Drainase | - | - | `#/dokumen/MIP-FRM-PRD-005` |
| MIP/FRM/PRD/006 | (judul belum diisi) | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-006` |
| MIP/FRM/PRD/007 | Form Inventarisasi Pompa, HDPE dan Aksesorisnya | - | - | Dewatering dan Drainase | - | - | `#/dokumen/MIP-FRM-PRD-007` |
| MIP/FRM/PRD/008 | DOC - Produksi | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-008` |
| MIP/FRM/PRD/009 | DOC - Hauling | - | - | Jalan dan Hauling | - | - | `#/dokumen/MIP-FRM-PRD-009` |
| MIP/FRM/PRD/010 | DOC - Mainroad & Pit Services | - | - | Jalan dan Hauling | - | - | `#/dokumen/MIP-FRM-PRD-010` |
| MIP/FRM/PRD/011 | DOC - Dewatering | - | - | Dewatering dan Drainase | - | - | `#/dokumen/MIP-FRM-PRD-011` |
| MIP/FRM/PRD/012 | DOC - MAP | - | - | - | - | - | `#/dokumen/MIP-FRM-PRD-012` |
| MIP/FRM/PRD/013 | GMP - Disposal | - | - | Overburden dan Disposal | - | - | `#/dokumen/MIP-FRM-PRD-013` |
| MIP/FRM/PRD/014 | GMP - Dewatering | - | - | Dewatering dan Drainase | - | - | `#/dokumen/MIP-FRM-PRD-014` |
| MIP/FRM/PRD/015 | GMP - Front OB | - | - | Overburden dan Disposal | - | - | `#/dokumen/MIP-FRM-PRD-015` |
| MIP/FRM/PRD/016 | GMP - Front Batubara | - | - | Batubara | - | - | `#/dokumen/MIP-FRM-PRD-016` |
| MIP/FRM/PRD/017 | GMP - Haul Road | - | - | Jalan dan Hauling | - | - | `#/dokumen/MIP-FRM-PRD-017` |
| MIP/FRM/QCO/004 | Form Check Temperatur | - | - | QCO | - | - | `#/dokumen/MIP-FRM-QCO-004` |
| MIP/FRM/WSP/001 | P2H Washing Plant | - | - | WSP | - | - | `#/dokumen/MIP-FRM-WSP-001` |
| MIP/FRM/WSP/002 | P2H Alat Preparasi | - | - | WSP | - | - | `#/dokumen/MIP-FRM-WSP-002` |
| MIP/FRM/WSP/003 | P2H & lembar Analisa Calorimeter | - | - | WSP | - | - | `#/dokumen/MIP-FRM-WSP-003` |
| MIP/FRM/WSP/004 | P2H & Lembar Analisa Proximate | - | - | WSP | - | - | `#/dokumen/MIP-FRM-WSP-004` |
| MIP/FRM/WSP/005 | P2H & Lembar Analisa Total Sulfur | - | - | WSP | - | - | `#/dokumen/MIP-FRM-WSP-005` |
| MIP/FRM/WSP/006 | Daily Production Wash Plant | - | - | WSP | - | - | `#/dokumen/MIP-FRM-WSP-006` |
| MIP/FRM/WSP/008 | Checklist General Inspection Washing Plant | - | - | WSP | - | - | `#/dokumen/MIP-FRM-WSP-008` |
| MIP/FRM/WSP/010 | Check List Area ROM | - | - | WSP | - | - | `#/dokumen/MIP-FRM-WSP-010` |
| MIP/FRM/WSP/013 | Time Sheet HM Motor Washing Plant (MMC) | - | - | WSP | - | - | `#/dokumen/MIP-FRM-WSP-013` |
| MIP/FRM/WSP/014 | RITASE LANGSIRAN | 00 | - | WSP | - | - | `#/dokumen/MIP-FRM-WSP-014` |

## Pohon berkas

```
repo2/
├─ data/
│  ├─ agenda-tim.js
│  ├─ beranda-link-doc.js
│  ├─ beranda.js
│  ├─ daftar-dokumen-eng.js
│  ├─ daftar-dokumen-lain.js
│  ├─ daftar-dokumen-prd_v0.js
│  ├─ daftar-dokumen-prd.js
│  ├─ daftar-email.js
│  └─ … dan 5 berkas lagi
├─ dokumen/
│  ├─ pdf/
│  │  ├─ ink-prd-001.pdf
│  │  ├─ mip-ink-eng-002.pdf
│  │  ├─ mip-ink-eng-003.pdf
│  │  ├─ mip-ink-eng-004.pdf
│  │  ├─ mip-ink-eng-008.pdf
│  │  ├─ mip-ink-eng-009.pdf
│  │  ├─ mip-ink-eng-010.pdf
│  │  ├─ mip-sop-eng-001.pdf
│  │  └─ … dan 40 berkas lagi
│  ├─ png/
│  │  ├─ ink-eng-002-diagram-alir.png
│  │  ├─ ink-eng-003-mesin-penyambung-pipa.png
│  │  ├─ sop-eng-002-diagram-alir.png
│  │  ├─ sop-eng-003-gambar-1.png
│  │  ├─ sop-eng-004-gambar-1.png
│  │  ├─ sop-eng-005-diagram-alir.png
│  │  ├─ sop-eng-006-gambar-1.png
│  │  ├─ sop-eng-007-diagram-alir.png
│  │  └─ … dan 52 berkas lagi
│  └─ struktur-organisasi/
│     └─ struktur-mip-site-dan-kantor-pusat.pdf
├─ dokumen-js/
│  ├─ ink-eng-002.js
│  ├─ ink-eng-003.js
│  ├─ ink-eng-004.js
│  ├─ ink-eng-008.js
│  ├─ ink-eng-009.js
│  ├─ ink-eng-010.js
│  ├─ ink-prd-001.js
│  ├─ sop-eng-001.js
│  └─ … dan 35 berkas lagi
├─ hublink2026/
│  ├─ kategori/
│  │  ├─ dewatering.webp
│  │  ├─ disposal.webp
│  │  ├─ front-staging-pit.webp
│  │  ├─ geotek.webp
│  │  ├─ overcut.webp
│  │  ├─ overstrip.webp
│  │  ├─ pit-service.webp
│  │  ├─ reklamasi.webp
│  │  └─ sop-std.webp
│  ├─ meeting/
│  │  ├─ google-meet.svg
│  │  └─ zoom.svg
│  ├─ perusahaan/
│  │  ├─ mha.webp
│  │  ├─ mip.webp
│  │  ├─ mkp.webp
│  │  └─ rml.webp
│  ├─ favicon.png
│  └─ logo.png
├─ Mockup/
│  └─ mockup_261211_1_beranda-full.png
├─ sistem/
│  ├─ mesin.js
│  └─ tampilan.css
├─ index_gabung.html
├─ index_pisah.html
├─ index.html
├─ PANDUAN-UPDATE.md
├─ prompt-konversi-dokumen-pdf-ke-js.md
├─ README.md
└─ vercel.json
```

## Pemeriksaan otomatis

Tidak ada masalah ditemukan: semua rujukan berkas dan gambar lengkap.
