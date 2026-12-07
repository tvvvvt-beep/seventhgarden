#!/usr/bin/env python3
# signifiant 葉書QR生成（tasks#2 C7469951350）
# api/sg-codes.json の各コード -> https://seventhgarden.vercel.app/signifiant/?c=<code>
# 出力: sg-qr/<code>.png（印刷用・gitignore）。共通QRが必要なら --common で1枚。
import json, pathlib, sys

import qrcode

BASE = "https://seventhgarden.vercel.app/signifiant/"
root = pathlib.Path(__file__).resolve().parent.parent
codes_file = root / "api" / "sg-codes.json"
out = root / "sg-qr"
out.mkdir(exist_ok=True)

codes = json.loads(codes_file.read_text(encoding="utf-8"))
if not codes:
    print("sg-codes.json が空です", file=sys.stderr)
    sys.exit(1)

for code in codes:
    url = BASE + "?c=" + str(code).strip().upper()
    img = qrcode.make(url)
    p = out / f"{code}.png"
    img.save(p)
    print(f"{p}  <- {url}")

if "--common" in sys.argv:
    qrcode.make(BASE).save(out / "common.png")
    print(f"{out / 'common.png'}  <- {BASE}")
