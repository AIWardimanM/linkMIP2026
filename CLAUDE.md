# CLAUDE.md: panduan untuk Claude di repo mip-dokumen-produksi

Baca berkas ini dulu. Isinya cukup untuk bekerja tanpa penjelasan ulang dari pemilik. Detail cara memperbarui isi situs ada di `PANDUAN-UPDATE.md`, dan peta kode `sistem/mesin.js` serta `sistem/tampilan.css` ada di `README.md` bagian "Peta kode".

## 1. Tentang proyek
Situs internal dokumen PT Mandiri Intiperkasa (SOP, INK, standar, formulir), tautan kerja, struktur organisasi, dan daftar email. HTML, CSS, dan JavaScript biasa (gaya ES5: `var` dan `function`), **tanpa framework, dependensi, atau proses build**. Dihosting di Vercel; setiap push ke `main` langsung terbit. Pemilik repo bekerja dari Windows 10 dan mengunggah lewat GitHub di browser atau `github.dev`. Ikuti gaya kode dan komentar berbahasa Indonesia yang sudah ada.

## 2. Cara membaca repo dengan hemat
Jangan membaca berkas besar secara utuh. Cari dulu, lalu baca rentang kecil:
```
grep -n "^function nama" sistem/mesin.js      # letak fungsi
grep -n "^/\*" sistem/tampilan.css            # daftar bagian CSS
sed -n 'A,Bp' sistem/mesin.js                  # baca rentang baris saja
```
| Jangan dibaca utuh | Ukuran | Gantinya |
|---|---|---|
| `sistem/mesin.js` | 108 KB, 1.230 baris | peta kode di README, lalu `grep` dan `sed` |
| `sistem/tampilan.css` | 76 KB | `grep -n "^/\*"` lalu baca bagian yang dibutuhkan |
| `data/daftar-dokumen-lain.js` | 150 KB, 700+ baris | `grep` nomor dokumen yang dicari |
| `SITEMAP.md` | sekitar 90 KB | hanya bagian akhir "Pemeriksaan otomatis" |
| `data/daftar-email.js` | 24 KB | `grep` nama; berisi data pribadi |
| `dokumen/pdf/`, `dokumen/png/`, `hublink2026/` | biner | cukup daftar nama (`ls`) |

Kondisi repo sekarang: bagian "Pemeriksaan otomatis" di `SITEMAP.md` (dibuat ulang tiap commit oleh GitHub Actions) memuat semua jalur gambar atau PDF yang salah dan berkas yang tidak dimuat. Baca itu sebelum memeriksa manual.

## 3. Cara kerja yang diminta pemilik
- Jawab dalam Bahasa Indonesia, singkat dan jujur. Sebutkan apa yang **sudah diuji** dan apa yang **belum**.
- Untuk perubahan tampilan: **buat mockup dulu**, tunggu persetujuan, baru buat berkasnya.
- Hasil berkas disimpan dalam folder dengan struktur yang sama seperti repo, supaya bisa diunggah apa adanya. Sebutkan berkas mana yang ditimpa, ditambah, atau dihapus.
- **Selalu jelaskan berkas lain yang harus disesuaikan** (mis. baris `<script>` di `index.html`, README, `PANDUAN-UPDATE.md`, skrip sitemap).
- Tampilan harus jelas dibaca di **HP dan komputer** dan mengikuti gaya yang ada (variabel warna di `:root` pada `tampilan.css`, font Barlow dan Barlow Condensed).
- Jangan menghapus berkas tanpa daftar dan persetujuan. Beri langkah untuk GitHub web atau `github.dev`, bukan perintah git.
- Perubahan yang saling bergantung (mis. `mesin.js` + `tampilan.css` + data) diunggah **dalam satu commit**; katakan itu.

## 4. Arsitektur
`index.html` memuat berkas data (`data/*.js`) satu per satu, lalu `sistem/mesin.js`. Tiap berkas data hanya mengisi variabel global `window.MIP_*`. `mesin.js` adalah **satu IIFE** (semua fungsi privat dan berbagi variabel di dalamnya) yang membaca variabel itu dan menggambar halaman di `#main`. Alamat memakai hash (`#/struktur`), dan fungsi `route()` memilih halaman.

