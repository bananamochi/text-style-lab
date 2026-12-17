"""Prints the LINEH table for index.html: each bundled font's line height (hhea ascent - descent) as a share of its em.
DaVinci Resolve's Text+ sizes fonts by this, so the export uses it to match the preview. Needs fontTools."""
import glob, json
from fontTools.ttLib import TTFont
out = {}
for f in sorted(glob.glob('fonts/**/*.ttf', recursive=True)):
    t = TTFont(f); n = t['name']; hh = t['hhea']
    out[n.getDebugName(16) or n.getDebugName(1)] = round((hh.ascent - hh.descent) / t['head'].unitsPerEm, 3)
print('const LINEH=' + json.dumps(out, separators=(',', ':')) + ';')
