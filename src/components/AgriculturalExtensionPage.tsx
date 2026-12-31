'use client';

import React, { useState } from 'react';
import { ArrowRight, Download, FileText, Search, UserRound } from 'lucide-react';
import { DirectoryPersonProfile, type DirectoryProfile } from './DirectoryPersonProfile';
import { getPageSection, sectionPagePath } from '../lib/routePaths';
import { useManagedFacultyDirectory } from '../services/facultyDirectory';

type Member = DirectoryProfile & { id: string };
const link = (section: string) => sectionPagePath('agricultural-extension', section);
const tabs = [
  ['faculty-home', 'Faculty Home'], ['overview', 'Overview'], ['director', 'The Director'],
  ['faculty-staff', 'Faculty and Staff'], ['course-contents', 'Course Contents'],
];
const documents = [
  ['M.Phil. Education Eligibility Criteria', 'M.Phil Education Eligibility Criteria.docx', 'DOCX'],
  ['B.Ed. & B.Ed. (Hons.) Eligibility Criteria', 'B.Ed. & B.Ed. (Hons.) Eligiblity Criteria.docx', 'DOCX'],
  ['Eligibility Criteria', 'Elegibility_Criteria.pdf', 'PDF'],
  ['M.Ed. Rules & Regulations', 'Rules_&_Regulations_of_M.Ed.pdf', 'PDF'],
];
const documentBase = 'https://web.uaf.edu.pk/Contents/faculties/social_sci/insts/agri_ext/files/';
const undergraduate = ['B.Sc. (Hons.) Agricultural Sciences — Agricultural Extension', 'Associate Degree in Education (ADE)', 'B.Ed.'];
const postgraduate = ['M.Ed.', 'M.Phil. Education', 'M.Sc. (Hons.) Rural Development', 'M.Sc. (Hons.) Agricultural Extension', 'Ph.D. Agricultural Extension'];
const interests = ['Agricultural and cyber extension', 'Rural development', 'Natural resource management', 'Food security, social exclusion and rural livelihoods', 'Impact assessment and evaluation'];

