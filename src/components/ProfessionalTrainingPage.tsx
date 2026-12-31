'use client';

import React from 'react';
import { ArrowRight, BookOpenCheck, BriefcaseBusiness, ClipboardList, MonitorCog, ShieldCheck, UsersRound } from 'lucide-react';
import { DirectoryPersonProfile } from './DirectoryPersonProfile';
import { useManagedFacultyDirectory } from '../services/facultyDirectory';

const baseHref = '/?page=professional-training';
const facultyHref = `${baseHref}&section=faculty-staff`;
const facultyBackHref = `${facultyHref}#centre-faculty`;

const trainingAreas = [
  {
    title: 'Finance',
    description: 'Build practical understanding of financial processes and responsibilities in public service.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Administration',
    description: 'Strengthen administrative practice and the day-to-day management of public institutions.',
    icon: ClipboardList,
  },
  {
    title: 'Management',
    description: 'Develop leadership and management capabilities for agriculture officers.',
    icon: UsersRound,
  },
  {
    title: 'E-Governance',
    description: 'Support effective use of digital systems and services in government work.',
    icon: MonitorCog,
  },
];

const trainingTiers = [
  { number: '01', title: 'First tier', text: 'A structured stage within the Centre’s three-tier promotion training framework.' },
  { number: '02', title: 'Second tier', text: 'Continued professional development across the programme’s core competency areas.' },
  { number: '03', title: 'Third tier', text: 'Advanced progression within the framework for Agriculture Officers.' },
];

