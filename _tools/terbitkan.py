#!/usr/bin/env python3
"""Pindahkan draf di _drafts/ yang tanggal `terbit`-nya sudah tiba ke _posts/.
Pakai: python3 _tools/terbitkan.py [YYYY-MM-DD]   (default: hari ini, WIB)"""
import sys, re, pathlib, datetime
root = pathlib.Path(__file__).resolve().parent.parent
hari = sys.argv[1] if len(sys.argv) > 1 else (datetime.datetime.utcnow() + datetime.timedelta(hours=7)).strftime("%Y-%m-%d")
for f in sorted((root / "_drafts").glob("*.md")):
    teks = f.read_text(encoding="utf-8")
    m = re.search(r"^terbit:\s*(\d{4}-\d{2}-\d{2})\s*$", teks, re.M)
    if not m or m.group(1) > hari:
        continue
    teks = teks.replace(m.group(0) + "\n", "", 1)
    tujuan = root / "_posts" / f"{m.group(1)}-{f.name}"
    tujuan.write_text(teks, encoding="utf-8")
    f.unlink()
    print("terbit:", tujuan.name)
