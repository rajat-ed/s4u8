#!/usr/bin/env python3
"""Fetch real photos for Science4U from Wikimedia Commons.

Runs in a GitHub Action (.github/workflows/photos.yml) because the build
sandbox cannot reach Commons. Reads tools/photos.json, and for each slot:
  - keeps the saved photo if the slot has not changed since it was fetched;
  - otherwise looks at pinned files, then categories, then searches;
  - accepts only public domain, CC0, CC BY or CC BY-SA JPEG or PNG files
    at least 700 px wide that are not logos, drawings, maps or diagrams;
  - saves photos/web/<key>.jpg (max 1280 px wide) and photos/sm/web/<key>.jpg (640 px).
Writes credits.js (window.H4U_PHOTOS, read by the site), credits.json and
review.html (a page to check every photo by eye). Needs Python 3 and Pillow.
"""
import hashlib, html, io, json, os, re, sys, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = 'https://commons.wikimedia.org/w/api.php'
UA = 'Science4U-photo-fetch/1.0 (https://github.com/rajat-ed; educational site)'
OK_LICENCE = re.compile(r'^(public domain|pd\b|pd-|cc0|cc[ -]by(-sa)?[ -]?\d|cc[ -]by(-sa)?$)', re.I)
BAD_LICENCE = re.compile(r'\b(nc|nd|non-?commercial|no ?deriv|fair use|gfdl only)\b', re.I)
BAD_KIND = re.compile(r'\b(logo|icon|drawing|drawn|diagram|map|chart|scheme|schematic|sketch|illustration|clip ?art|cartoon|painting|svg|render(ing)?|artist.?s (impression|concept)|coat of arms|flag)\b', re.I)
MIN_W = 700


def http_get(url):
    """One GET request. Tests replace this function with a fake."""
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def api(**params):
    params.update(format='json', formatversion='2')
    data = http_get(API + '?' + urllib.parse.urlencode(params))
    time.sleep(0.2 if http_get.__module__ == __name__ else 0)
    return json.loads(data)


def strip(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s or '')).strip()


def slot_hash(s):
    keys = ['key', 'label', 'alt', 'pin', 'cats', 'q', 'words', 'avoid']
    return hashlib.sha1(json.dumps({k: s.get(k) for k in keys}, sort_keys=True).encode()).hexdigest()[:12]


def candidates(slot):
    """File titles to try, best first: pins, then category members, then search hits."""
    out, seen = [], set()
    def add(t, src):
        if t and t.startswith('File:') and t not in seen:
            seen.add(t); out.append((t, src))
    for t in slot.get('pin', []):
        add(t, 'pin')
    for c in slot.get('cats', []):
        try:
            r = api(action='query', list='categorymembers', cmtitle='Category:' + c, cmtype='file', cmlimit='40')
            for m in r.get('query', {}).get('categorymembers', []):
                add(m['title'], 'cat')
        except Exception as e:
            print('  category failed', c, e)
    for q in slot.get('q', []):
        try:
            r = api(action='query', list='search', srsearch=q + ' filetype:bitmap', srnamespace='6', srlimit='25')
            for m in r.get('query', {}).get('search', []):
                add(m['title'], 'search')
        except Exception as e:
            print('  search failed', q, e)
    return out


def info(titles):
    """Image info for up to 50 titles at a time."""
    res = {}
    for i in range(0, len(titles), 50):
        r = api(action='query', titles='|'.join(titles[i:i + 50]), prop='imageinfo|categories', cllimit='max',
                iiprop='url|size|mime|extmetadata', iiurlwidth='1280')
        for p in r.get('query', {}).get('pages', []):
            if p.get('imageinfo'):
                ii = p['imageinfo'][0]
                ii['cats'] = [c['title'] for c in p.get('categories', [])]
                res[p['title']] = ii
    return res


def judge(slot, title, src, ii):
    """Return (ok, reason, score)."""
    md = ii.get('extmetadata', {})
    lic = strip(md.get('LicenseShortName', {}).get('value', ''))
    if ii.get('mime') not in ('image/jpeg', 'image/png'):
        return False, 'not a JPEG or PNG', 0
    if ii.get('width', 0) < MIN_W:
        return False, 'narrower than %d px' % MIN_W, 0
    if not lic or BAD_LICENCE.search(lic) or not OK_LICENCE.search(lic):
        return False, 'licence %r not allowed' % lic, 0
    text = ' '.join([title, strip(md.get('ImageDescription', {}).get('value', '')), ' '.join(ii.get('cats', []))]).lower()
    if src != 'pin':
        if BAD_KIND.search(title.lower()) or BAD_KIND.search(' '.join(ii.get('cats', [])).lower()):
            return False, 'looks like a drawing, logo, map or diagram', 0
        for a in slot.get('avoid', []):
            if a.lower() in text:
                return False, 'contains %r' % a, 0
        if slot.get('words') and not any(w.lower() in text for w in slot['words']):
            return False, 'none of the words %s' % slot['words'], 0
    w, h = ii.get('width', 0), ii.get('height', 1)
    ratio = w / max(h, 1)
    score = {'pin': 3000, 'cat': 1000, 'search': 0}[src] + min(w, 3000) / 10 + (200 if 1.2 <= ratio <= 1.8 else 0)
    return True, 'ok', score


