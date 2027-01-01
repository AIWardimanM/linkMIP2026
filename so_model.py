"""Model data bersama: meratakan bagan SO (pohon .js) menjadi baris, dan menyusunnya kembali."""
import re
# Kolom tetap (urutan di sheet). Kolom pejabat disisipkan setelah UNIT.
OPSI=["g","lv","gaya","kor","kolom","buka","wadah","w","lajur"]
YA=("ya","y","yes","x","true","1")

def flatten(tampil, prefix):
    """-> list baris dict. Tiap baris: id,parent,rel,t,p(list),promosi(nama),bagian,pemisah,opsi,depth"""
    rows=[];seq=[0]
    def nid():
        seq[0]+=1;return f"{prefix}{seq[0]:03d}"
    def walk(n,parent,rel,depth,extra):
        i=nid()
        names=[];prom=[]
        for s in n.get("p",[]):
            m=re.sub(r"\s*\*\*$","",s)
            if m!=s: prom.append(m)
            names.append(m)
        r={"id":i,"parent":parent,"rel":rel,"t":n.get("t") or "","p":names,"promosi":"; ".join(prom),
           "depth":depth,"opsi":{k:n[k] for k in OPSI if k in n}}
        if not n.get("t") and not n.get("wadah"): r["t"]=""
        r.update(extra);rows.append(r)
        for s in n.get("samping",[]): walk(s,i,"samping",depth+1,{})
        for c in n.get("c",[]): walk(c,i,"anak",depth+1,{})
        for b in n.get("bawah",[]): walk(b,i,"bawah",depth+1,{})
    pem=None;sec=0
    for s in tampil["bagan"]:
        if "pemisah" in s and "pohon" not in s: pem=s["pemisah"];continue
        sec+=1
        walk(s["pohon"],"-","anak",0,{"bagian":s.get("judul",""),"pemisah":pem or ""})
        pem=None
    return rows

def _ya(v): return str(v).strip().lower() in YA
def _s(v): return "" if v is None else str(v).strip()

def unflatten(rows):
    """rows: dict-like list dengan kunci id,parent,rel,t,p,promosi,hapus,bagian,pemisah,opsi{...}."""
    rows=[r for r in rows if r["id"]]
    dead=set(r["id"] for r in rows if _ya(r.get("hapus","")))
    kids={}
    for r in rows: kids.setdefault(r["parent"],[]).append(r)
    def drop(i):
        for k in kids.get(i,[]): dead.add(k["id"]);drop(k["id"])
    for i in list(dead): drop(i)
    def node(r):
        n={}
        if r["t"]: n["t"]=r["t"]
        prom=[x.strip() for x in _s(r.get("promosi")).split(";") if x.strip()]
        names=[]
        for x in r["p"]:
            x=_s(x)
            if x: names.append(x+(" **" if x in prom else ""))
        if names: n["p"]=names
        o=r["opsi"]
        if _s(o.get("lv")): n["lv"]=_s(o["lv"])
        if _s(o.get("gaya")): n["gaya"]=_s(o["gaya"])
        if _ya(o.get("buka","")): n["buka"]=True
        sam=[node(k) for k in kids.get(r["id"],[]) if k["id"] not in dead and k["rel"]=="samping"]
        if sam: n["samping"]=sam
        if _ya(o.get("kolom","")): n["kolom"]=True
        if _s(o.get("w")): n["w"]=int(float(o["w"]))
        if _s(o.get("lajur")): n["lajur"]=int(float(o["lajur"]))
        if _s(o.get("kor")): n["kor"]=_s(o["kor"])
        if _s(o.get("g")): n["g"]=_s(o["g"])
        if _ya(o.get("wadah","")): n["wadah"]=True
        ch=[node(k) for k in kids.get(r["id"],[]) if k["id"] not in dead and k["rel"]=="anak"]
        if ch: n["c"]=ch
        bw=[node(k) for k in kids.get(r["id"],[]) if k["id"] not in dead and k["rel"]=="bawah"]
        if bw: n["bawah"]=bw
        return n
    bagan=[]
    for r in kids.get("-",[]):
        if r["id"] in dead: continue
        if _s(r.get("pemisah")): bagan.append({"pemisah":_s(r["pemisah"])})
        sec={}
        if _s(r.get("bagian")): sec["judul"]=_s(r["bagian"])
        sec["pohon"]=node(r);bagan.append(sec)
    return bagan

def norm(n):
    """normalisasi untuk perbandingan: buang None/kosong, urutkan kunci."""
    if isinstance(n,dict): return {k:norm(v) for k,v in sorted(n.items()) if v not in (None,"",[],False)}
    if isinstance(n,list): return [norm(x) for x in n]
    return n