export const ProfessionalTrainingPage: React.FC = () => {
  const centreFaculty = useManagedFacultyDirectory('soc-ptsdc-staff');
  const params = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search);
  const selectedMember = params.get('section') === 'faculty-staff'
    ? centreFaculty.find((person) => person.id === params.get('member'))
    : undefined;

  if (selectedMember) {
    return <DirectoryPersonProfile person={selectedMember} backHref={facultyBackHref} directoryName="Professional Training Centre Faculty" />;
  }

  return (
  <main className="min-h-screen bg-[#f7f8fa] font-sans text-slate-900">
    <section className="relative isolate flex min-h-[430px] items-center overflow-hidden border-b border-[#c99738]/50 bg-[#071b2d] text-white sm:min-h-[500px]">
      <img
        src="/professional-training-centre.jpg"
        alt="Historic UAF campus building"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_68%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071b2d]/65 via-[#071b2d]/35 to-[#071b2d]/10" />
      <div className="mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#071b2d]/35 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-300 backdrop-blur-sm">
            <BookOpenCheck className="h-4 w-4" /> UAF · Professional Development
          </span>
          <h1 className="mt-6 font-serif-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Professional Training <span className="font-medium italic text-[#f0b33a]">&amp; Skill Development</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/95 sm:text-lg">
            Structured promotion training for Agriculture Officers, with a focus on the public-service skills needed to lead, manage, and deliver effectively.
          </p>
          <a href="#training-framework" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#e8a62a] px-5 py-3 font-bold text-[#071b2d] shadow-lg transition hover:bg-amber-300">
            Explore the training framework <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>

    <section className="mx-auto grid max-w-[1400px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:py-16">
      <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b88418]">About the Centre</p>
        <h2 className="mt-3 font-serif-heading text-3xl font-bold text-[#163887]">Training for public-service leadership</h2>
        <p className="mt-5 text-base leading-8 text-slate-700">
          The University of Agriculture, Faisalabad’s Professional Training &amp; Skill Development Centre (PTSDC) offers a structured three-tier Mandatory Promotion Training (MPT) framework for Agriculture Officers in Grades 17, 18, and 19.
        </p>
        <p className="mt-4 text-base leading-8 text-slate-700">
          The programme focuses on Finance, Administration, Management, and E-Governance, supporting officers as they take on greater responsibilities in agricultural public service.
        </p>
      </article>

      <aside className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
        {[
          { value: '3 tiers', label: 'Mandatory Promotion Training framework', icon: BookOpenCheck },
          { value: '17–19', label: 'Agriculture Officer grades covered', icon: UsersRound },
          { value: '4 areas', label: 'Core professional skill areas', icon: ShieldCheck },
        ].map(({ value, label, icon: Icon }) => (
          <div key={value} className="flex items-center gap-4 rounded-2xl border border-slate-200 border-l-4 border-l-[#c99738] bg-white p-5 shadow-sm">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#163887]"><Icon className="h-6 w-6" /></span>
            <div><p className="text-2xl font-extrabold text-[#163887]">{value}</p><p className="mt-1 text-sm leading-5 text-slate-600">{label}</p></div>
          </div>
        ))}
      </aside>
    </section>

    <section id="training-framework" className="scroll-mt-8 bg-[#eef2f7] py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b88418]">Mandatory Promotion Training</p>
          <h2 className="mt-3 font-serif-heading text-3xl font-bold text-[#163887]">A three-tier professional pathway</h2>
          <p className="mt-4 leading-7 text-slate-600">The Centre’s published framework is designed for Agriculture Officers in Grades 17–19. Each tier forms part of the same structured programme.</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {trainingTiers.map((tier) => (
            <article key={tier.number} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#163887] text-sm font-extrabold text-white">{tier.number}</span>
              <h3 className="mt-5 text-xl font-bold text-[#163887]">{tier.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{tier.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b88418]">Curriculum focus</p><h2 className="mt-3 font-serif-heading text-3xl font-bold text-[#163887]">Skills for effective service</h2></div>
        <p className="max-w-xl text-sm leading-6 text-slate-600">Four themes identified in the Centre’s published description of the MPT framework.</p>
      </div>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {trainingAreas.map(({ title, description, icon: Icon }) => (
          <article key={title} className="rounded-2xl border border-slate-200 border-t-4 border-t-[#c99738] bg-white p-6 shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#163887]"><Icon className="h-6 w-6" /></span>
            <h3 className="mt-5 text-lg font-bold text-[#163887]">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          </article>
        ))}
      </div>
    </section>

    <section id="centre-faculty" className="scroll-mt-8 bg-white px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1400px]">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b88418]">Meet the team</p>
        <h2 className="mt-3 font-serif-heading text-3xl font-bold text-[#163887]">Centre faculty</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">Faculty and leadership records maintained through the faculty admin panel.</p>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {centreFaculty.map((person) => (
            <article key={person.email} className="rounded-2xl border border-slate-200 border-t-4 border-t-[#c99738] bg-[#f9fafb] p-6 shadow-sm">
              <div className="mb-5 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-sm font-medium text-slate-400" aria-label={`Photo space for ${person.name}`}>
                {person.image ? <img src={person.image} alt={person.name} className="h-full w-full object-cover" /> : 'Faculty photo'}
              </div>
              <h3 className="text-lg font-bold text-[#163887]">{person.name}</h3>
              <p className="mt-1 text-sm font-semibold text-slate-700">{person.designation}</p>
              <h3 className="text-lg font-bold text-[#163887]">{person.name}</h3>
              <p className="mt-1 text-sm font-semibold text-slate-700">{person.designation}</p>
              {person.phone && <a className="mt-4 block text-sm text-slate-600 hover:text-[#163887]" href={`tel:${person.phone.replace(/[^+\\d]/g, '')}`}>{person.phone}</a>}
              {person.email && <a className="mt-2 block break-all text-sm text-[#163887] hover:underline" href={`mailto:${person.email}`}>{person.email}</a>}
              <a className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#071b2d] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#163887]" href={`${facultyHref}&member=${person.id}`}>
                View faculty profile <ArrowRight className="h-4 w-4 text-amber-300" />
              </a>
            </article>
          ))}
        </div>
        {!centreFaculty.length && <p className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-600">Add centre faculty records from the faculty admin panel.</p>}
      </div>
    </section>
  </main>
  );
};
