#!/usr/bin/env python3
"""Join src/ into index.html. Also records picture sizes (H.DIMS) and makes
640-pixel copies of wide photos in photos/sm/ for phones. Needs Pillow."""
import glob, json, os, re
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT)

dims = {}
os.makedirs('photos/sm', exist_ok=True)
for f in sorted(glob.glob('figs/*') + glob.glob('photos/*.*')):
    if f.endswith('.svg'):
        t = open(f, encoding='utf8').read(4000)
        m = re.search(r'viewBox="\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)[ ,]+([\d.]+)', t)
        if m:
            dims[f] = [round(float(m.group(1))), round(float(m.group(2)))]
        continue
    try:
        im = Image.open(f)
    except Exception:
        continue
    w, h = im.size
    small = 0
    if f.startswith('photos/') and w > 700:
        sm = f.replace('photos/', 'photos/sm/')
        if not os.path.exists(sm) or os.path.getmtime(sm) < os.path.getmtime(f):
            c = im.convert('RGB') if f.endswith('.jpg') else im
            c.resize((640, round(h * 640 / w)), Image.LANCZOS).save(sm, quality=82, optimize=True)
        small = 1
    dims[f] = [w, h] + ([1] if small else [])

parts = []
for f in sorted(glob.glob('src/*')):
    parts.append(open(f, encoding='utf8').read())
    if f.endswith('20_core.js'):
        parts.append('H.DIMS = ' + json.dumps(dims, separators=(',', ':')) + ';\n')
html = ''.join(parts) + '</script>\n</body>\n</html>\n'
open('index.html', 'w', encoding='utf8').write(html)
print('index.html', len(html), 'bytes,', len(dims), 'pictures')