| Variabel global | Diisi oleh | Isi |
|---|---|---|
| `MIP_SITUS` | `data/pengaturan.js` | nama situs, `menu` (tampil/sembunyi), `daftar` (tab dokumen per dept), `jenis`, `kelompok`, Zoom |
| `MIP_DAFTAR.<DEPT>` | `data/daftar-dokumen-<dept>.js` | `{updated, folder, docs:[...]}`; PRD, ENG, LAIN |
| `MIP_CONTENT["<ID>"]` | `dokumen-js/<berkas>.js` | isi lengkap satu dokumen (approval, history, blocks) |
| `MIP_PAGES` | `struktur-organisasi.js`, `daftar-email.js` | halaman bertab biasa |
| `MIP_SO` (daftar) | `data/struktur/so-*.js` | satu bagan (versi SO) per berkas |
| `MIP_BERANDA`, `MIP_HUB`, `MIP_LINKS`, `MIP_AGENDA`, `MIP_CUTI` | berkas data masing-masing | Beranda, Hub Link DOC, Tautan, Agenda, Roster |

## 5. Peta halaman
| Menu | Alamat | Data | Fungsi di `mesin.js` |
|---|---|---|---|
| Beranda | `#/beranda` | `beranda.js`, `beranda-link-doc.js` | `viewHome`, `hubHTML` |
| Dokumen PRD / ENG / Lainnya | `#/dokumen-prd`, `-eng`, `-lain` | `daftar-dokumen-<dept>.js` | `viewList`, `update` |
| Isi satu dokumen | `#/dokumen/<ID>` | `dokumen-js/<berkas>.js`, `dokumen/pdf/` | `viewDetail`, `findPdf` |
| Struktur Organisasi | `#/struktur`, `#/struktur/<jenis>/<tahun-bulan>` | `struktur-organisasi.js`, `struktur/so-*.js` | `viewStruktur`, `soKumpul`, `ocNode` |
| Peraturan MIP | `#/peraturan`, `#/peraturan/<tab>/<tahun-bulan>` | `peraturan.js`, `peraturan/` | `viewPeraturan` |
| Daftar Tautan | `#/tautan` | `tautan.js` | `viewLinks` |
| Daftar Email | `#/email` | `daftar-email.js` | `viewKontak` |
| Agenda Tim, Roster Cuti | `#/agenda`, `#/cuti` (nonaktif) | `agenda-tim.js`, `roster-cuti.js` | `viewAgenda`, `viewCuti` |

Alamat lama tetap hidup: `#/dokumen` menuju tab pertama, `#/d/<ID>` menuju `#/dokumen/<ID>`, `#/kontak` menuju `#/email`. Menu yang dimatikan di `pengaturan.js` diarahkan ke Beranda.

## 6. Aturan data yang sering dipakai
**Dokumen** (satu baris di `daftar-dokumen-<dept>.js`):
- Nomor `MIP/SOP/PRD/001` memberi id `MIP-SOP-PRD-001` dan berkas `sop-prd-001` (huruf kecil). Id adalah kunci di alamat, peta kelompok, dan `MIP_CONTENT`.
- `hasContent:true` hanya bila `dokumen-js/<berkas>.js` ada. Isi tanpa PDF dan PDF tanpa baris daftar akan ditandai sitemap.
- PDF asli: `dokumen/pdf/mip-<berkas>.pdf` (awalan `mip-`, ekstensi `.pdf` huruf kecil). Nama unduhan di situs sama dengan nama berkas. Satu dokumen cukup satu PDF.
- Gambar di isi dokumen: `dokumen/png/<berkas>-<slug>.png`, jalur di blok gambar relatif terhadap akar situs.
- Format blok isi dokumen dijelaskan di `prompt-konversi-dokumen-pdf-ke-js.md`.

