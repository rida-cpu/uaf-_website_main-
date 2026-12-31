'use client';

import React, { useState } from 'react';
import { ArrowLeft, BookOpen, BriefcaseBusiness, GraduationCap, Mail, MapPin, Phone, ShieldCheck, UserRound } from 'lucide-react';

export type DirectoryProfile = {
  name: string;
  designation?: string;
  image?: string;
  email?: string;
  secondaryEmail?: string;
  phone?: string;
  address?: string;
  education?: string;
  specialization?: string;
  biography?: string;
  hecApprovedSupervisor?: string;
  researchAreas?: string;
  responsibilities?: string;
  academicExperience?: string;
  achievements?: string;
  status?: string;
  links?: { label: string; url: string }[];
  publications?: { title: string; venue?: string; year?: string; url?: string }[];
};

export function DirectoryPersonProfile({ person, backHref, directoryName }: { person: DirectoryProfile; backHref: string; directoryName: string }) {
  const [imageFailed, setImageFailed] = useState(false);
  return <main className="min-h-screen bg-[#f1f3f5] px-4 py-8 text-[#10263a] sm:px-8 sm:py-12">
    <div className="mx-auto max-w-7xl">
      <a href={backHref} className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#173879] hover:underline"><ArrowLeft className="h-4 w-4" /> Back to {directoryName}</a>
      <article className="grid gap-7 rounded-3xl border border-[#dce1e6] bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[minmax(240px,1fr)_2.2fr] lg:gap-10 lg:p-10">
        <aside className="space-y-5">
          <div className="flex flex-col items-center rounded-2xl border border-[#e0e3e7] bg-[#f7f8fa] px-5 py-7">
            <div className="flex aspect-square w-full max-w-60 items-center justify-center overflow-hidden rounded-full border-[5px] border-[#173879] bg-[#e5eaf0] p-1 ring-4 ring-[#e8a62a]/35">
              {person.image && !imageFailed ? <img src={person.image} alt={person.name} onError={() => setImageFailed(true)} className="h-full w-full rounded-full object-cover object-top" /> : <UserRound className="h-20 w-20 text-[#173879]/60" strokeWidth={1.2} />}
            </div>
            {person.hecApprovedSupervisor && <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-[#173879]"><ShieldCheck className="h-4 w-4" /> HEC Approved Supervisor: {person.hecApprovedSupervisor}</span>}
          </div>
          <div className="space-y-4 rounded-2xl border border-[#e0e3e7] border-l-4 border-l-[#173879] bg-white p-5 text-sm leading-6">
            <h2 className="text-base font-bold text-[#173879]">Contact Details</h2>
            {person.email && <a href={`mailto:${person.email}`} className="flex items-start gap-3 break-all hover:text-[#173879]"><Mail className="mt-1 h-4 w-4 shrink-0 text-[#a66d12]" /><span><strong>Email</strong> {person.email}</span></a>}
            {person.secondaryEmail && <a href={`mailto:${person.secondaryEmail}`} className="flex items-start gap-3 break-all hover:text-[#173879]"><Mail className="mt-1 h-4 w-4 shrink-0 text-[#a66d12]" /><span><strong>Secondary email</strong> {person.secondaryEmail}</span></a>}
            {person.phone && <a href={`tel:${person.phone.replace(/[^+\d;]/g, '')}`} className="flex items-start gap-3 hover:text-[#173879]"><Phone className="mt-1 h-4 w-4 shrink-0 text-[#a66d12]" /><span><strong>Phone</strong> {person.phone}</span></a>}
            {person.address && <p className="flex items-start gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-[#a66d12]" /><span><strong>Address</strong> {person.address}</span></p>}
          </div>
        </aside>
        <div className="min-w-0 py-1">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#a66d12]">{directoryName}</p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-[#10263a] sm:text-4xl lg:text-5xl">{person.name}</h1>
          {person.designation && <p className="mt-2 text-xl font-bold text-[#173879]">{person.designation}</p>}
          {(person.education || person.specialization) && <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">{person.education && <p><strong>Education</strong> {person.education}</p>}{person.specialization && <p><strong>Specialization</strong> {person.specialization}</p>}</div>}
          <section className="mt-8"><h2 className="border-b border-slate-200 pb-3 text-xl font-extrabold text-[#10263a] sm:text-2xl">Biography &amp; Profile</h2><p className="mt-4 leading-8 text-slate-700">{person.biography || [
            `${person.name}${person.designation ? ` serves as ${person.designation}` : ''} at the University of Agriculture, Faisalabad.`,
            person.education ? `The University directory lists their qualification as ${person.education}.` : '',
            person.specialization ? `Their listed specialization is ${person.specialization}.` : '',
          ].filter(Boolean).join(' ')}</p></section>
          {person.academicExperience && <section className="mt-6 rounded-2xl border border-slate-200 p-5"><h2 className="font-bold text-[#173879]">Academic Experience</h2><p className="mt-2 leading-7 text-slate-700">{person.academicExperience}</p></section>}
          {person.achievements && <section className="mt-6 rounded-2xl border border-slate-200 p-5"><h2 className="font-bold text-[#173879]">Research &amp; Achievements</h2><p className="mt-2 leading-7 text-slate-700">{person.achievements}</p></section>}
          {person.researchAreas && <section className="mt-6 rounded-2xl border border-blue-200 bg-[#eef4fa] p-5"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#173879]"><BookOpen className="h-4 w-4" /> Research Areas</p><p className="mt-2 font-semibold">{person.researchAreas}</p></section>}
          {(person.specialization || person.hecApprovedSupervisor || person.status) && <section className="mt-6 rounded-2xl border border-slate-200 p-5"><h2 className="font-bold text-[#173879]">Professional Details</h2><dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">{person.specialization && <div><dt className="font-bold text-slate-500">Specialization</dt><dd className="mt-1 text-slate-700">{person.specialization}</dd></div>}{person.hecApprovedSupervisor && <div><dt className="font-bold text-slate-500">HEC approved supervisor</dt><dd className="mt-1 text-slate-700">{person.hecApprovedSupervisor}</dd></div>}{person.status && <div><dt className="font-bold text-slate-500">Status</dt><dd className="mt-1 text-slate-700">{person.status}</dd></div>}</dl></section>}
          {!!person.links?.length && <section className="mt-6 rounded-2xl border border-slate-200 p-5"><h2 className="font-bold text-[#173879]">Academic Profiles</h2><div className="mt-3 flex flex-wrap gap-2">{person.links.filter((link) => /^https?:\/\//i.test(link.url)).map((link) => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-semibold text-[#173879] hover:bg-blue-100">{link.label}</a>)}</div></section>}
          {!!person.publications?.length && <section className="mt-6 rounded-2xl border border-slate-200 p-5"><h2 className="font-bold text-[#173879]">Publications</h2><ol className="mt-3 space-y-3">{person.publications.map((item, index) => <li key={index} className="border-b border-slate-100 pb-3 text-sm"><p className="font-semibold text-[#173879]">{item.url && /^https?:\/\//i.test(item.url) ? <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{item.title}</a> : item.title}</p><p className="mt-1 text-slate-600">{[item.venue, item.year].filter(Boolean).join(' · ')}</p></li>)}</ol></section>}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {person.responsibilities && <section className="rounded-2xl border border-slate-200 p-5"><BriefcaseBusiness className="h-5 w-5 text-[#a66d12]" /><h2 className="mt-3 font-bold text-[#173879]">Responsibilities</h2><p className="mt-2 text-sm leading-6 text-slate-600">{person.responsibilities}</p></section>}
            {person.education && <section className="rounded-2xl border border-slate-200 p-5"><GraduationCap className="h-5 w-5 text-[#a66d12]" /><h2 className="mt-3 font-bold text-[#173879]">Education</h2><p className="mt-2 text-sm leading-6 text-slate-600">{person.education}</p></section>}
          </div>
        </div>
      </article>
    </div>
  </main>;
}
