"""Import public UAF Human Resource Directorate directory and member details."""
import json
import runpy
import re
from pathlib import Path
from urllib.parse import urljoin
from urllib.request import Request, urlopen

root = Path(__file__).resolve().parents[1]
helpers = runpy.run_path(str(root / 'scripts/import-registrar-profiles.py'))
url = 'https://web.uaf.edu.pk/FacultyProfile/Department?id=44'
with urlopen(Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=40) as response:
    html = response.read().decode('utf-8', errors='replace')
tree = helpers['Tree']()
tree.feed(html)
members = []
for anchor in tree.root.find('a'):
    match = re.search(r'/FacultyProfile/Profile/(\d+)', anchor.attrs.get('href', ''))
    if not match:
        continue
    profile_id = int(match.group(1))
    detail = helpers['fetch_profile'](profile_id, include_identity=True)
    name = detail.pop('name')
    designation = detail.pop('designation')
    image = next((urljoin(url, img.attrs['src']) for img in anchor.find('img') if img.attrs.get('src')), '')
    detail['email'] = detail.get('email', '') if '_' not in detail.get('email', '') else ''
    members.append({**detail, 'id': str(profile_id), 'name': name, 'designation': designation, 'image': image})
if not members:
    raise ValueError('No directory members found')
members[0]['designation'] = 'Deputy Registrar / Director'
members[0]['biography'] = 'UAF lists Mr. Tassduq Shabaz in the Directorate of Human Resource as Deputy Registrar / Director.'
for member in members[1:]:
    if not member.get('email') and member.get('secondaryEmail'):
        member['email'] = member.pop('secondaryEmail')
office = {'leader': members[0], 'staff': members[1:], 'phone': '+92 41 9201855',
          'address': 'University of Agriculture, Agriculture University Road, Faisalabad, Pakistan 38000',
          'hours': 'Monday to Friday, 8:00 AM to 4:00 PM'}
(root / 'src/data/humanResourceOffice.json').write_text(json.dumps(office, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
print('Imported', len(members), 'profiles')
