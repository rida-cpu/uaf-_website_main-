'use client';

import React, { useState } from 'react';
import { BookOpen, FileText, GraduationCap, Leaf, Search, UserRound, UsersRound } from 'lucide-react';
import { DirectoryPersonProfile, type DirectoryProfile } from './DirectoryPersonProfile';
import { getPageSection, sectionPagePath } from '../lib/routePaths';
import { useManagedFacultyDirectory } from '../services/facultyDirectory';

type Member = DirectoryProfile & { id: string };
const base = '/horticultural-sciences';
const sectionLink = (section: string) => sectionPagePath('horticultural-sciences', section);
const magazineYears = ['2022-23', '2021-22', '2020-21', '2019-20', '2018-19', '2016-17', '2015-16', '2014-15'];
const magazineBase = 'https://web.uaf.edu.pk/Contents/faculties/agri/insts/horti_sciences/horti_mag/PSHS_HortMag_';
const tabs = [
  { label: 'Faculty Home', href: '/?page=faculty:fac-agri:overview', id: 'faculty-home' },
  { label: 'Overview', href: sectionLink('overview'), id: 'overview' },
  { label: 'Faculty and Staff', href: sectionLink('faculty-staff'), id: 'faculty-staff' },
  { label: 'PSHS', href: sectionLink('pshs'), id: 'pshs' },
];

function Portrait({ person }: { person: Member }) {
  const [failed, setFailed] = useState(false);
  return <div className="flex h-48 items-center justify-center overflow-hidden rounded-xl bg-[#e9eef4]">
    {person.image && !failed ? <img src={person.image} alt={person.name} onError={() => setFailed(true)} className="h-full w-full object-contain" /> : <UserRound className="h-16 w-16 text-[#173879]/40" />}
  </div>;
}

