'use client';

import React, { useState } from 'react';
import { ArrowRight, Search, UserRound } from 'lucide-react';
import { DirectoryPersonProfile, type DirectoryProfile } from './DirectoryPersonProfile';
import { getPageSection, sectionPagePath } from '../lib/routePaths';
import { useManagedFacultyDirectory } from '../services/facultyDirectory';

type Member = DirectoryProfile & { id: string };
const base = '/soil-environmental-sciences';
const staff = sectionPagePath('soil-environmental-sciences', 'faculty-staff');
const tabs = [
  ['Faculty Home', '/?page=faculty:fac-agri:overview'],
  ['Overview', base],
  ['Faculty and Staff', staff],
];
const areas = [
  'Soil Fertility and Plant Nutrition', 'Soil and Water Chemistry',
  'Saline Agriculture', 'Soil Microbiology and Biochemistry',
  'Soil Physics', 'Environmental Sciences and Climate Change',
];

function MemberCard({ person }: { person: Member }) {
  const [failed, setFailed] = useState(false);
  return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex h-44 items-center justify-center overflow-hidden rounded-xl bg-[#e8edf4]">
      {person.image && !failed ? <img src={person.image} alt={person.name} onError={() => setFailed(true)} className="h-full w-full object-contain" /> : <UserRound className="h-14 w-14 text-[#173879]/40" />}
    </div>
    <h3 className="mt-4 text-lg font-bold text-[#173879]">{person.name}</h3>
    <p className="text-sm text-slate-600">{person.designation}</p>
    <a href={staff + '?member=' + person.id} className="mt-4 inline-flex items-center gap-2 font-semibold text-[#173879] hover:underline">View profile <ArrowRight className="h-4 w-4" /></a>
  </article>;
}

export function SoilInstitutePage() {
  const members = useManagedFacultyDirectory('soil-sciences');
  const params = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search);
  const isStaff = getPageSection('soil-environmental-sciences') === 'faculty-staff';
  const selected = isStaff ? members.find(p => p.id === params.get('member')) : undefined;
  const [search, setSearch] = useState('');
  if (selected) return <DirectoryPersonProfile person={selected} backHref={staff} directoryName="Soil Institute Faculty and Staff" />;
  const matches = members.filter(p => (p.name + ' ' + (p.designation || '') + ' ' + (p.specialization || '')).toLowerCase().includes(search.toLowerCase()));
  return <main className="min-h-screen bg-[#f1f3f5] text-[#10263a]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-[#c99738] bg-[#071b2d] sm:min-h-[430px]">
      <img src="/faculty-horticulture-soil-building.jpg" alt="Institute of Soil and Environmental Sciences building" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/35 via-[#071b2d]/20 to-[#071b2d]/10" />
      <div className="relative mx-auto w-full max-w-[1800px] px-6 py-20 text-white sm:px-12">
        <span className="inline-flex rounded-full border border-white/25 bg-[#071b2d]/60 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#f8bb37]">Faculty of Agriculture</span>
        <h1 className="mt-6 max-w-5xl font-serif-heading text-4xl font-bold leading-tight sm:text-6xl">Institute of <em className="text-[#f5b52e]">Soil & Environmental Sciences</em></h1>
        <p className="mt-5 max-w-3xl text-base leading-8 sm:text-xl">Education and research in soil, water and environmental sciences.</p>
      </div>
    </section>
    <nav aria-label="Soil institute navigation" className="relative z-10 mx-auto -mt-7 flex w-fit max-w-[96%] flex-wrap justify-center gap-1 rounded-[28px] border border-[#c99738] bg-[#0b2030] p-2 shadow-xl">
      {tabs.map(([label, href]) => <a key={label} href={href} aria-current={(isStaff ? label === 'Faculty and Staff' : label === 'Overview') ? 'page' : undefined} className={`rounded-full px-4 py-3 text-sm font-semibold text-white ${(isStaff ? label === 'Faculty and Staff' : label === 'Overview') ? 'bg-[#203f87] ring-1 ring-[#527ac2]' : 'hover:bg-white/10'}`}>{label}</a>)}
    </nav>
    <div className="mx-auto max-w-[1600px] px-5 pb-14 pt-9 sm:px-10">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66d12]">Institute of Soil & Environmental Sciences</p>
      <h2 className="mb-6 mt-2 text-3xl font-bold text-[#173879] sm:text-4xl">{isStaff ? 'Faculty and Staff' : 'Overview'}</h2>
      {isStaff ? <>
        <label className="mb-5 flex max-w-xl items-center gap-3 rounded-xl border border-slate-300 bg-white px-4"><Search className="h-5 w-5 text-[#173879]" /><input aria-label="Search faculty" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or specialization" className="w-full py-3 outline-none" /></label>
        <p className="mb-4 text-sm text-slate-600">{matches.length} members</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{matches.map(p => <MemberCard key={p.id} person={p} />)}</div>
      </> : <>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="leading-8">Soil Science began at UAF as a department in 1961 and became an institute in 2003. The institute brings together teaching, research and extension in soil and environmental sciences.</p>
          <p className="mt-4 leading-8">Its work covers soil fertility, water quality, saline agriculture, soil biology, soil physics and environmental change. The institute also provides advisory services to farmers on request.</p>
        </article>
        <h3 className="mb-4 mt-8 text-2xl font-bold text-[#173879]">Areas of study and research</h3>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{areas.map(area => <div key={area} className="rounded-2xl border border-slate-200 bg-white p-5 font-semibold text-[#173879] shadow-sm">{area}</div>)}</div>
        <a href={staff} className="mt-7 inline-flex items-center gap-2 font-bold text-[#173879] hover:underline">Meet the faculty and staff <ArrowRight className="h-4 w-4" /></a>
      </>}
    </div>
  </main>;
}
