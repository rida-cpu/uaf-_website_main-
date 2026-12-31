"""Refresh factual NIFSAT directory, programme, project and bibliography metadata."""
import json
import runpy
import ssl
import urllib.request
from pathlib import Path

root = Path(__file__).resolve().parents[1]
tree_class = runpy.run_path(str(root / 'scripts/import-registrar-profiles.py'))['Tree']
base = 'https://web.uaf.edu.pk/Contents/faculties/agri_eng/insts/food_science/food_'
context = ssl._create_unverified_context()

def page(name):
    with urllib.request.urlopen(base + name + '.html', context=context, timeout=40) as response:
        tree = tree_class()
        tree.feed(response.read().decode('utf-8', errors='replace'))
    return next(node for node in tree.root.find('td') if 'pagetext' in node.attrs.get('class', ''))

data = {}
for name in ['collaboration', 'mous', 'internship', 'publication', 'research_projects', 'research_achievements']:
    doc = page(name)
    data[name] = [[item.text() for item in group.find('li') if item.text()] for group in doc.find('ul')]
    if not any(data[name]):
        data[name] = [[item.text() for item in group.find('li') if item.text()] for group in doc.find('ol')]

def tables(name):
    result = []
    for table in page(name).find('table'):
        rows = [[cell.text() for cell in row.find('td')] for row in table.find('tr')]
        if rows and len(rows[0]) >= 3:
            result.append([row for row in rows[1:] if len(row) == len(rows[0]) and row[0]])
    return result

data['projects'] = tables('project')
data['courses'] = tables('degree_programs')
(root / 'src/data/nifsatRecords.json').write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print({key: [len(group) for group in groups] for key, groups in data.items()})
