'use client';

import React, { useState } from 'react';
import { ArrowRight, BookOpen, GraduationCap, Search, UserRound } from 'lucide-react';
import courses from '../data/resourceEconomicsCourses.json';
import { DirectoryPersonProfile, type DirectoryProfile } from './DirectoryPersonProfile';
import { getPageSection, sectionPagePath } from '../lib/routePaths';
import { useManagedFacultyDirectory } from '../services/facultyDirectory';

type Member = DirectoryProfile & { id: string };
const link = (section: string) => sectionPagePath('agricultural-resource-economics', section);
const tabs = [
  ['faculty-home', 'Faculty Home'], ['overview', 'Overview'], ['director', 'Director'],
  ['objectives', 'Objectives'], ['educational-programs', 'Educational Programs'], ['faculty-staff', 'Faculty and Staff'],
];
const programmes = [
  ['Undergraduate', ['B.Sc. (Hons.) Agricultural and Resource Economics']],
  ['Master’s', ['M.Sc. (Hons.) Agricultural Economics', 'M.Sc. (Hons.) Development Economics', 'M.Sc. (Hons.) Environmental and Resource Economics', 'M.Sc. Economics', 'M.Phil. Economics']],
  ['Doctoral', ['Ph.D. Agricultural Economics', 'Ph.D. Development Economics', 'Ph.D. Environmental and Resource Economics', 'Ph.D. Economics']],
];
const requirements = [
  ['B.Sc. (Hons.) Agricultural and Resource Economics', 'Intermediate Pre-Medical with 50% marks or Intermediate Pre-Agriculture with a 2.50/4.00 CGPA.', '8–12 semesters'],
  ['M.Sc. (Hons.) Agricultural Economics', 'Agriculture, Agricultural Economics, Agricultural and Resource Economics, Agricultural Engineering, Animal Husbandry or Veterinary Medicine. Deficiency courses may be assigned. The listed criteria include 2.50/4.00 CGPA, at least second division and Punjab domicile.', '4–6 semesters'],
  ['M.Sc. (Hons.) Environmental and Resource Economics', 'B.Sc. (Hons.) Agricultural Economics or Agricultural and Resource Economics, with 2.50/4.00 CGPA, at least second division and Punjab domicile.', '4–6 semesters'],
  ['M.Sc. (Hons.) Development Economics', 'B.Sc. (Hons.) Agricultural Economics or Agricultural and Resource Economics, with 2.50/4.00 CGPA, at least second division and Punjab domicile.', '4–6 semesters'],
  ['M.Sc. Economics · Weekend', 'Two-year B.A./B.Sc. with Economics as an elective or B.Com. The listed criteria include 2.50/4.00 CGPA, second division with 45% marks and Punjab domicile.', '4–6 semesters'],
  ['M.Phil. Economics · Evening', 'A master’s in Economics, a four-year economics degree, Agricultural and Resource Economics, Agricultural Marketing and Agribusiness, or a related field. The listed criteria include 2.50/4.00 CGPA, second division with 45% marks and Punjab domicile.', '4–6 semesters'],
  ['Ph.D. programmes', 'A relevant M.Sc. (Hons.), M.Phil. or equivalent qualification accepted by the Board of Studies. Deficiency courses may be required. The listed criteria include 3.00/4.00 CGPA, first division and Punjab domicile.', '4–10 semesters'],
];

