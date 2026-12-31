'use client';

import React, { useState } from 'react';
import { BookOpen, GraduationCap, Mail, Phone, Search, UserRound } from 'lucide-react';
import { DirectoryPersonProfile, type DirectoryProfile } from './DirectoryPersonProfile';
import { getPageSection, sectionPagePath } from '../lib/routePaths';
import { useManagedFacultyDirectory } from '../services/facultyDirectory';

type Member = DirectoryProfile & { id: string };
const link = (section: string) => sectionPagePath('microbiology-institute', section);
const tabs = [ ['faculty-home', 'Faculty Home'], ['overview', 'Overview'], ['faculty-staff', 'Faculty and Staff'] ];
const disciplines = ['Bacteriology', 'Mycology', 'Virology', 'Immunology', 'Vaccinology', 'Biotechnology', 'Epidemiology', 'Public Health'];
const programmes = ['B.Sc. (Hons.) Microbiology', 'M.Phil. Microbiology', 'Ph.D. Microbiology', 'One Health Certification — Short Course'];
function MemberCard({ person }: { person: Member }) {
  const [failed, setFailed] = useState(false);
  return <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
    <div className="flex h-48 items-center justify-center overflow-hidden rounded-xl bg-[#e8edf4]">{person.image && !failed ? <img src={person.image} alt={person.name} onError={() => setFailed(true)} className="h-full w-full object-contain" /> : <UserRound className="h-16 w-16 text-[#173879]/40" />}</div>
    <h3 className="mt-4 text-lg font-bold text-[#173879]">{person.name}</h3><p className="mt-1 text-sm text-slate-600">{person.designation}</p>
    {person.specialization && <p className="mt-2 text-sm text-slate-600">{person.specialization}</p>}
    <a href={`${link('faculty-staff')}?member=${person.id}`} className="mt-4 inline-block font-semibold text-[#173879] hover:underline">View profile</a>
  </article>;
}
export function MicrobiologyInstitutePage() {
  const members = useManagedFacultyDirectory('vet-microbiology');
  const params = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search);
  const section = getPageSection('microbiology-institute');
  const selected = members.find(p => p.id === params.get('member'));
  const [search, setSearch] = useState('');
  const results = members.filter(p => `${p.name} ${p.designation || ''} ${p.specialization || ''}`.toLowerCase().includes(search.trim().toLowerCase()));
  if (selected) return <DirectoryPersonProfile person={selected} backHref={link('faculty-staff')} directoryName="Institute of Microbiology Faculty and Staff" />;
  return <main className="min-h-screen bg-[#f1f3f5] text-[#10263a]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-[#c99738] bg-[#071b2d] sm:min-h-[430px]">
      <img src="/faculty-horticulture-soil-building.jpg" alt="Institute of Microbiology building" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/35 via-[#071b2d]/20 to-[#071b2d]/10" />
      <div className="relative mx-auto w-full max-w-[1800px] px-6 py-20 text-white sm:px-12">
        <span className="inline-flex rounded-full border border-white/25 bg-[#071b2d]/60 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#f8bb37]">Faculty of Veterinary Science</span>
        <h1 className="mt-6 max-w-5xl font-serif-heading text-4xl font-bold leading-tight sm:text-6xl">Institute of <em className="text-[#f5b52e]">Microbiology</em></h1>
        <p className="mt-5 max-w-3xl text-base leading-8 sm:text-xl">Microbiology education, research and public health at the University of Agriculture, Faisalabad.</p>
      </div>
    </section>
    <nav aria-label="Institute navigation" className="relative z-10 mx-auto -mt-7 flex w-fit max-w-[96%] flex-wrap items-center justify-center gap-1 rounded-[28px] border border-[#c99738] bg-[#0b2030] p-2 shadow-xl">
      {tabs.map(([id, label]) => <a key={id} href={id === 'faculty-home' ? '/faculty/fac-vet/overview' : link(id)} aria-current={id === section ? 'page' : undefined} className={`rounded-full px-4 py-3 text-sm font-semibold ${id === section ? 'bg-[#203f87] text-white ring-1 ring-[#527ac2]' : 'text-white hover:bg-white/10'}`}>{label}</a>)}
    </nav>
    <div className="mx-auto max-w-[1600px] px-5 pb-14 pt-10 sm:px-10">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66d12]">Institute of Microbiology</p>
      <h2 className="mb-6 mt-2 text-3xl font-bold text-[#173879] sm:text-4xl">{section === 'overview' ? 'Overview' : 'Faculty and Staff'}</h2>
      {section === 'overview' && <>
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"><h3 className="text-2xl font-bold text-[#173879]">About the Institute</h3>
          <p className="mt-3 leading-8">The Department of Microbiology began at UAF in 1962 and became an institute in 2010. It provides undergraduate and postgraduate education, research and training in applied microbiology.</p>
          <p className="mt-3 leading-8">The Institute teaches Microbiology students and contributes courses to the DVM programme and other UAF disciplines. Its work spans human and veterinary health, agriculture, food and industry.</p>
        </article>
        <div className="mt-6 grid gap-5 lg:grid-cols-2"><article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-xl font-bold text-[#173879]">Vision</h3><p className="mt-2 leading-7">Contribute to a healthy and prosperous Pakistan.</p></article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-xl font-bold text-[#173879]">Mission</h3><ul className="mt-3 list-disc space-y-2 pl-5 leading-7"><li>Develop skilled microbiology graduates through education and training.</li><li>Advance knowledge and support national health needs through applied research.</li><li>Build international research and career links.</li></ul></article></div>
        <h3 className="mb-4 mt-8 text-2xl font-bold text-[#173879]">Academic areas</h3><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{disciplines.map(name => <div key={name} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><BookOpen className="h-5 w-5 text-[#a66d12]" /><span className="font-semibold text-[#173879]">{name}</span></div>)}</div>
        <h3 className="mb-4 mt-8 text-2xl font-bold text-[#173879]">Programmes offered</h3><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{programmes.map(name => <div key={name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><GraduationCap className="h-6 w-6 text-[#a66d12]" /><h4 className="mt-3 font-bold text-[#173879]">{name}</h4></div>)}</div>
        <div className="mt-6 flex flex-wrap gap-5 rounded-2xl border border-slate-200 bg-white p-5"><a href="mailto:director.iom@uaf.edu.pk" className="flex items-center gap-2 font-semibold text-[#173879]"><Mail className="h-5 w-5" /> director.iom@uaf.edu.pk</a><a href="tel:+92419200161" className="flex items-center gap-2 font-semibold text-[#173879]"><Phone className="h-5 w-5" /> +92 41 9200161–70 · Ext. 3121, 3113, 3114</a></div>
        <a href={link('faculty-staff')} className="mt-6 inline-block rounded-xl bg-[#173879] px-5 py-3 font-semibold text-white">Browse faculty and staff</a>
      </>}
      {section === 'faculty-staff' && <><label className="mb-5 flex max-w-xl items-center gap-3 rounded-xl border border-slate-300 bg-white px-4"><Search className="h-5 w-5 text-[#173879]" /><input value={search} onChange={e => setSearch(e.target.value)} aria-label="Search faculty" placeholder="Search name or specialization" className="w-full py-3 outline-none" /></label>
        <p className="mb-4 text-sm text-slate-600">{results.length} members</p><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{results.map(p => <MemberCard key={p.id} person={p} />)}</div>{!results.length && <p className="rounded-xl bg-white p-5">No matching records.</p>}</>}
    </div>
  </main>;
}
