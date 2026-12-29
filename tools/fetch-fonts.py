"""Download the free fonts the looks use (static TTF, one file per weight) into ../fonts,
with each family's license (most are the Open Font License), and write fonts/fonts.js for the export zip.
Run: python3 tools/fetch-fonts.py   (needs fonttools: pip install fonttools)"""
import json, os, re, urllib.request
from fontTools.ttLib import TTFont

NEED = {  # family: [(italic, weight)]; the client-approved fonts, at the weights the looks use (and the font menu offers)
 'DM Sans':[(0, 500), (0, 600), (0, 700)],
 'Manrope':[(0, 500), (0, 600), (0, 800)],
 'Albert Sans':[(0, 500), (0, 700), (0, 900), (1, 500)],
 'Poppins':[(0, 500), (0, 600), (0, 800)],
 'Quicksand':[(0, 600), (0, 700)],
 'Outfit':[(0, 500), (0, 800)],
 'Oswald':[(0, 500), (0, 600), (0, 700)],
 'Smooch Sans':[(0, 700), (0, 800)],
 'Alumni Sans':[(0, 700), (1, 800)],
 'Crimson Text':[(0, 600), (0, 700), (1, 400), (1, 600)],
 'Merriweather':[(0, 700), (0, 900)],
 'Balthazar':[(0, 400)],
 'Slabo 27px':[(0, 400)],
 'Ultra':[(0, 400)],
 'Kalam':[(0, 400), (0, 700)],
 'Pangolin':[(0, 400)],
 'Knewave':[(0, 400)],
 'Pacifico':[(0, 400)],
 'Parisienne':[(0, 400)],
 'Lobster':[(0, 400)],
 'Kode Mono':[(0, 500), (0, 700)],
 'VT323':[(0, 400)],
}
WN = {300:'Light',400:'Regular',500:'Medium',600:'SemiBold',700:'Bold',800:'ExtraBold',900:'Black'}
OUT = os.path.join(os.path.dirname(__file__), '..', 'fonts')
os.makedirs(os.path.join(OUT, 'licenses'), exist_ok=True)
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'curl/8'})).read()
files, lic = {}, {}
for fam, vs in NEED.items():
    q = fam.replace(' ', '+') + ':ital,wght@' + ';'.join(f'{i},{w}' for i, w in sorted(vs))
    css = get('https://fonts.googleapis.com/css2?family=' + q).decode()
    for st, w, url in re.findall(r"font-style: (\w+);\s*font-weight: (\d+);\s*(?:font-stretch: [^;]+;\s*)?src: url\(([^)]+\.ttf)\)", css):
        data = get(url); tmp = os.path.join(OUT, 'tmp.ttf'); open(tmp, 'wb').write(data)
        f = TTFont(tmp); nm = f['name']; ps = nm.getDebugName(6)
        if not nm.getDebugName(16):  # some static files only carry "Poppins ExtraBold / Regular": add the
            wn = WN[int(w)]           # typographic names so the font sits under its family as Resolve expects
            nm.setName(fam, 16, 3, 1, 0x409); nm.setName(('Italic' if wn == 'Regular' else wn + ' Italic') if st == 'italic' else wn, 17, 3, 1, 0x409)
            f.save(tmp)
        f.close(); os.replace(tmp, os.path.join(OUT, ps + '.ttf'))
        files[f"{fam}|{w}|{1 if st == 'italic' else 0}"] = ps + '.ttf'
    d = fam.lower().replace(' ', '')
    for lc, fn in (('ofl', 'OFL.txt'), ('apache', 'LICENSE.txt'), ('ufl', 'UFL.txt')):
        try: t = get(f'https://raw.githubusercontent.com/google/fonts/main/{lc}/{d}/{fn}'); break
        except Exception: t = None
    assert t, fam
    name = fam.replace(' ', '') + '-' + fn; open(os.path.join(OUT, 'licenses', name), 'wb').write(t); lic[fam] = 'licenses/' + name
    print(fam, 'ok')
open(os.path.join(OUT, 'fonts.js'), 'w').write(
  '/* Made by tools/fetch-fonts.py. Free fonts, shared with the title files under their own licenses (see fonts/licenses). */\n'
  'window.FONTFILES=' + json.dumps({'files': files, 'licenses': lic}, indent=1) + ';\n')
print(len(files), 'files')
