'use client';

import React, { useState } from 'react';
import { FileText, Search, UserRound } from 'lucide-react';
import { DirectoryPersonProfile, type DirectoryProfile } from './DirectoryPersonProfile';
import { getPageSection, sectionPagePath } from '../lib/routePaths';
import { useManagedFacultyDirectory } from '../services/facultyDirectory';

type Member = DirectoryProfile & { id: string };
const link = (section: string) => sectionPagePath('business-management-sciences', section);
const tabs = [ ['faculty-home', 'Faculty Home'], ['overview', 'Overview'], ['director', 'The Director'], ['visiting', 'Visiting Faculty'], ['faculty-staff', 'Faculty and Staff'] ];
const schemeBase = 'https://web.uaf.edu.pk/Contents/faculties/social_sci/insts/bms/files/scheme%20of%20studies%20of%20ibms/';
const programs = [
  ['B.Sc. (Hons.) Agriculture — Marketing & Agribusiness', 'BSC (HONS) AGRI (MAB).pdf', 'Undergraduate'],
  ['Bachelor of Business Administration', 'BBA.pdf', 'Undergraduate · Marketing, Banking & Finance, HRM'],
  ['BBA Agribusiness', 'BBA (Agribusiness).pdf', 'Four-year joint degree with IBA Sukkur'],
  ['BS Commerce', 'BS (COMMERCE ) MORNING AND EVENING.pdf', 'Morning and evening'],
  ['MBA', 'MBA Evening (2 years).pdf', 'Two-year evening programme'],
  ['MBA Executive', 'MBA (Executive).pdf', 'Two-year weekend programme'],
  ['MS Management — Marketing', 'MS (Management) Marketing Specialization.pdf', 'Postgraduate'],
  ['MS Management — Finance', 'MS (Management) Finance Specialization.pdf', 'Postgraduate'],
  ['MS Management — Agribusiness', 'MS (Management) Agribusiness Specialization.pdf', 'Postgraduate'],
  ['Ph.D. Agribusiness', 'PH.D AGRIBUSINESS.pdf', 'Doctoral'],
];
function Portrait({ person }: { person: Member }) {
  const [failed, setFailed] = useState(false);
  return <div className="flex h-48 items-center justify-center overflow-hidden rounded-xl bg-[#e8edf4]">{person.image && !failed ? <img src={person.image} alt={person.name} onError={() => setFailed(true)} className="h-full w-full object-contain" /> : <UserRound className="h-16 w-16 text-[#173879]/40" />}</div>;
}
function MemberCard({ person }: { person: Member }) {
  return <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><Portrait person={person} />
    <h3 className="mt-4 text-lg font-bold text-[#173879]">{person.name}</h3><p className="mt-1 text-sm text-slate-600">{person.designation}</p>
    {person.specialization && <p className="mt-2 text-sm text-slate-600">{person.specialization}</p>}
    <a href={`${link('faculty-staff')}?member=${person.id}`} className="mt-4 inline-block font-semibold text-[#173879] hover:underline">View profile</a>
  </article>;
}
export function BusinessManagementPage() {
  const members = useManagedFacultyDirectory('soc-ibms');
  const params = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search);
  const requestedSection = getPageSection('business-management-sciences');
  const section = tabs.some(([id]) => id !== 'faculty-home' && id === requestedSection) ? requestedSection : 'overview';
  const selected = members.find(p => p.id === params.get('member'));
  const [search, setSearch] = useState('');
  const director = members[0];
  if (selected) return <DirectoryPersonProfile person={selected} backHref={link('faculty-staff')} directoryName="IBMS Faculty and Staff" />;
  const query = search.trim().toLowerCase();
  const staff = members.filter(p => `${p.name} ${p.designation} ${p.specialization || ''}`.toLowerCase().includes(query));
  return <main className="min-h-screen bg-[#f1f3f5] text-[#10263a]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-[#c99738] bg-[#071b2d] sm:min-h-[430px]">
      <img src="/faculty-horticulture-soil-building.jpg" alt="Institute of Business Management Sciences building" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/35 via-[#071b2d]/20 to-[#071b2d]/10" />
      <div className="relative mx-auto w-full max-w-[1800px] px-6 py-20 text-white sm:px-12">
        <span className="inline-flex rounded-full border border-white/25 bg-[#071b2d]/60 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#f8bb37]">Faculty of Social Sciences</span>
        <h1 className="mt-6 max-w-5xl font-serif-heading text-4xl font-bold leading-tight sm:text-6xl">Institute of <em className="text-[#f5b52e]">Business Management Sciences</em></h1>
        <p className="mt-5 max-w-3xl text-base leading-8 sm:text-xl">Business education, entrepreneurship and applied research at the University of Agriculture, Faisalabad.</p>
      </div>
    </section>
    <nav aria-label="Institute navigation" className="relative z-10 mx-auto -mt-7 flex w-fit max-w-[96%] flex-wrap items-center justify-center gap-1 rounded-[28px] border border-[#c99738] bg-[#0b2030] p-2 shadow-xl">
      {tabs.map(([id, text]) => <a key={id} href={id === 'faculty-home' ? '/faculty/fac-social/overview' : link(id)} aria-current={section === id ? 'page' : undefined} className={`rounded-full px-4 py-3 text-sm font-semibold ${section === id ? 'bg-[#203f87] text-white ring-1 ring-[#527ac2]' : 'text-white hover:bg-white/10'}`}>{text}</a>)}
    </nav>
    <div className="mx-auto max-w-[1600px] px-5 pb-14 pt-10 sm:px-10">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66d12]">Institute of Business Management Sciences</p>
      <h2 className="mb-6 mt-2 text-3xl font-bold text-[#173879] sm:text-4xl">{tabs.find(([id]) => id === section)?.[1]}</h2>
      {section === 'overview' && <>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"><h3 className="text-2xl font-bold text-[#173879]">Introduction</h3>
          <p className="mt-3 leading-8">IBMS began in February 2011 through the merger of Marketing and Agribusiness, Business Management Sciences and the WTO Cell. The three units date to 1961, 1997 and 2004 respectively.</p>
          <p className="mt-3 leading-8">The institute teaches management, agribusiness, marketing, human resource management, finance and information technology at undergraduate, postgraduate and doctoral levels. Teaching includes presentations, discussions and interaction with industry and banking professionals.</p>
        </article>
        <div className="mt-6 grid gap-5 lg:grid-cols-2"><article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-xl font-bold text-[#173879]">Vision</h3><p className="mt-2 leading-7">Become a nationally leading, internationally recognized institution for business education and research.</p></article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-xl font-bold text-[#173879]">Mission</h3><ul className="mt-3 list-disc space-y-2 pl-5 leading-7"><li>Develop professional skills through participatory teaching.</li><li>Encourage entrepreneurship, innovation and competition.</li><li>Research emerging business issues and share findings with stakeholders.</li><li>Support student development through academic and extracurricular activities.</li><li>Build national and international academic links.</li></ul></article></div>
        <h3 className="mb-4 mt-8 text-2xl font-bold text-[#173879]">Degree programmes and schemes of study</h3>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{programs.map(([name, file, detail]) => <a key={name} href={schemeBase + encodeURIComponent(file)} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#c99738]"><FileText className="h-5 w-5 text-[#a66d12]" /><h4 className="mt-3 font-bold text-[#173879]">{name}</h4><p className="mt-2 text-sm text-slate-600">{detail}</p><span className="mt-3 block text-sm font-semibold text-[#173879]">Open scheme PDF</span></a>)}</div>
      </>}
      {section === 'director' && director && <div className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[280px_1fr] sm:p-8">
        <div><Portrait person={director} /><h3 className="mt-4 text-xl font-bold text-[#173879]">{director.name}</h3><p className="text-slate-600">Director / Professor</p>{director.email && <a href={`mailto:${director.email}`} className="mt-2 block text-[#173879] hover:underline">{director.email}</a>}<a href={`${link('faculty-staff')}?member=${director.id}`} className="mt-4 inline-block font-semibold text-[#173879] hover:underline">View academic profile</a></div>
        <article><h3 className="text-2xl font-bold text-[#173879]">Director’s message</h3><p className="mt-4 leading-8">The director emphasizes practical business education and entrepreneurial skills to prepare students for changing professional demands. IBMS offers teaching and research facilities including computer labs, a library and common rooms.</p>
          <p className="mt-3 leading-8">The message highlights links with industry, farmers and agricultural trade organizations. It also describes research supported by agencies including ACIAR, ADB, USAID, HEC and PARB.</p></article>
      </div>}
      {section === 'visiting' && <section aria-label="Visiting faculty PDF" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-bold text-[#173879]">Visiting Faculty of IBMS</h3>
          <a href="/documents/ibms-visiting-faculty.pdf" download className="inline-flex items-center gap-2 rounded-lg bg-[#173879] px-4 py-2 font-semibold text-white"><FileText className="h-4 w-4" /> Download PDF</a></div>
        <iframe title="UAF Visiting Faculty of IBMS" src="/documents/ibms-visiting-faculty.pdf#toolbar=1" className="h-[75vh] min-h-[420px] w-full rounded-lg border border-slate-200 bg-slate-100" />
        <p className="mt-3 text-sm"><a href="/documents/ibms-visiting-faculty.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#173879] hover:underline">Open PDF in a new tab</a></p>
      </section>}
      {section === 'faculty-staff' && <>
        <label className="mb-5 flex max-w-xl items-center gap-3 rounded-xl border border-slate-300 bg-white px-4"><Search className="h-5 w-5 text-[#173879]" /><input value={search} onChange={e => setSearch(e.target.value)} aria-label="Search faculty" placeholder="Search faculty" className="w-full py-3 outline-none" /></label>
        <p className="mb-4 text-sm text-slate-600">{staff.length} members</p><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{staff.map(p => <MemberCard key={p.id} person={p} />)}</div>
        {!staff.length && <p className="rounded-xl bg-white p-5">No matching records.</p>}
      </>}
    </div>
  </main>;
}
