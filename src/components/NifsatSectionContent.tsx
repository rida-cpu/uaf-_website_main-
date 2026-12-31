'use client';

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import records from '../data/nifsatRecords.json';

type Entry = [string, string];
const sections: Entry[] = [
  ['Nutrition & Food Safety', 'Nutrition planning for vulnerable groups, food quality assurance and the nutritional value of foods.'],
  ['Grain Science & Technology', 'Cereal and pulse quality, grain chemistry, product diversification and technical support for milling and baking.'],
  ['Dairy & Meat Technology', 'Dairy, meat, poultry and fish product quality, preservation and hygienic processing.'],
  ['Fruits & Vegetables Technology', 'Postharvest handling, storage, processing and useful products from fruit and vegetable residues.'],
  ['Oil & Sugar Technology', 'Edible oils, specialty fats, sugar production and the use of industrial by-products.'],
  ['Food Microbiology & Biotechnology', 'Food quality, spoilage, safety and biotechnology in food production.'],
  ['Food Technology Transfer Center', 'Established with support from Agrocampus Rennes, France. Its units cover milk, meat, fruit and vegetables, fats and edible oils, and cereals and baking.'],
];
const objectives: Entry[] = [
  ['Vision', 'Build a nationally and internationally competitive food science institution that advances food security, safety, quality and nutrition.'],
  ['Mission', 'Provide undergraduate and graduate education and develop approaches to food security, food safety and human nutrition.'],
  ['Professional education', 'Prepare graduates to address emerging challenges in food science and human nutrition.'],
  ['Postharvest value', 'Support affordable handling, processing and storage approaches that reduce losses and add value to agricultural produce.'],
  ['Industry services', 'Provide technical information, training and services to food businesses and other stakeholders.'],
  ['Partnerships', 'Strengthen links among universities, research organizations, industry and consumers, including international partners.'],
  ['Public nutrition', 'Support improved nutrition for vulnerable groups.'],
  ['Future priorities', 'Develop capacity in nutrition and dairy technology, food packaging, food services, hospitality and postharvest technology.'],
];
const careers: Entry[] = [
  ['Food Technologist', 'Food product development and quality in manufacturing.'],
  ['Quality Assurance / Control Specialist', 'Product quality and compliance with standards.'],
  ['Research and Development Scientist', 'Food product, ingredient and process research.'],
  ['Food Safety Specialist', 'Food safety programmes and regulatory compliance.'],
  ['Sensory Scientist', 'Assessment of sensory qualities for product development.'],
  ['Regulatory Affairs Specialist', 'Food regulations, labeling and regulatory communication.'],
  ['Food Supply Chain Manager', 'Food distribution, traceability and supply coordination.'],
  ['Clinical Dietitian / Nutritionist', 'Nutrition care in healthcare settings.'],
  ['Community Nutritionist', 'Community nutrition education and assessment.'],
  ['Sports Nutritionist', 'Nutrition support for athletes and sports teams.'],
  ['Corporate Wellness Coordinator', 'Workplace health and wellness programmes.'],
  ['Public Health Nutritionist', 'Population nutrition programmes and policy.'],
  ['Food Service Manager', 'Food service operations and quality.'],
];
const achievements = [
  'Local flour for pizza and doughnut products', 'Local pizza dough blends', 'Composite bread improvers',
  'Barley malt and bread quality', 'Pakistani wheat fingerprinting', 'Lower-calorie cakes and biscuits',
  'Protein-enriched flour for chapatis and cookies', 'Composite flour and nutritional quality',
  'Red palm oil shortening for cookies', 'Dairy starter cultures for yogurt and cheese',
  'Iron fortification for flour mills and small mills', 'Low-cost food processing technologies',
  'Extended mango ripening time', 'Citrus peel quality for export', 'Value-added products from corn cobs and citrus peel',
  'Flaxseed, soybean and beta-glucan in functional foods', 'Oil and products from rice industry by-products',
  'Green tea functional beverages', 'Textured vegetable protein', 'Omega-3 enriched eggs',
  'Floating fish feed', 'Mozzarella cheese', 'Flavored carbonated whey drinks',
  'Legume protein isolates for baked products', 'Nutrient-dense fruit bars for schoolchildren',
  'Antioxidant-rich meat research', 'Punjab prison food menus',
];
const courseLabels = [
  'B.Sc. (Hons.) Food Science & Technology', 'B.Sc. (Hons.) Human Nutrition & Dietetics',
  'B.Sc. Food Science and Nutrition', 'M.Sc. (Hons.) Dairy Technology',
  'M.Sc. (Hons.) / Ph.D. Food Technology', 'M.Sc. (Hons.) Food Safety & Quality Management',
  'M.Sc. (Hons.) Food Service Management', 'M.Sc. (Hons.) / Ph.D. Human Nutrition & Dietetics',
  'Postgraduate Diploma in Food Safety & Controls',
];

