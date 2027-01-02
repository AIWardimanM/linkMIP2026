# MaGIS
- ma-gis.html: kerangka halaman. Urutan <script> penting, jangan diacak.
- css/base.css: tampilan.
- js/core: helper, fungsi bersama, screenshot.
- js/shared: parser DXF, format GIS, centang semua.
- js/tabs/<tab>: kode tiap tab.
- modules/krassi-3d: menu yang masih develop (tampil di tab Under Development lewat iframe, butuh internet dan server).
- vendor: pustaka pihak ketiga, jangan diedit.

Coba di komputer: `python -m http.server`, lalu buka http://localhost:8000/ma-gis.html

- CAD Viewer: mode 2D di js/tabs/cad-viewer, mode Mesh/DTM/Orto di modules/krassi-3d (butuh internet dan server).
- assets/img: logo header dan favicon. Ganti logo dengan menimpa file bernama sama.
- css/header.css: gaya header.
