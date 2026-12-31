"""Refresh public Registrar Office profile fields from UAF's profile pages."""
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen

PROFILES = {
    'registrar': 448, 'feeza-saddique': 883, 'muhammad-sarfraz-hussain': 345,
    'asma-hameed': 872, 'muhammad-usman-ali': 349, 'muhammad-hassan': 820,
    'sarfraz-rizwan': 346, 'shafqat-nadeem': 344, 'ijaz-talib': 552, 'abdul-shakoor': 399,
}
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'}


class Node:
    def __init__(self, tag='', attrs=(), parent=None):
        self.tag, self.attrs, self.parent, self.children = tag, dict(attrs), parent, []

    def find(self, tag):
        for child in self.children:
            if isinstance(child, Node):
                if child.tag == tag:
                    yield child
                yield from child.find(tag)

    def text(self):
        return re.sub(r'\s+', ' ', ' '.join(c.text() if isinstance(c, Node) else c for c in self.children)).strip()


class Tree(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = self.current = Node()

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.current)
        self.current.children.append(node)
        if tag not in VOID:
            self.current = node

    def handle_endtag(self, tag):
        node = self.current
        while node.parent:
            if node.tag == tag:
                self.current = node.parent
                return
            node = node.parent

    def handle_data(self, data):
        self.current.children.append(data)


def fetch_profile(profile_id, include_identity=False):
    url = f'https://web.uaf.edu.pk/FacultyProfile/Profile/{profile_id}'
    with urlopen(Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=40) as response:
        html = response.read().decode('utf-8', errors='replace')
    tree = Tree()
    tree.feed(html)
    fields = {}
    publications = []
    for table in tree.root.find('table'):
        rows = list(table.find('tr'))
        if 'table-user-information' in table.attrs.get('class', ''):
            for row in rows:
                cells = list(row.find('td'))
                if len(cells) >= 2:
                    fields[cells[0].text().lower().rstrip(':')] = cells[1]
        elif rows:
            headers = [cell.text().lower() for cell in rows[0].find('th')]
            if 'title' in headers:
                for row in rows[1:]:
                    cells = list(row.find('td'))
                    if len(cells) != len(headers):
                        continue
                    values = dict(zip(headers, cells))
                    title = values['title'].text()
                    if not title:
                        continue
                    links = [a.attrs.get('href', '') for a in row.find('a')]
                    link = next((urljoin(url, link) for link in links if link.startswith(('https://', 'http://'))), '')
                    publications.append({'title': title, 'venue': next((values[k].text() for k in ('journals', 'conference', 'publisher') if k in values), ''), 'year': next((values[k].text() for k in ('pub. date', 'conf. date') if k in values), ''), 'url': link})
    if 'full name' not in fields:
        raise ValueError(f'No profile table for {profile_id}')
    mapping = {'qualification': 'education', 'specialization': 'specialization', 'research areas': 'researchAreas', 'address': 'address', 'phone (office)': 'phone', 'email (primary)': 'email', 'email (secondary)': 'secondaryEmail', 'hec approved supervisor': 'hecApprovedSupervisor', 'status': 'status'}
    result = {target: fields[key].text() for key, target in mapping.items() if key in fields and fields[key].text()}
    if include_identity:
        result['name'] = fields['full name'].text()
        result['designation'] = fields['designation'].text()
    links = []
    for anchor in tree.root.find('a'):
        match = re.search(r'https?://[^\s|]+', anchor.attrs.get('href', '').strip())
        href = match.group(0) if match else ''
        host = (urlparse(href).hostname or '').lower()
        label = next((name for domain, name in [('researchgate.net', 'ResearchGate'), ('orcid.org', 'ORCID'), ('scholar.google.com', 'Google Scholar'), ('linkedin.com', 'LinkedIn')] if host == domain or host.endswith('.' + domain)), '')
        if label and not any(item['url'] == href for item in links):
            links.append({'label': label, 'url': href})
    if links:
        result['links'] = links
    if publications:
        result['publications'] = publications
    if profile_id == 448:
        # Summarize the public biography in our own words.
        result['biography'] = ('Prof. Dr. Muhammad Sohail Sajid is a professor of parasitology. '
            'His UAF profile describes leadership of the Department of Parasitology and the Molecular Parasitology and One Health Lab. '
            'It also records research grants, postgraduate supervision, research publications and editorial work.')
        result['researchAreas'] = ('One Health epidemiology, arthropods and vector-borne disease, climate effects on disease ecology, '
            'surveillance and modeling of disease vectors, and molecular studies of associated pathogens.')
        result['academicExperience'] = ('The UAF profile records graduate teaching across parasitology, climate change, microbiology, '
            'zoology, epidemiology and public health. It also describes previous leadership of the One Health lab at USPCAS-AFS.')
        result['achievements'] = ('The published profile reports 10 research grants as principal or co-principal investigator, '
            'mentorship of more than 50 MPhil and 12 PhD scholars in supervisory or committee roles, and research productivity '
            'awards from 2010 to 2015. It lists research papers, a textbook, an edited book and editorial work with PJAS.')
    return result


if __name__ == '__main__':
    output = {}
    for member, profile_id in PROFILES.items():
        output[member] = fetch_profile(profile_id)
        print(member, {key: len(value) if isinstance(value, list) else len(value) for key, value in output[member].items()})
    target = Path(__file__).resolve().parents[1] / 'src/data/registrarProfileDetails.json'
    target.write_text(json.dumps(output, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
