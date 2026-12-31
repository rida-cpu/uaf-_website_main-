"""Refresh the public UAF Institute of Physiology and Pharmacology directory."""
import json, re, runpy
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urljoin
from urllib.request import Request, urlopen

root = Path(__file__).resolve().parents[1]
helpers = runpy.run_path(str(root / 'scripts/import-registrar-profiles.py'))
url = 'https://web.uaf.edu.pk/FacultyProfile/Department?id=19'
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

# The directory's Staff Particulars also lists these two profiles. The department
# endpoint currently omits them and their profile endpoints may return HTTP 500.
directory_entries = [{'id': '421', 'name': 'Dr. Muhammad Naeem Faisal', 'designation': 'Associate Professor', 'education': 'Post-Doc', 'address': 'Institute of Physiology and Pharmacology, Faculty of Veterinary Science, UAF', 'phone': '+92419200161 - Ext. 3153', 'email': 'm.naeem.faisal@uaf.edu.pk', 'hecApprovedSupervisor': 'Yes', 'image': 'https://web.uaf.edu.pk/UploadFiles/StaffPic/ad937472-078e-494f-ab57-50cb33a23785.JPG'}, {'id': '420', 'name': 'Dr. Shamshad Ul Hassan', 'designation': 'Assistant Professor', 'education': 'Ph.D.', 'specialization': 'Immunology, Parasitology, Bioinformatics, Endocrinology, Next-Generation Sequencing', 'researchAreas': 'Sustainable solutions in Animal Health and Production', 'address': 'Institute of Physiology and Pharmacology, Faculty of Veterinary Science, UAF', 'phone': '+92419200161 - Ext. 3119', 'email': 'drshamshad.kalyar@uaf.edu.pk', 'hecApprovedSupervisor': 'No', 'image': 'https://web.uaf.edu.pk/UploadFiles/StaffPic/a3c9c793-8b29-4454-ac38-a49d64586140.JPG'}]
with ThreadPoolExecutor(max_workers=6) as executor:
    members = list(executor.map(load, entries.items()))
if not members: raise ValueError('No profiles found')
for entry in directory_entries:
    if not any(member['id'] == entry['id'] for member in members):
        members.append(entry)
(root / 'src/data/physiologyFaculty.json').write_text(json.dumps(members, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print('Imported', len(members), 'profiles')