def save_image(data, key):
    from PIL import Image
    im = Image.open(io.BytesIO(data)).convert('RGB')
    w, h = im.size
    if w > 1280:
        im = im.resize((1280, round(h * 1280 / w)), Image.LANCZOS); w, h = im.size
    os.makedirs(os.path.join(ROOT, 'photos/web'), exist_ok=True)
    os.makedirs(os.path.join(ROOT, 'photos/sm/web'), exist_ok=True)
    im.save(os.path.join(ROOT, 'photos/web', key + '.jpg'), quality=82)
    im.resize((640, round(h * 640 / w)), Image.LANCZOS).save(os.path.join(ROOT, 'photos/sm/web', key + '.jpg'), quality=80)
    return w, h


def fetch_slot(slot):
    cands = candidates(slot)
    print('  %d candidates' % len(cands))
    if not cands:
        return None
    infos = info([t for t, _ in cands])
    best = None
    for t, src in cands:
        ii = infos.get(t)
        if not ii:
            continue
        ok, why, score = judge(slot, t, src, ii)
        if not ok:
            print('   skip', t, '-', why)
            continue
        if not best or score > best[0]:
            best = (score, t, ii)
    if not best:
        return None
    _, t, ii = best
    data = http_get(ii.get('thumburl') or ii['url'])
    w, h = save_image(data, slot['key'])
    md = ii.get('extmetadata', {})
    return {
        'file': 'photos/web/%s.jpg' % slot['key'], 'w': w, 'h': h, 'title': t,
        'author': strip(md.get('Artist', {}).get('value', '')) or 'Unknown author',
        'license': strip(md.get('LicenseShortName', {}).get('value', '')),
        'license_url': strip(md.get('LicenseUrl', {}).get('value', '')),
        'source': ii.get('descriptionurl', ''), 'alt': slot['alt'], 'label': slot['label']
    }


def main(argv):
    slots = json.load(open(os.path.join(ROOT, 'tools/photos.json'), encoding='utf8'))['slots']
    cpath = os.path.join(ROOT, 'credits.json')
    credits = json.load(open(cpath, encoding='utf8')) if os.path.exists(cpath) else {}
    only = set(argv[1:])
    for s in slots:
        k = s['key']
        if only and k not in only:
            continue
        hsh = slot_hash(s)
        old = credits.get(k)
        if old and old.get('hash') == hsh and os.path.exists(os.path.join(ROOT, old['file'])):
            print(k, ': kept')
            continue
        print(k, ': fetching')
        try:
            got = fetch_slot(s)
        except Exception as e:
            print('  failed:', e); got = None
        if got:
            got['hash'] = hsh; credits[k] = got
            print('  saved', got['title'], '|', got['license'])
        else:
            print('  no suitable photo; the site shows the fallback or nothing')
            credits.pop(k, None)
    keys = {s['key'] for s in slots}
    credits = {k: v for k, v in credits.items() if k in keys}
    json.dump(credits, open(cpath, 'w', encoding='utf8'), indent=1, ensure_ascii=False)
    pub = {k: {f: v[f] for f in ('file', 'w', 'h', 'author', 'license', 'license_url', 'source', 'title')} for k, v in credits.items()}
    open(os.path.join(ROOT, 'credits.js'), 'w', encoding='utf8').write(
        '/* Written by tools/fetch_photos.py. Photos from Wikimedia Commons. */\nwindow.H4U_PHOTOS = ' + json.dumps(pub, ensure_ascii=False, indent=1) + ';\n')
    rows = []
    for s in slots:
        c = credits.get(s['key'])
        img = '<img src="%s" alt="" loading="lazy">' % html.escape(c['file']) if c else '<div class="none">No photo yet</div>'
        cred = ('%s · <a href="%s">%s</a> · %s' % (html.escape(c['title']), html.escape(c['source']), 'Commons page', html.escape(c['author'] + ', ' + c['license']))) if c else 'Add a "pin" with an exact Commons file name, or change "q".'
        rows.append('<figure>%s<figcaption><b>%s</b> (%s, %s)<br>Wanted: %s<br>%s</figcaption></figure>' % (img, html.escape(s['label']), s['key'], s['place'][0], html.escape(s['alt']), cred))
    open(os.path.join(ROOT, 'review.html'), 'w', encoding='utf8').write(
        '<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>Photo review</title><style>body{font:15px system-ui;margin:20px}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}figure{margin:0;border:1px solid #ccc;border-radius:8px;padding:8px}img{width:100%;height:200px;object-fit:cover;border-radius:4px}.none{height:200px;display:grid;place-items:center;background:#eee}</style>'
        '<h1>Photo review</h1><p>Check that each photo shows what is wanted. To replace one, add its exact Commons file name to "pin" in tools/photos.json and push.</p><main>' + ''.join(rows) + '</main></html>\n')
    print('%d of %d slots have photos' % (len(credits), len(slots)))


if __name__ == '__main__':
    main(sys.argv)