function MemberCard({ person }: { person: Member }) {
  const [failed, setFailed] = useState(false);
  return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex h-44 items-center justify-center overflow-hidden rounded-xl bg-[#e8edf4]">{person.image && !failed ? <img src={person.image} alt={person.name} onError={() => setFailed(true)} className="h-full w-full object-contain" /> : <UserRound className="h-14 w-14 text-[#173879]/40" />}</div>
    <h3 className="mt-4 text-lg font-bold text-[#173879]">{person.name}</h3><p className="text-sm text-slate-600">{person.designation}</p>
    <a href={link('faculty-staff') + '?member=' + person.id} className="mt-4 inline-flex items-center gap-2 font-semibold text-[#173879] hover:underline">View profile <ArrowRight className="h-4 w-4" /></a>
  </article>;
}

export function AgriculturalExtensionPage() {
  const members = useManagedFacultyDirectory('soc-iaeerd');
  const params = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search);
  const requestedSection = getPageSection('agricultural-extension');
  const section = tabs.some(([id]) => id === requestedSection) ? requestedSection : 'overview';
  const [search, setSearch] = useState('');
  const selected = section === 'faculty-staff' ? members.find(p => p.id === params.get('member')) : undefined;
  const director = members[0];
  if (selected) return <DirectoryPersonProfile person={selected} backHref={link('faculty-staff')} directoryName="Institute Faculty and Staff" />;
  const matches = members.filter(p => (p.name + ' ' + (p.designation || '') + ' ' + (p.specialization || '')).toLowerCase().includes(search.toLowerCase()));
  return <main className="min-h-screen bg-[#f1f3f5] text-[#10263a]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-[#c99738] bg-[#071b2d] sm:min-h-[430px]">
      <img src="/faculty-horticulture-soil-building.jpg" alt="Institute of Agricultural Extension and Rural Development building" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/35 via-[#071b2d]/20 to-[#071b2d]/10" />
      <div className="relative mx-auto w-full max-w-[1800px] px-6 py-20 text-white sm:px-12">
        <span className="inline-flex rounded-full border border-white/25 bg-[#071b2d]/60 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#f8bb37]">Faculty of Social Sciences</span>
        <h1 className="mt-6 max-w-5xl font-serif-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Institute of <em className="text-[#f5b52e]">Agricultural Extension, Education & Rural Development</em></h1>
        <p className="mt-5 max-w-3xl text-base leading-8 sm:text-xl">Education, research and outreach in agricultural extension and rural development.</p>
      </div>
    </section>
    <nav aria-label="Institute navigation" className="relative z-10 mx-auto -mt-7 flex w-fit max-w-[96%] flex-wrap justify-center gap-1 rounded-[28px] border border-[#c99738] bg-[#0b2030] p-2 shadow-xl">
      {tabs.map(([id, label]) => <a key={id} href={id === 'faculty-home' ? '/?page=faculty:fac-social:overview' : link(id)} aria-current={section === id ? 'page' : undefined} className={`rounded-full px-4 py-3 text-sm font-semibold text-white ${section === id ? 'bg-[#203f87] ring-1 ring-[#527ac2]' : 'hover:bg-white/10'}`}>{label}</a>)}
    </nav>
    <div className="mx-auto max-w-[1600px] px-5 pb-14 pt-9 sm:px-10">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66d12]">IAEERD</p>
      <h2 className="mb-6 mt-2 text-3xl font-bold text-[#173879] sm:text-4xl">{tabs.find(([id]) => id === section)?.[1] || 'Overview'}</h2>
      {section === 'overview' && <div className="space-y-6">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h3 className="text-xl font-bold text-[#173879]">Institute history</h3>
          <p className="mt-3 text-justify leading-8">The Department of Agricultural Extension was established in 1962. In 2012, it joined the Department of Agricultural Education and the Agricultural Information Center to form the institute.</p>
          <p className="mt-3 text-justify leading-8">The institute delivers undergraduate and postgraduate education, supports doctoral research and helps manage the University’s distance education programmes.</p>
        </article>
        <div className="grid gap-4 md:grid-cols-2">
          {[['Undergraduate programmes', undergraduate], ['Postgraduate programmes', postgraduate]].map(([title, items]) => <article key={title as string} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-xl font-bold text-[#173879]">{title}</h3><ul className="mt-3 list-disc space-y-2 pl-5">{(items as string[]).map(item => <li key={item}>{item}</li>)}</ul></article>)}
        </div>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-xl font-bold text-[#173879]">Research and in-service training</h3><p className="mt-3 text-justify leading-8">Research covers food security, mobile applications, gender empowerment, communication, rural development and cyber extension. In-service training serves government and non-government personnel, including Army nominees, banks, NGOs and agricultural development agencies.</p></article>
      </div>}
      {section === 'director' && director && <div className="space-y-6">
        <div className="max-w-sm"><MemberCard person={{ ...director, designation: 'Director / Professor' }} /></div>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-xl font-bold text-[#173879]">Areas of expertise</h3><ul className="mt-3 list-disc space-y-2 pl-5">{interests.map(item => <li key={item}>{item}</li>)}</ul>
          <div className="mt-5 space-y-2"><p><strong>Office</strong> +92 41 9200186, 9201052, 9201075, 9200161–9 / Ext. 3400, 3401</p><a className="block font-semibold text-[#173879] hover:underline" href="mailto:bshahbaz@uaf.edu.pk">bshahbaz@uaf.edu.pk</a></div>
        </article>
      </div>}
      {section === 'faculty-staff' && <>
        <label className="mb-5 flex max-w-xl items-center gap-3 rounded-xl border border-slate-300 bg-white px-4"><Search className="h-5 w-5 text-[#173879]" /><input aria-label="Search faculty" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or specialization" className="w-full py-3 outline-none" /></label>
        <p className="mb-4 text-sm text-slate-600">{matches.length} members</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{matches.map(p => <MemberCard key={p.id} person={p} />)}</div>
      </>}
      {section === 'course-contents' && <div className="grid gap-4 md:grid-cols-2">{documents.map(([title, file, type]) => <article key={title} className="flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <FileText className="h-6 w-6 text-[#173879]" /><h3 className="mt-4 text-lg font-bold text-[#173879]">{title}</h3><p className="mt-1 text-sm text-slate-500">{type} document</p>
        <a href={documentBase + encodeURIComponent(file).replace(/%26/g, '&')} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-blue-200 px-4 py-2 font-semibold text-[#173879] hover:bg-blue-50"><Download className="h-4 w-4" /> Open document</a>
      </article>)}</div>}
    </div>
  </main>;
}
