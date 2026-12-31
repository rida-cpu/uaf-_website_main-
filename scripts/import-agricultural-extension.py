"""Refresh the public UAF Institute of Agricultural Extension, Education and Rural Development directory."""
import json, re, runpy
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urljoin
from urllib.request import Request, urlopen

root = Path(__file__).resolve().parents[1]
helpers = runpy.run_path(str(root / 'scripts/import-registrar-profiles.py'))
url = 'https://web.uaf.edu.pk/FacultyProfile/Department?id=39'
with urlopen(Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=40) as response:
    html = response.read().decode('utf-8', errors='replace')
tree = helpers['Tree']()
tree.feed(html)
entries = {}
for anchor in tree.root.find('a'):
    match = re.search(r'/FacultyProfile/Profile/(\d+)', anchor.attrs.get('href', ''))
    if match:
        image = next((urljoin(url, img.attrs['src']) for img in anchor.find('img') if img.attrs.get('src')), '')
        entries.setdefault(match.group(1), (anchor.text(), image))

def load(entry):
    id_, (fallback_name, image) = entry
    try:
        detail = helpers['fetch_profile'](int(id_), include_identity=True)
    except Exception as exc:
        print('Profile', id_, exc)
        match = re.match(r'^(.*?)\s+(Director / Professor|Director / Associate Professor|Director|Associate Professor|Assistant Professor|Professor|Lecturer|Office Assistant|Senior Clerk|Junior Clerk)\s*(.*)$', fallback_name)
        detail = {'name': match.group(1), 'designation': match.group(2)} if match else {'name': fallback_name}
        if match:
            tail = match.group(3)
            email = re.search(r'[\w.+-]+@[\w.-]+', tail)
            if email: detail['email'] = email.group(0)
            phone = re.search(r'\+?[\d -]+(?:Ext\.\s*\d+)?', tail)
            if phone: detail['phone'] = phone.group(0).strip()
    email = detail.get('email', '')
    if '_' in email: detail['email'] = ''
    return {**detail, 'id': id_, 'image': image}

with ThreadPoolExecutor(max_workers=6) as executor:
    members = list(executor.map(load, entries.items()))
if not members: raise ValueError('No profiles found')
(root / 'src/data/agriExtensionFaculty.json').write_text(json.dumps(members, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print('Imported', len(members), 'profiles')