function Cards({ items }: { items: Entry[] }) {
  return <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{items.map(([title, description]) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-lg font-bold text-[#173879]">{title}</h3><p className="mt-3 text-justify leading-7">{description}</p></article>)}</div>;
}
function Groups({ groups, labels }: { groups: string[][]; labels: string[] }) {
  return <div className="space-y-6">{groups.map((items, index) => <section key={index} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <h3 className="mb-4 text-xl font-bold text-[#173879]">{labels[index] || 'Additional partners'}</h3>
    <ul className="grid gap-x-8 gap-y-2 md:grid-cols-2 xl:grid-cols-3">{items.map((item, i) => <li key={i} className="border-b border-slate-100 py-2">{item}</li>)}</ul>
  </section>)}</div>;
}
const admissionRequirements: Entry[] = [
  [courseLabels[0], 'F.Sc. Pre-Medical is listed. The programme spans eight semesters, with students taking general courses before selecting a major after semester four.'],
  [courseLabels[1], 'Punjab domicile and Intermediate Pre-Medical with at least 60% marks, an equivalent qualification, or UAF Intermediate Pre-Agriculture with a 2.50/4.00 CGPA. Evening seats are also listed for candidates from across Pakistan.'],
  [courseLabels[2], 'Serving Army Service Corps commissioned officers at Captain rank or above with a B.Sc. from an HEC-recognized university.'],
  ['M.Sc. (Hons.) Food Technology', 'Food Science & Technology, Agriculture with a Food Technology major, or Dairy Technology qualifications. Agricultural Engineering, Animal Sciences, Microbiology, Home Economics and Veterinary Medicine may require deficiency courses.'],
  [courseLabels[3], 'Dairy Technology, Dairy Science & Technology, Food Science & Technology or Agriculture with a Food Technology major. Other listed animal science, veterinary, engineering and home economics qualifications may require deficiency courses.'],
  [courseLabels[5], 'Food Science, Food Technology, Agriculture with a Food Technology major, Human Nutrition & Dietetics, Food Science & Nutrition or Home Economics with Food & Nutrition. Other listed dairy, animal science, microbiology, engineering, veterinary and PGD qualifications may require deficiency courses.'],
  [courseLabels[6], 'Food Science, Food Technology, Agriculture with a Food Technology major, Food Science & Nutrition, Human Nutrition & Dietetics or Home Economics with Food & Nutrition. Additional related science, engineering and PGD qualifications may require deficiency courses.'],
  ['M.Sc. (Hons.) Human Nutrition & Dietetics', 'Nutrition and Dietetics, Food Science & Nutrition, Food Sciences and Human Nutrition, or Home Economics with Food & Nutrition. Food Technology, dairy science, microbiology, veterinary medicine, Pharm.D. and MBBS are among the qualifications listed with possible deficiency courses.'],
  ['Ph.D. Food Technology', 'M.Sc. (Hons.), M.Phil. or equivalent in a relevant subject determined by the Board of Studies, with deficiency courses where required.'],
  ['Ph.D. Human Nutrition & Dietetics', 'A relevant M.Sc., M.S. or M.Phil. in nutrition, dietetics, food science and nutrition, or home economics with food and nutrition. Related food technology, dairy, food safety and food service degrees may require deficiency courses.'],
];

function Courses() {
  const [index, setIndex] = useState(0);
  const [query, setQuery] = useState('');
  const rows = records.courses[index].filter(row => row.join(' ').toLowerCase().includes(query.toLowerCase()));
  return <div className="space-y-5">
    <Cards items={[
      ['Degree programmes', 'Undergraduate and postgraduate study in food science, nutrition, dairy technology, food safety and food service management. Ph.D. study is listed in Food Technology and Human Nutrition & Dietetics.'],
      ['Diploma programmes', 'Postgraduate Diploma in Food Safety & Controls and Diploma in Meat Science & Technology. Six-month skills courses cover fruit preservation, food production, meat technology and processing, citrus processing, dairy technology, packaging and logistics.'],
      ['Short courses', 'Fruit and vegetable preservation and baking. Matriculation is the stated basic qualification.'],
      ['Admission requirements', 'Food Science & Technology lists F.Sc. Pre-Medical. Human Nutrition & Dietetics lists intermediate pre-medical with at least 60% or UAF pre-agriculture with a 2.50/4.00 CGPA. Food Science and Nutrition is for eligible serving Army officers.'],
    ]} />
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <h3 className="text-xl font-bold text-[#173879]">Admission requirements</h3>
      <div className="mt-4 divide-y divide-slate-200">{admissionRequirements.map(([title, description]) => <details key={title} className="py-3">
        <summary className="cursor-pointer font-semibold text-[#173879]">{title}</summary>
        <p className="mt-2 pl-4 text-justify leading-7">{description}</p>
      </details>)}</div>
    </section>
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <h3 className="text-xl font-bold text-[#173879]">Programme courses</h3>
      <label className="mt-4 block text-sm font-bold">Programme
        <select value={index} onChange={e => { setIndex(Number(e.target.value)); setQuery(''); }} className="mt-2 block w-full rounded-xl border border-slate-300 bg-white p-3 font-normal">{courseLabels.map((label, i) => <option key={label} value={i}>{label}</option>)}</select>
      </label>
      <label className="mt-4 flex items-center gap-3 rounded-xl border border-slate-300 px-4"><Search className="h-5 w-5 text-[#173879]" /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search course code or title" aria-label="Search courses" className="w-full py-3 outline-none" /></label>
      <div className="mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-[#edf2f8] text-[#173879]"><tr>{['Course No.', 'Title', 'Credit hours'].map(h => <th key={h} className="p-3">{h}</th>)}</tr></thead><tbody>{rows.map((row, i) => <tr key={i} className="border-b border-slate-100"><td className="whitespace-nowrap p-3 font-semibold">{row[0]}</td><td className="p-3">{row[1]}</td><td className="whitespace-nowrap p-3">{row[2]}</td></tr>)}</tbody></table></div>
      {!rows.length && <p className="py-4">No matching courses.</p>}
    </section>
  </div>;
}
function Projects() {
  const [status, setStatus] = useState(0);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(20);
  const rows = records.projects[status].filter(row => row.join(' ').toLowerCase().includes(query.toLowerCase()));
  return <div>
    <article className="mb-5 rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-bold text-[#173879]">Semi-commercial Food-Sale Project</h3><p className="mt-2 leading-7">Operating since 1995, the project provides practical student training and generates income for the University. A management committee oversees its operations.</p></article>
    <div className="flex flex-wrap gap-2">{['Ongoing projects', 'Completed projects'].map((s, i) => <button key={s} onClick={() => { setStatus(i); setLimit(20); }} className={`rounded-full px-4 py-2 font-semibold ${status === i ? 'bg-[#173879] text-white' : 'border border-slate-300 bg-white text-[#173879]'}`}>{s}</button>)}</div>
    <label className="my-4 flex max-w-xl items-center gap-3 rounded-xl border border-slate-300 bg-white px-4"><Search className="h-5 w-5 text-[#173879]" /><input aria-label="Search projects" value={query} onChange={e => { setQuery(e.target.value); setLimit(20); }} placeholder="Search title, sponsor or year" className="w-full py-3 outline-none" /></label>
    <p className="mb-4 text-sm text-slate-600">{rows.length} projects</p>
    <div className="grid gap-4 lg:grid-cols-2">{rows.slice(0, limit).map(row => <article key={row[0]} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-xs font-bold uppercase tracking-wider text-[#a66d12]">{row[5]}</p><h3 className="mt-2 font-bold text-[#173879]">{row[1]}</h3><dl className="mt-4 grid gap-2 text-sm sm:grid-cols-3"><div><dt className="font-bold">Funding agency</dt><dd>{row[3]}</dd></div><div><dt className="font-bold">PKR million</dt><dd>{row[2]}</dd></div><div><dt className="font-bold">Year</dt><dd>{row[4]}</dd></div></dl></article>)}</div>
    {!rows.length && <p>No matching projects.</p>}
    {limit < rows.length && <button onClick={() => setLimit(limit + 20)} className="mt-5 rounded-xl bg-[#173879] px-5 py-3 font-semibold text-white">Show more projects</button>}
  </div>;
}
function ResearchProjects() {
  return <div className="grid gap-4 lg:grid-cols-2">{records.research_projects.flat().map((item, i) => {
    const [title, sponsor] = item.split(/\s+Sponsored by\s+/i);
    return <article key={i} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-xs font-bold text-[#a66d12]">Project {i + 1}</p><h3 className="mt-2 font-bold text-[#173879]">{title}</h3>{sponsor && <p className="mt-3 text-sm"><strong>Sponsor</strong> {sponsor}</p>}</article>;
  })}</div>;
}
export function NifsatSectionContent({ section }: { section: string }) {
  switch (section) {
    case 'overview': return <div className="space-y-6">
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"><h3 className="text-xl font-bold text-[#173879]">Institute history</h3><p className="mt-3 text-justify leading-8">The Food Technology Section of the Punjab Agricultural College and Research Institute became a department in 1962, an institute in 2003 and a national institute in 2007. In 2014, the Faculty of Food, Nutrition and Home Sciences was established. Prof. Dr. Masood Sadiq Butt was its founding Dean.</p><p className="mt-3 text-justify leading-8">The institute combines degree education, research and industry engagement across six sections and the Food Technology Transfer Center.</p></article>
      <Cards items={sections} />
      <h3 className="text-2xl font-bold text-[#173879]">Institute strengths</h3>
      <Cards items={[
        ['Pakistan–Korea Nutrition Centre', 'Child and community nutrition, supported through the Pakistan–Korea collaboration.'],
        ['Food fortification', 'Contributions include the Punjab Food Fortification Strategy 2018 and work on flour fortification.'],
        ['Nutrition guidance', 'Contributions to nutrition curricula, school awareness materials, food composition and dietary guidance.'],
        ['Food regulation', 'Participation in the establishment of the Punjab Food Authority and revision of Punjab Food Regulations 2017.'],
        ['Industry engagement', 'Local flour development for food businesses, quality guidance for millers and food research projects.'],
        ['Outreach', 'The institute records five self-sustained outreach centres and participation in the SUN Academia & Research network.'],
      ]} />
    </div>;
    case 'director': return <Cards items={[
      ['Prof. Dr. Muhammad Issa Khan', 'Director General. Ph.D. in Food Technology from UAF, postdoctoral fellowship at Seoul National University and advanced training at the University of Illinois, Urbana-Champaign.'],
      ['Research and supervision', 'His profile records more than two decades of experience, supervision of 172 M.Sc. (Hons.) and 10 Ph.D. students, over 140 research articles, nine book chapters and three books.'],
      ['Areas of expertise', 'Functional foods and nutraceuticals, meat science and technology, and food fortification.'],
      ['Recognition and service', 'Two Pakistan Council for Science and Technology Research Productivity Awards. Professional service includes the Pakistan Society of Food Scientists & Technologists, Pakistan Nutrition and Dietetic Society and the Punjab Food Authority Board and Scientific Panel.'],
      ['Director General’s priorities', 'Expand work in public health nutrition, food safety and quality management, food service operations, halal foods and food systems, with academic and industry partners.'],
    ]} />;
    case 'objectives': return <Cards items={objectives} />;
    case 'sections': return <Cards items={sections} />;
    case 'program-courses': return <Courses />;
    case 'careers': return <Cards items={careers} />;
    case 'collaboration': return <Groups groups={records.collaboration} labels={['Government and public institutions', 'Research institutes', 'Hospitals', 'Trade and industry associations', 'Fast food chains', 'International hotels', 'Hotels', 'Food industries', 'Mills and producers', 'Food and allied industries', 'International universities and global partners']} />;
    case 'mou': return <Groups groups={records.mous} labels={['National & international linkages', 'Academic–industry linkages']} />;
    case 'internship': return <div className="space-y-5"><Cards items={[
      ['Duration', 'Three to four months of practical placement in food technology or human nutrition.'],
      ['Assessment', 'Comprehensive examination, external evaluation and oral examination.'],
    ]} /><Groups groups={records.internship} labels={['Food and allied industries', 'Mills and producers', 'Additional industry placements', 'Research institutes', 'Hospitals']} /></div>;
    case 'achievements':
    case 'research-achievements': return <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{achievements.map((title, i) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><span className="text-xs font-bold text-[#a66d12]">{String(i + 1).padStart(2, '0')}</span><h3 className="mt-2 font-bold text-[#173879]">{title}</h3></article>)}</div>
      {section === 'achievements' && <Cards items={[
        ['Pakistan–Korea Nutrition Centre', 'A three-year nutrition initiative for children and communities, supported by HEC and KOICA. The programme established six research chairs.'],
        ['Project leadership', 'Central Project Director Prof. Dr. Masood Sadiq Butt, Deputy Project Director Prof. Dr. Imran Pasha and Project Coordinator Mr. Irfan Abbas.'],
      ]} />}
    </div>;
    case 'laboratories': return <Cards items={[
      ...sections.slice(0, 6),
      ['Dairy Processing Hall', 'Dairy processing facilities supporting academic and industry engagement.'],
      ['Functional and Nutraceutical Food Lab', 'A facility associated with functional food and nutraceutical research.'],
      ['Clinical Nutrition Laboratory', 'Nutrition teaching and clinical nutrition activities.'],
      ['Food Technology Transfer Center', 'Milk, meat, fruit and vegetable, fats and edible oils, and cereal processing units.'],
    ]} />;
    case 'research-projects': return <ResearchProjects />;
    case 'development': return <Projects />;
    case 'publications': return <div className="space-y-5"><Cards items={[
      ['Research articles · 2014–2023', '1,046 articles in the institute’s record. International 838 · National 208.'],
    ]} /><Groups groups={records.publication} labels={['Books', 'Laboratory manuals']} /></div>;
    case 'society': return <Cards items={[
      ['Pakistan Society of Food Scientists & Technologists', 'Professional society connecting food scientists and technologists.'],
      ['Society of Food Scientists', 'Student society supporting extracurricular activities.'],
    ]} />;
    case 'student-society': return <Cards items={[['Society of Food Scientists', 'A student society established to organize and promote extracurricular activities.']]} />;
    case 'professional-society': return <Cards items={[['Pakistan Society of Food Scientists & Technologists', 'A professional association for food scientists and technologists. The institute’s faculty participate in its professional activities.']]} />;
    default: return <p className="rounded-2xl bg-white p-6">Select a section from the navigation to continue.</p>;
  }
}