export function HorticultureInstitutePage() {
  const members = useManagedFacultyDirectory('horticulture');
  const params = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search);
  const requestedSection = getPageSection('horticultural-sciences');
  const section = ['overview', 'faculty-staff', 'pshs'].includes(requestedSection) ? requestedSection : 'overview';
  const selected = members.find(person => person.id === params.get('member'));
  const [search, setSearch] = useState('');
  const [designation, setDesignation] = useState('All');
  if (selected) return <DirectoryPersonProfile person={selected} backHref={sectionLink('faculty-staff')} directoryName="Institute Faculty and Staff" />;
  const designations = [...new Set(members.map(p => p.designation).filter((v): v is string => !!v))].sort();
  const filtered = members.filter(p => (designation === 'All' || p.designation === designation) && `${p.name} ${p.designation || ''} ${p.specialization || ''}`.toLowerCase().includes(search.toLowerCase().trim()));
  return <main className="min-h-screen bg-[#f1f3f5] text-[#10263a]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-[#c99738] bg-[#071b2d] sm:min-h-[430px]">
      <img src="/faculty-horticulture-soil-building.jpg" alt="Institute of Horticultural Sciences building" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/35 via-[#071b2d]/20 to-[#071b2d]/10" />
      <div className="relative mx-auto w-full max-w-[1800px] px-6 py-20 text-white sm:px-12">
        <span className="inline-flex rounded-full border border-white/25 bg-[#071b2d]/60 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#f8bb37]">Faculty of Agriculture</span>
        <h1 className="mt-6 max-w-5xl font-serif-heading text-4xl font-bold leading-tight sm:text-6xl">Institute of <em className="text-[#f5b52e]">Horticultural Sciences</em></h1>
        <p className="mt-5 max-w-3xl text-base leading-8 sm:text-xl">Teaching, research and practical training in fruit, vegetable, floriculture and postharvest sciences at UAF.</p>
      </div>
    </section>
    <nav aria-label="Institute navigation" className="relative z-10 mx-auto -mt-7 flex w-fit max-w-[96%] flex-wrap justify-center gap-1 rounded-[28px] border border-[#c99738] bg-[#0b2030] p-2 shadow-xl">
      {tabs.map(tab => <a key={tab.id} href={tab.href} aria-current={section === tab.id ? 'page' : undefined} className={`rounded-full px-4 py-3 text-sm font-semibold transition sm:px-5 ${section === tab.id ? 'bg-[#203f87] text-white ring-1 ring-[#527ac2]' : 'text-white hover:bg-white/10'}`}>{tab.label}</a>)}
    </nav>
    <div className="mx-auto max-w-[1600px] px-5 pb-14 pt-10 sm:px-10">
      {section === 'overview' && <>
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66d12]">Institute overview</p>
        <h2 className="mt-2 text-3xl font-bold text-[#173879] sm:text-4xl">Horticultural Sciences at UAF</h2>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-base leading-8">The Institute offers undergraduate and postgraduate teaching alongside research and practical training in horticulture. Its Experimental Orchard, established in 1912, supports work on tropical and subtropical fruit crops, including citrus, mango, date and guava.</p>
          <p className="mt-4 text-base leading-8">Teaching and research extend to vegetable production, floriculture and landscape design, postharvest technology, medicinal and aromatic plants, mushroom cultivation and plant tissue culture. The garden at PARS provides additional space for research and training.</p>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[{ icon: GraduationCap, title: 'Degree programmes', text: 'Undergraduate and postgraduate agriculture programmes in horticulture, including doctoral research.' }, { icon: Leaf, title: 'Research areas', text: 'Fruit and vegetable sciences, floriculture, landscape, postharvest technology and plant propagation.' }, { icon: BookOpen, title: 'Practical facilities', text: 'Experimental orchard, germplasm collections, landscape studio and research gardens.' }].map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><Icon className="h-6 w-6 text-[#173879]" /><h3 className="mt-4 text-xl font-bold text-[#173879]">{title}</h3><p className="mt-2 leading-7 text-slate-700">{text}</p></article>)}
        </div>
        <a href={sectionLink('faculty-staff')} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#173879] px-5 py-3 font-semibold text-white"><UsersRound className="h-4 w-4" /> Browse faculty and staff</a>
      </>}
      {section === 'faculty-staff' && <>
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66d12]">Institute directory</p>
        <h2 className="mt-2 text-3xl font-bold text-[#173879] sm:text-4xl">Faculty and Staff</h2>
        <div className="my-6 flex flex-wrap gap-3">
          <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4"><Search className="h-5 w-5 text-[#173879]" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or specialization" aria-label="Search faculty and staff" className="w-full bg-transparent py-3 outline-none" /></label>
          <select aria-label="Filter by designation" value={designation} onChange={e => setDesignation(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-4 py-3"> <option>All</option>{designations.map(d => <option key={d}>{d}</option>)}</select>
        </div>
        <p className="mb-4 text-sm text-slate-600">{filtered.length} members</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filtered.map(person => <article key={person.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><Portrait person={person} /><h3 className="mt-4 text-lg font-bold text-[#173879]">{person.name}</h3><p className="mt-1 text-sm text-slate-600">{person.designation}</p>{person.specialization && <p className="mt-2 text-sm text-slate-600">{person.specialization}</p>}<a href={`${sectionLink('faculty-staff')}?member=${person.id}`} className="mt-4 inline-block font-semibold text-[#173879] hover:underline">View profile</a></article>)}</div>
        {!filtered.length && <p className="rounded-xl bg-white p-6">No members match your search.</p>}
      </>}
      {section === 'pshs' && <>
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66d12]">Professional society</p>
        <h2 className="mt-2 text-3xl font-bold text-[#173879] sm:text-4xl">Pakistan Society for Horticultural Science</h2>
        <p className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 leading-8 shadow-sm">PSHS connects horticultural scientists and professionals through research exchange, meetings and workshops. Its Horticulture Magazine shares developments and activities in the field.</p>
        <h3 className="mt-8 text-2xl font-bold text-[#173879]">Horticulture Magazine</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{magazineYears.map(year => <a key={year} href={`${magazineBase}${year}.pdf`} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#c99738]"><FileText className="h-6 w-6 text-[#173879]" /><span className="mt-3 block font-bold text-[#173879]">Horti Mag UAF {year}</span><span className="mt-1 block text-sm text-slate-600">Open PDF</span></a>)}</div>
      </>}
    </div>
  </main>;
}
