'use client';

import React, { useState } from 'react';
import { ArrowRight, BookOpen, GraduationCap, Search, UserRound } from 'lucide-react';
import { DirectoryPersonProfile, type DirectoryProfile } from './DirectoryPersonProfile';
import { getPageSection, sectionPagePath } from '../lib/routePaths';
import { useManagedFacultyDirectory } from '../services/facultyDirectory';

type Member = DirectoryProfile & { id: string };
const base = '/physiology-pharmacology';
const staff = sectionPagePath('physiology-pharmacology', 'faculty-staff');
const tabs = [
  ['Faculty Home', '/?page=faculty:fac-vet:overview'],
  ['Overview', base],
  ['Faculty and Staff', staff],
];
const areas = [
  ['Physiology', 'Animal body systems and their functions, taught within veterinary education.'],
  ['Pharmacology', 'Drug effects and the study of pharmacological responses in animals.'],
  ['Endocrinology', 'Hormonal regulation and its relevance to animal physiology.'],
  ['Pharmacokinetics', 'The study of how the body handles medicines.'],
  ['Toxicology', 'The effects of potentially harmful substances and xenobiotic residues.'],
  ['Medicinal plants', 'Academic investigation of pharmacological and toxicological properties of medicinal plants.'],
];

function MemberCard({ person }: { person: Member }) {
  const [failed, setFailed] = useState(false);
  return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex h-48 items-center justify-center overflow-hidden rounded-xl bg-[#e8edf4]">
      {person.image && !failed ? <img src={person.image} alt={person.name} onError={() => setFailed(true)} className="h-full w-full object-contain" /> : <UserRound className="h-16 w-16 text-[#173879]/40" />}
    </div>
    <h3 className="mt-4 text-lg font-bold text-[#173879]">{person.name}</h3>
    <p className="mt-1 text-sm text-slate-600">{person.designation}</p>
    {person.specialization && <p className="mt-2 text-sm text-slate-600">{person.specialization}</p>}
    <a href={staff + '?member=' + person.id} className="mt-4 inline-flex items-center gap-2 font-semibold text-[#173879] hover:underline">View profile <ArrowRight className="h-4 w-4" /></a>
  </article>;
}

export function PhysiologyInstitutePage() {
  const members = useManagedFacultyDirectory('vet-physiology');
  const params = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search);
  const isStaff = getPageSection('physiology-pharmacology') === 'faculty-staff';
  const selected = isStaff ? members.find(p => p.id === params.get('member')) : undefined;
  const [search, setSearch] = useState('');
  if (selected) return <DirectoryPersonProfile person={selected} backHref={staff} directoryName="Physiology and Pharmacology Faculty and Staff" />;
  const matches = members.filter(p => [p.name, p.designation, p.specialization].join(' ').toLowerCase().includes(search.trim().toLowerCase()));
  return <main className="min-h-screen bg-[#f1f3f5] text-[#10263a]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-[#c99738] bg-[#071b2d] sm:min-h-[430px]">
      <img src="/faculty-horticulture-soil-building.jpg" alt="Institute of Physiology and Pharmacology building" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/35 via-[#071b2d]/20 to-[#071b2d]/10" />
      <div className="relative mx-auto w-full max-w-[1800px] px-6 py-20 text-white sm:px-12">
        <span className="inline-flex rounded-full border border-white/25 bg-[#071b2d]/60 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#f8bb37]">Faculty of Veterinary Science</span>
        <h1 className="mt-6 max-w-5xl font-serif-heading text-4xl font-bold leading-tight sm:text-6xl">Institute of <em className="text-[#f5b52e]">Physiology and Pharmacology</em></h1>
        <p className="mt-5 max-w-3xl text-base leading-8 sm:text-xl">Veterinary education and research in physiology, pharmacology and toxicology.</p>
      </div>
    </section>
    <nav aria-label="Institute navigation" className="relative z-10 mx-auto -mt-7 flex w-fit max-w-[96%] flex-wrap justify-center gap-1 rounded-[28px] border border-[#c99738] bg-[#0b2030] p-2 shadow-xl">
      {tabs.map(([label, href]) => {
        const active = isStaff ? label === 'Faculty and Staff' : label === 'Overview';
        return <a key={label} href={href} aria-current={active ? 'page' : undefined} className={`rounded-full px-4 py-3 text-sm font-semibold text-white ${active ? 'bg-[#203f87] ring-1 ring-[#527ac2]' : 'hover:bg-white/10'}`}>{label}</a>;
      })}
    </nav>
    <div className="mx-auto max-w-[1600px] px-5 pb-14 pt-9 sm:px-10">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66d12]">Faculty of Veterinary Science</p>
      <h2 className="mb-6 mt-2 text-3xl font-bold text-[#173879] sm:text-4xl">{isStaff ? 'Faculty and Staff' : 'Overview'}</h2>
      {isStaff ? <>
        <label className="mb-5 flex max-w-xl items-center gap-3 rounded-xl border border-slate-300 bg-white px-4"><Search className="h-5 w-5 text-[#173879]" /><input aria-label="Search faculty" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or specialization" className="w-full py-3 outline-none" /></label>
        <p className="mb-4 text-sm text-slate-600">{matches.length} members</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{matches.map(p => <MemberCard key={p.id} person={p} />)}</div>
      </> : <div className="space-y-6">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h3 className="text-xl font-bold text-[#173879]">Institute history</h3>
          <p className="mt-3 text-justify leading-8">The Department of Physiology and Pharmacology began in 1962 and became an institute in 2014. Its teaching and research support the Faculty of Veterinary Science and other academic units.</p>
          <p className="mt-3 text-justify leading-8">The institute has conducted research projects, presented work at national and international forums and developed links with private pharmaceutical industries.</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-xl font-bold text-[#173879]"><GraduationCap className="h-5 w-5" /> Academic programmes</h3>
          <p className="mt-3 leading-7">The institute teaches core courses in the Doctor of Veterinary Medicine programme and offers courses for other departments at undergraduate and postgraduate levels.</p>
          <div className="mt-4 flex flex-wrap gap-2">{['DVM', 'M.Phil. Physiology', 'M.Phil. Pharmacology', 'Ph.D. Physiology', 'Ph.D. Pharmacology'].map(p => <span key={p} className="rounded-full bg-[#e8eef8] px-4 py-2 text-sm font-semibold text-[#173879]">{p}</span>)}</div>
        </article>
        <h3 className="flex items-center gap-2 pt-2 text-2xl font-bold text-[#173879]"><BookOpen className="h-6 w-6" /> Teaching and research areas</h3>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{areas.map(([title, description]) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h4 className="text-lg font-bold text-[#173879]">{title}</h4><p className="mt-2 leading-7">{description}</p></article>)}</div>
        <a href={staff} className="inline-flex items-center gap-2 font-bold text-[#173879] hover:underline">Meet the faculty and staff <ArrowRight className="h-4 w-4" /></a>
      </div>}
    </div>
  </main>;
}
