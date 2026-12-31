"""把下載版的模型和授權說明包成 zip，並寫出檔案大小給網頁用。
用法：python3 scripts/3d-assets/pack.py <下載版 glb 資料夾>（在專案根目錄跑）"""
import json, os, sys, zipfile
OUT = 'public/3d/download'; os.makedirs(OUT, exist_ok=True); sizes = {}
for n in ('man', 'woman', 'youth_park', 'taichung_station', 'lukang_lujiang', 'rosegarden'):
    p = f'{OUT}/pickle-gang-{n}.zip'
    with zipfile.ZipFile(p, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for src, name in ((f'{sys.argv[1]}/{n}.glb', f'{n}.glb'), ('public/3d/LICENSE.txt', 'LICENSE.txt')):
            i = zipfile.ZipInfo(name, (2026, 12, 31, 0, 0, 0)); i.compress_type = zipfile.ZIP_DEFLATED; i.external_attr = 0o644 << 16
            z.writestr(i, open(src, 'rb').read())
    sizes[n] = round(os.path.getsize(p) / 1e6, 1)
json.dump(sizes, open('src/components/court-tour/sizes.json', 'w'), indent=2); print(sizes)
