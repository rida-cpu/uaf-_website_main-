"""Refresh the published IARE programme course tables."""
import json
import re
import runpy
import ssl
import urllib.request
from pathlib import Path

root = Path(__file__).resolve().parents[1]
Tree = runpy.run_path(str(root / 'scripts/import-registrar-profiles.py'))['Tree']
url = 'https://web.uaf.edu.pk/Contents/faculties/social_sci/insts/agri_res/res_edu.html'
with urllib.request.urlopen(url, context=ssl._create_unverified_context(), timeout=40) as response:
    tree = Tree()
    tree.feed(response.read().decode('utf-8', errors='replace'))
page = next(n for n in tree.root.find('td') if 'pagetext' in n.attrs.get('class', ''))
groups = []
for table in page.find('table'):
    for row in table.find('tr'):
        cells = [c.text() for c in row.find('td')]
        if not cells:
            continue
        if re.match(r'^[A-Za-z]+[- ]\d{3}', cells[0]) and len(cells) >= 3:
            if groups:
                groups[-1]['courses'].append({'code': cells[0], 'title': cells[1], 'credits': cells[2], 'type': cells[3] if len(cells) > 3 else ''})
        elif cells[0] and len(cells) <= 2 and cells[0] not in ['Educational Programs', 'Undergraduate Degree', 'Postgraduate Degree', 'Course No.']:
            groups.append({'name': cells[0], 'courses': []})
groups = [g for g in groups if g['courses']]
(root / 'src/data/resourceEconomicsCourses.json').write_text(json.dumps(groups, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print([(g['name'], len(g['courses'])) for g in groups])