**Struktur organisasi** (satu berkas per bagan di `data/struktur/so-<jenis>-<tahun>-<bulan>.js`):
- Kolom wajib: `id` (unik), `jenis`, `jenisLabel`, `disahkan` ("TAHUN-BULAN"), `judul`, `bagan`. `aktif:false` menyembunyikan satu versi.
- Tab utama satu per `jenis`; versi terbaru tampil dulu; label versi tahun, atau "Bulan Tahun" bila satu tahun punya dua versi atau lebih.
- Tiap berkas SO butuh satu baris `<script>` di `index.html`. Urutan tab utama diatur di `urutan` pada `struktur-organisasi.js`.
- PDF asli: `dokumen/struktur-organisasi/so-<jenis>-<tahun>-<bulan>.pdf`, sama persis dengan baris `pdf:` di berkasnya.
- Sintaks bagan pohon (`t`, `p`, `lv`, `c`, `kolom`, `g`, `samping`, `kor`, `wadah`, `bawah`, `lajur`, `w`, `buka`) dijelaskan di komentar atas `struktur-organisasi.js`.

## 7. Tugas rutin
- **Tambah dokumen:** baris baru di daftar departemennya; bila ber-isi, tambah `dokumen-js/...`, `dokumen/pdf/mip-...pdf`, dan gambar bila ada; set `hasContent:true`.
- **Tambah versi atau jenis SO:** berkas baru di `data/struktur/`, satu baris `<script>` di `index.html`, PDF dengan nama baku (lihat `PANDUAN-UPDATE.md`, Tugas 8).
- **Tambah departemen:** `data/daftar-dokumen-<dept>.js`, satu `<script>` dan satu tab di `index.html`, isi `daftar` dan `menu` di `pengaturan.js`.
- **Tambah versi peraturan:** `.js` dan `.pdf` di `peraturan/`, satu blok di `data/peraturan.js` (`PANDUAN-UPDATE.md`, Tugas 9).
- **Lencana BARU:** daftar `lencanaBaru` di `pengaturan.js`.
- **Matikan menu:** `menu` di `pengaturan.js`. Ini hanya menyembunyikan tampilan; berkas datanya tetap bisa diambil.

## 8. Pemeriksaan
Tidak ada tes otomatis. Periksa dengan:
```
node --check sistem/mesin.js                  # sintaks (juga untuk berkas data/*.js)
node .github/scripts/buat-sitemap.js          # membuat ulang SITEMAP.md dan daftar temuan
python -m http.server 8000                    # lalu buka http://localhost:8000/ (jangan klik ganda index.html)
```
Setelah mengubah `mesin.js`, buka halaman yang terkait di browser (atau simulasi DOM) dan pastikan tidak ada galat di konsol.

## 9. Perangkap yang pernah terjadi
- **Huruf besar dan kecil nama berkas.** Vercel membedakan `.PDF` dan `.pdf`, sedangkan Windows dan git lokal tidak. Mengganti `.PDF` menjadi `.pdf` harus lewat dua langkah ganti nama di `github.dev` (nama sementara dulu).
- **Berkas dipasang sebagian.** Pernah `tampilan.css` masuk ke folder `data/` atau tidak ikut diunggah, sehingga halaman tampil tanpa gaya. Perubahan lintas `mesin.js`, `tampilan.css`, dan data harus satu commit; muat ulang dengan Ctrl+F5 setelah deploy karena gaya dan skrip tersimpan di cache.
- **Dokumen ber-isi tanpa PDF baku.** Tombol "Unduh PDF" jatuh ke dialog cetak peramban; PDF bernama lama ditemukan lewat cadangan nama tetapi menyimpang dari aturan.
- **Berkas SO belum dimuat.** Berkas di `data/struktur/` yang barisnya belum ada di `index.html` tidak tampil.
- **Kutip ganda di teks data.** Teks di berkas `.js` dibatasi tanda kutip ganda; pakai petik tunggal di dalam teks.
- **Fungsi tidak global.** `mesin.js` satu IIFE: jangan memanggil fungsinya dari berkas lain atau dari atribut `onclick`.

## 10. Keamanan dan data pribadi
Situs memakai `noindex` tetapi **tidak** dilindungi kata sandi. `daftar-email.js` dan `roster-cuti.js` memuat data pribadi. Jangan menaruh kata sandi, token, atau tautan yang memberi akses ubah di repo. `vercel.json` (header keamanan) jangan diubah tanpa alasan jelas.
