#!/usr/bin/env python3
"""Test fetch_photos.py against mocked Commons API answers (no network).
Run: python tools/test_fetch_photos.py"""
import io, json, os, shutil, sys, tempfile, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fetch_photos as fp
from PIL import Image


def jpeg(w, h):
    b = io.BytesIO(); Image.new('RGB', (w, h), (90, 140, 200)).save(b, 'JPEG'); return b.getvalue()


def md(lic, desc='A photo', artist='<a href="x">Jane Doe</a>'):
    return {'LicenseShortName': {'value': lic}, 'ImageDescription': {'value': desc}, 'Artist': {'value': artist}, 'LicenseUrl': {'value': 'https://creativecommons.org/licenses/by-sa/4.0'}}


PAGES = {
    'File:Good rhino.jpg': dict(mime='image/jpeg', width=2400, height=1600, extmetadata=md('CC BY-SA 4.0', 'One-horned rhino in Chitwan'), cats=['Category:Rhinoceros unicornis']),
    'File:NC rhino.jpg': dict(mime='image/jpeg', width=3000, height=2000, extmetadata=md('CC BY-NC 2.0', 'rhino'), cats=[]),
    'File:Rhino drawing.png': dict(mime='image/png', width=1200, height=900, extmetadata=md('Public domain', 'rhino drawing'), cats=['Category:Drawings of rhinos']),
    'File:Small rhino.jpg': dict(mime='image/jpeg', width=500, height=400, extmetadata=md('CC0', 'rhino'), cats=[]),
    'File:Zoo rhino.jpg': dict(mime='image/jpeg', width=2000, height=1500, extmetadata=md('CC BY 2.0', 'rhino in a zoo'), cats=[]),
    'File:Pinned lightning.jpg': dict(mime='image/jpeg', width=1024, height=768, extmetadata=md('Public domain', 'storm'), cats=[]),
}


def fake_get(url):
    if url.startswith('https://upload.test/'):
        return jpeg(2400, 1600)
    q = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(url).query))
    if q.get('list') == 'categorymembers':
        return json.dumps({'query': {'categorymembers': [{'title': 'File:NC rhino.jpg'}, {'title': 'File:Rhino drawing.png'}]}}).encode()
    if q.get('list') == 'search':
        return json.dumps({'query': {'search': [{'title': 'File:Small rhino.jpg'}, {'title': 'File:Zoo rhino.jpg'}, {'title': 'File:Good rhino.jpg'}]}}).encode()
    if q.get('prop'):
        pages = []
        for t in q['titles'].split('|'):
            p = PAGES.get(t)
            if p:
                ii = dict(p); cats = ii.pop('cats')
                ii.update(url='https://upload.test/' + t, thumburl='https://upload.test/thumb/' + t, descriptionurl='https://commons.wikimedia.org/wiki/' + t)
                pages.append({'title': t, 'imageinfo': [ii], 'categories': [{'title': c} for c in cats]})
        return json.dumps({'query': {'pages': pages}}).encode()
    raise AssertionError('unexpected url ' + url)


def main():
    tmp = tempfile.mkdtemp()
    os.makedirs(os.path.join(tmp, 'tools'))
    slots = {'slots': [
        {'key': 'rhino', 'label': 'Rhino', 'alt': 'A rhino', 'place': ['u4-l2', 'x'], 'cats': ['Rhinos'], 'q': ['rhino'], 'words': ['rhino'], 'avoid': ['zoo'], 'fb': None},
        {'key': 'bolt', 'label': 'Lightning', 'alt': 'Lightning', 'place': ['u7-l10', 'x'], 'pin': ['File:Pinned lightning.jpg'], 'fb': None},
        {'key': 'none', 'label': 'Nothing', 'alt': 'Nothing', 'place': ['u1-l1', 'x'], 'q': ['rhino'], 'words': ['giraffe'], 'fb': None}]}
    json.dump(slots, open(os.path.join(tmp, 'tools/photos.json'), 'w'))
    fp.ROOT = tmp; fp.http_get = fake_get
    fp.main(['x'])
    cr = json.load(open(os.path.join(tmp, 'credits.json')))
    assert cr['rhino']['title'] == 'File:Good rhino.jpg', cr['rhino']        # NC, drawing, small and zoo rejected
    assert cr['rhino']['author'] == 'Jane Doe' and cr['rhino']['license'] == 'CC BY-SA 4.0'
    assert cr['bolt']['title'] == 'File:Pinned lightning.jpg'                 # pin used
    assert 'none' not in cr                                                   # words filter leaves nothing
    im = Image.open(os.path.join(tmp, 'photos/web/rhino.jpg')); assert im.size == (1280, 853), im.size
    assert Image.open(os.path.join(tmp, 'photos/sm/web/rhino.jpg')).size[0] == 640
    js = open(os.path.join(tmp, 'credits.js')).read(); assert js.startswith('/*') and 'window.H4U_PHOTOS' in js
    assert 'Photo review' in open(os.path.join(tmp, 'review.html')).read()
    calls = []
    fp.http_get = lambda u: calls.append(u) or fake_get(u)
    fp.main(['x'])                                                            # unchanged slots are kept
    assert not any(c.startswith('https://upload.test/thumb/File:Good') for c in calls), 'kept photo was downloaded again'
    slots['slots'][0]['avoid'] = ['zoo', 'chitwan']                           # change a slot: fetched again
    json.dump(slots, open(os.path.join(tmp, 'tools/photos.json'), 'w'))
    fp.http_get = fake_get; fp.main(['x'])
    cr = json.load(open(os.path.join(tmp, 'credits.json'))); assert 'rhino' not in cr
    shutil.rmtree(tmp)
    print('ALL PHOTO PIPELINE TESTS PASSED')


if __name__ == '__main__':
    main()
