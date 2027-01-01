#!/usr/bin/env python3
"""Baca Template-Update-SO-Existing.xlsx dan tulis satu berkas .js per sheet yang Tanggal update-nya terisi.
Pakai:  python so_xlsx_ke_js.py Template-Update-SO-Existing.xlsx  [folder_keluaran]  [--nonaktif]
Hasil:  so-<jenis>-update-<tahun>-<bulan>.js  (taruh di data/struktur/ lalu daftarkan di index.html)"""
import sys,os,re,json,datetime
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from so_model import unflatten,OPSI
from openpyxl import load_workbook
BULAN=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"]
HDR=12;R0=13
def s(v): return "" if v is None else str(v).strip()
def baca_tgl(v):
    if isinstance(v,(datetime.datetime,datetime.date)): return datetime.date(v.year,v.month,v.day)
    t=s(v)
    if not t: return None
    for f in ("%Y-%m-%d","%d-%m-%Y","%d/%m/%Y","%d-%b-%Y"):
        try: return datetime.datetime.strptime(t,f).date()
        except ValueError: pass
    raise ValueError(f"Tanggal update tidak terbaca: {t!r}. Pakai format 20-12-2026")
def js(v):return json.dumps(v,ensure_ascii=False)
def node_js(n,ind):
    pad="  "*ind;parts=[]
    order=["t","p","lv","gaya","buka","samping","kolom","w","lajur","kor","g","wadah"]
    for k in order:
        if k in n and k!="samping": parts.append(f"{k}:{js(n[k])}")
    if "samping" in n: parts.append("samping:["+",".join(node_js(x,0) for x in n["samping"])+"]")
    out=pad+"{"+",".join(parts)
    kids=[("c",n.get("c")),("bawah",n.get("bawah"))]
    for k,v in kids:
        if v: out+=f",{k}:[\n"+",\n".join(node_js(x,ind+1) for x in v)+"]"
    return out+"}"
def bagan_js(b):
    lines=[]
    for sec in b:
        if "pemisah" in sec and "pohon" not in sec: lines.append(f"    {{pemisah:{js(sec['pemisah'])}}}");continue
        j=f"judul:{js(sec['judul'])}, " if "judul" in sec else ""
        lines.append("    {"+j+"pohon:\n"+node_js(sec["pohon"],3)+"}")
    return ",\n".join(lines)
def proses(path,out,aktif=True):
    wb=load_workbook(path);hasil=[]
    for ws in wb.worksheets:
        if ws.title in("PETUNJUK","DAFTAR"): continue
        jenis=s(ws["E3"].value)
        if not jenis: continue
        tgl=baca_tgl(ws["E5"].value)
        if not tgl: continue
        dasar=s(ws["E4"].value).split()[0]
        # kolom dari baris judul
        head=[s(c.value) for c in ws[HDR]]
        P=[i for i,h in enumerate(head) if re.fullmatch(r"Pejabat \d+",h)]
        ix=lambda name:head.index(name)
        o={n:ix(n) for n in ["ID","ID Atasan","Hubungan","Unit / Jabatan","Plan promosi (nama)","Hapus?","Judul bagian","Pemisah sebelum bagian"]}
        optn={"g":"Kelompok (g)","lv":"Golongan (lv)","gaya":"Gaya","kor":"Koordinasi (kor)","kolom":"Kolom bercabang","buka":"Buka di HP","wadah":"Wadah","w":"Lebar (w)","lajur":"Lajur"}
        rows=[]
        for r in ws.iter_rows(min_row=R0,values_only=True):
            if not s(r[o["ID"]]): 
                if any(s(x) for x in r[:len(P)+5]): raise ValueError(f"{ws.title}: baris berisi data tetapi kolom ID kosong: {[s(x) for x in r[:6]]}")
                continue
            rows.append({"id":s(r[o["ID"]]),"parent":s(r[o["ID Atasan"]]) or "-","rel":s(r[o["Hubungan"]]) or "anak","t":s(r[o["Unit / Jabatan"]]),
              "p":[s(r[i]) for i in P if s(r[i])],"promosi":s(r[o["Plan promosi (nama)"]]),"hapus":s(r[o["Hapus?"]]),
              "bagian":s(r[o["Judul bagian"]]),"pemisah":s(r[o["Pemisah sebelum bagian"]]),
              "opsi":{k:s(r[ix(n)]) for k,n in optn.items()}})
        ids=[r["id"] for r in rows]
        dup={i for i in ids if ids.count(i)>1}
        if dup: raise ValueError(f"{ws.title}: ID ganda {sorted(dup)}")
        miss=[r["id"] for r in rows if r["parent"]!="-" and r["parent"] not in ids]
        if miss: raise ValueError(f"{ws.title}: ID Atasan tidak ditemukan pada {miss}")
        bagan=unflatten(rows)
        if not bagan: raise ValueError(f"{ws.title}: tidak ada unit teratas (ID Atasan = -)")
        gol={}
        for part in s(ws["E9"].value).split(";"):
            if "=" in part:
                a,b=part.split("=",1);gol[a.strip()]=b.strip()
        ym=f"{tgl.year}-{tgl.month:02d}";tg=f"{tgl.day} {BULAN[tgl.month-1]} {tgl.year}"
        pre=f"""/* SO {s(ws['E7'].value)} · UPDATE KONDISI SAAT INI ({tg}). BUKAN SO RESMI.
   Dibuat dari Template-Update-SO-Existing.xlsx (sheet {ws.title}). Dasar: SO resmi {dasar}.
   resmi:false = tampil di tab versi 'Update kondisi saat ini' (banner + stempel 'bukan SO resmi'), terpisah dari SO resmi.
   aktif:false = sembunyikan dari situs tanpa menghapus berkas. */
(window.MIP_SO=window.MIP_SO||[]).push({{
  id:{js(f'{jenis}-update-{ym}')},jenis:{js(jenis)},disahkan:{js(ym)},aktif:{'true' if aktif else 'false'},resmi:false,
  label:{js('Update kondisi saat ini')},judul:{js(s(ws['E7'].value))},berlaku:{js('Update kondisi saat ini, '+tg+' (bukan SO resmi)')},
  update:{{tgl:{js(tgl.isoformat())},dasar:{js(dasar)},disusun:{js(s(ws['E6'].value))}}},
"""
        if s(ws["E8"].value): pre+=f"  catatan:{js(s(ws['E8'].value))},\n"
        if gol: pre+=f"  golongan:{js(gol)},\n"
        body="  bagan:[\n"+bagan_js(bagan)+"\n  ]\n});\n"
        fn=f"so-{jenis}-update-{ym}.js";fp=os.path.join(out,fn)
        open(fp,"w",encoding="utf-8").write(pre+body);hasil.append((ws.title,fn,len(rows)))
    return hasil
if __name__=="__main__":
    a=[x for x in sys.argv[1:] if not x.startswith("--")]
    if not a: sys.exit(__doc__)
    out=a[1] if len(a)>1 else "."
    os.makedirs(out,exist_ok=True)
    h=proses(a[0],out,"--nonaktif" not in sys.argv)
    if not h: print("Tidak ada sheet dengan Tanggal update terisi.")
    for t,f,n in h: print(f"{t}: {n} baris -> {f}")