function MemberCard({ person }: { person: Member }) {
  const [failed, setFailed] = useState(false);
  return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex h-44 items-center justify-center overflow-hidden rounded-xl bg-[#e8edf4]">{person.image && !failed ? <img src={person.image} alt={person.name} onError={() => setFailed(true)} className="h-full w-full object-contain" /> : <UserRound className="h-14 w-14 text-[#173879]/40" />}</div>
    <h3 className="mt-4 text-lg font-bold text-[#173879]">{person.name}</h3><p className="text-sm text-slate-600">{person.designation}</p>
    {person.specialization && <p className="mt-2 text-sm text-slate-600">{person.specialization}</p>}
    <a href={link('faculty-staff') + '?member=' + person.id} className="mt-4 inline-flex items-center gap-2 font-semibold text-[#173879] hover:underline">View profile <ArrowRight className="h-4 w-4" /></a>
  </article>;
}
function CourseContent() {
  const [group, setGroup] = useState(0);
  const [query, setQuery] = useState('');
  const rows = courses[group].courses.filter(c => (c.code + ' ' + c.title).toLowerCase().includes(query.toLowerCase()));
  return <div className="space-y-6">
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-[#173879]">Admission requirements</h3>
      <div className="mt-4 divide-y divide-slate-200">{requirements.map(([title, description, duration]) => <details key={title} className="py-3"><summary className="cursor-pointer font-semibold text-[#173879]">{title}</summary><p className="mt-2 pl-4 leading-7">{description}</p><p className="mt-1 pl-4 text-sm font-semibold text-slate-600">{duration}</p></details>)}</div>
    </section>
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-[#173879]">Course lists</h3>
      <label className="mt-4 block text-sm font-semibold">Course group<select value={group} onChange={e => { setGroup(Number(e.target.value)); setQuery(''); }} className="mt-2 block w-full rounded-xl border border-slate-300 bg-white p-3">{courses.map((g, i) => <option key={g.name} value={i}>{g.name}</option>)}</select></label>
      <label className="mt-4 flex items-center gap-3 rounded-xl border border-slate-300 px-4"><Search className="h-5 w-5 text-[#173879]" /><input aria-label="Search courses" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search course code or title" className="w-full py-3 outline-none" /></label>
      <div className="mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-[#edf2f8] text-[#173879]"><tr>{['Course No.', 'Title', 'Credit hours', 'Type'].map(h => <th key={h} className="p-3">{h}</th>)}</tr></thead><tbody>{rows.map((c, i) => <tr key={i} className="border-b border-slate-100"><td className="whitespace-nowrap p-3 font-semibold">{c.code}</td><td className="p-3">{c.title}</td><td className="p-3">{c.credits}</td><td className="p-3">{c.type}</td></tr>)}</tbody></table></div>
      {!rows.length && <p className="mt-4">No matching courses.</p>}
    </section>
  </div>;
}

export function ResourceEconomicsPage() {
  const members = useManagedFacultyDirectory('soc-iare');
  const params = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search);
  const requestedSection = getPageSection('agricultural-resource-economics');
  const section = tabs.some(([id]) => id === requestedSection) ? requestedSection : 'overview';
  const [search, setSearch] = useState('');
  const selected = section === 'faculty-staff' ? members.find(p => p.id === params.get('member')) : undefined;
  const director = members[0];
  const matches = members.filter(p => [p.name, p.designation, p.specialization].join(' ').toLowerCase().includes(search.toLowerCase()));
  if (selected) return <DirectoryPersonProfile person={selected} backHref={link('faculty-staff')} directoryName="IARE Faculty and Staff" />;
  return <main className="min-h-screen bg-[#f1f3f5] text-[#10263a]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-[#c99738] bg-[#071b2d] sm:min-h-[430px]">
      <img src="/faculty-horticulture-soil-building.jpg" alt="Institute of Agricultural and Resource Economics building" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/35 via-[#071b2d]/20 to-[#071b2d]/10" />
      <div className="relative mx-auto w-full max-w-[1800px] px-6 py-20 text-white sm:px-12">
        <span className="inline-flex rounded-full border border-white/25 bg-[#071b2d]/60 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#f8bb37]">Faculty of Social Sciences</span>
        <h1 className="mt-6 max-w-5xl font-serif-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Institute of <em className="text-[#f5b52e]">Agricultural and Resource Economics</em></h1>
        <p className="mt-5 max-w-3xl text-base leading-8 sm:text-xl">Education, research and policy analysis in agricultural, development and environmental economics.</p>
      </div>
    </section>
    <nav aria-label="Institute navigation" className="relative z-10 mx-auto -mt-7 flex w-fit max-w-[96%] flex-wrap justify-center gap-1 rounded-[28px] border border-[#c99738] bg-[#0b2030] p-2 shadow-xl">
      {tabs.map(([id, label]) => <a key={id} href={id === 'faculty-home' ? '/?page=faculty:fac-social:overview' : link(id)} aria-current={section === id ? 'page' : undefined} className={`rounded-full px-4 py-3 text-sm font-semibold text-white ${section === id ? 'bg-[#203f87] ring-1 ring-[#527ac2]' : 'hover:bg-white/10'}`}>{label}</a>)}
    </nav>
    <div className="mx-auto max-w-[1600px] px-5 pb-14 pt-9 sm:px-10">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66d12]">IARE</p>
      <h2 className="mb-6 mt-2 text-3xl font-bold text-[#173879] sm:text-4xl">{tabs.find(([id]) => id === section)?.[1]}</h2>
      {section === 'overview' && <div className="space-y-6">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"><h3 className="text-xl font-bold text-[#173879]">Institute history</h3>
          <p className="mt-3 text-justify leading-8">Established in 2012, the institute brought together Agricultural Economics, Development Economics, and Environmental and Resource Economics. Its teaching and research span undergraduate, postgraduate and doctoral study.</p>
          <p className="mt-3 text-justify leading-8">Research partnerships have included HEC, the Government of Pakistan, ADB, the World Bank, ILRI, JICA, IFPRI and USAID. The institute also supports outreach and guidance for farmers and the public.</p>
        </article>
        <div className="grid gap-4 md:grid-cols-3">{programmes.map(([title, items]) => <article key={title as string} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="flex items-center gap-2 text-lg font-bold text-[#173879]"><GraduationCap className="h-5 w-5" />{title}</h3><ul className="mt-3 list-disc space-y-2 pl-5">{(items as string[]).map(i => <li key={i}>{i}</li>)}</ul></article>)}</div>
        <a href={link('educational-programs')} className="inline-flex items-center gap-2 font-bold text-[#173879] hover:underline">Explore educational programs <ArrowRight className="h-4 w-4" /></a>
      </div>}
      {section === 'director' && director && <div className="grid gap-6 lg:grid-cols-[minmax(240px,1fr)_2fr]"><MemberCard person={{ ...director, designation: 'Director / Professor' }} />
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"><h3 className="text-2xl font-bold text-[#173879]">{director.name}</h3><p className="mt-2 font-semibold">Director / Professor</p>
          {director.specialization && <p className="mt-4 leading-7"><strong>Specialization</strong> {director.specialization}</p>}
          {director.researchAreas && <p className="mt-3 leading-7"><strong>Research areas</strong> {director.researchAreas}</p>}
          {director.email && <a href={'mailto:' + director.email} className="mt-4 block font-semibold text-[#173879] hover:underline">{director.email}</a>}
          {director.phone && <p className="mt-2">{director.phone}</p>}
        </article></div>}
      {section === 'objectives' && <div className="grid gap-4 md:grid-cols-2">{[
        ['Vision', 'Keep curricula and research responsive to change, generate knowledge and develop skilled professionals in agricultural and resource economics.'],
        ['Mission', 'Educate professionals who can support economic development and use problem-focused research to inform policy choices for decision-makers and stakeholders.'],
      ].map(([title, text]) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-xl font-bold text-[#173879]">{title}</h3><p className="mt-3 text-justify leading-8">{text}</p></article>)}</div>}
      {section === 'educational-programs' && <CourseContent />}
      {section === 'faculty-staff' && <>
        <label className="mb-5 flex max-w-xl items-center gap-3 rounded-xl border border-slate-300 bg-white px-4"><Search className="h-5 w-5 text-[#173879]" /><input aria-label="Search faculty" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or specialization" className="w-full py-3 outline-none" /></label>
        <p className="mb-4 text-sm text-slate-600">{matches.length} members</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{matches.map(p => <MemberCard key={p.id} person={p} />)}</div>
      </>}
    </div>
  </main>;
}
