from pathlib import Path
import json
import runpy
from urllib.parse import urljoin
from urllib.request import urlopen
root=Path(__file__).resolve().parents[1]
helpers=runpy.run_path(str(root/'scripts/import-registrar-profiles.py'))
specs=[
 (397,'shafia-tehseen-gul','Director Academics & Teaching Resource Centre','Director appointment announced by UAF in May 2025. Her academic appointment is Associate Professor in the Department of Pathology.','Epidemiology of zoonotic diseases.'),
 (160,'rao-sabir-sattar','Additional Director Academics','UAF reported his role as Additional Director Academics in its coverage of an administrative training event. His academic appointment is Assistant Professor at the Institute of Agricultural Extension, Education and Rural Development.',None)
]
members=[]
for pid,slug,role,bio,research in specs:
 data=helpers['fetch_profile'](pid,include_identity=True)
 name=data.pop('name')
 data.pop('designation',None)
 url=f'https://web.uaf.edu.pk/FacultyProfile/Profile/{pid}'
 tree=helpers['Tree']()
 tree.feed(urlopen(url,timeout=40).read().decode('utf8'))
 image=next((urljoin(url,i.attrs['src']) for i in tree.root.find('img') if 'StaffPic/' in i.attrs.get('src','')),'')
 data.pop('researchAreas',None)
 if research:data['researchAreas']=research
 members.append({**data,'id':slug,'name':name,'designation':role,'image':image,'biography':bio})
office={'leader':members[0],'staff':members[1:],'phone':'+92 41 9200161-70','address':'University of Agriculture, Agriculture University Road, Faisalabad, Pakistan 38000','hours':'Monday to Friday, 8:00 AM to 4:00 PM'}
(root/'src/data/academicsOffice.json').write_text(json.dumps(office,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
