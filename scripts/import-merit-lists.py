"""Import the public UAF merit archive. Pass an HTML file or fetch the archive."""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import urlopen

SOURCE = 'https://web.uaf.edu.pk/Downloads/MeritListsView'


class MeritTable(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_table = False
        self.in_cell = False
        self.row = None
        self.rows = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'table' and attrs.get('id') == 'downloadsTable':
            self.in_table = True
        if not self.in_table:
            return
        if tag == 'tr':
            self.row = {'cells': [], 'url': ''}
        elif tag == 'td' and self.row is not None:
            self.in_cell = True
            self.row['cells'].append('')
        elif tag == 'a' and self.row is not None:
            url = urljoin(SOURCE, attrs.get('href', ''))
            parsed = urlparse(url)
            if parsed.hostname == 'web.uaf.edu.pk' and parsed.path.lower().endswith('.pdf'):
                self.row['url'] = url

    def handle_data(self, data):
        if self.in_cell and self.row is not None:
            self.row['cells'][-1] += data

    def handle_endtag(self, tag):
        if not self.in_table:
            return
        if tag == 'td':
            self.in_cell = False
        elif tag == 'tr' and self.row is not None:
            cells = [re.sub(r'\s+', ' ', c).strip() for c in self.row['cells']]
            if len(cells) >= 5 and self.row['url']:
                self.rows.append(dict(zip(('number', 'title', 'description', 'campus', 'degree'), cells[:5])) | {'url': self.row['url']})
            self.row = None
        elif tag == 'table':
            self.in_table = False


if __name__ == '__main__':
    html = Path(sys.argv[1]).read_text(encoding='utf-8-sig') if len(sys.argv) > 1 else urlopen(SOURCE).read().decode('utf-8')
    parser = MeritTable()
    parser.feed(html)
    output = Path(__file__).resolve().parents[1] / 'src/data/undergraduateMeritLists.json'
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(parser.rows, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'Imported {len(parser.rows)} PDF records into {output}')
