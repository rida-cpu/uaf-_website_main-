'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, Clock3, Mail, MapPin, Phone, UserRound, UsersRound } from 'lucide-react';
import { officePeople, officePhone, vcBookingUrl, type OfficePerson } from '../lib/viceChancellorOffice';
import { DirectoryPersonProfile } from './DirectoryPersonProfile';

const officeProfileHref = (id: string) => `/?page=vice-chancellor-office&member=${encodeURIComponent(id)}`;

function OfficePortrait({ person, featured = false }: { person: OfficePerson; featured?: boolean }) {
  const [failed, setFailed] = useState(false);
  return <div className={`flex items-center justify-center overflow-hidden bg-[#e8edf4] text-[#173879] ${featured ? 'h-64 w-full rounded-xl sm:h-80 lg:h-full lg:min-h-80' : 'h-44 w-full'}`}>
    {person.image && !failed
      ? <img src={person.image} alt={person.name} onError={() => setFailed(true)} className="h-full w-full object-contain" />
      : <span aria-label="Photo unavailable" className="flex h-20 w-20 items-center justify-center rounded-full border border-white bg-white/80 shadow-sm"><UserRound className="h-10 w-10" strokeWidth={1.4} /></span>}
  </div>;
}

function OfficeContact({ person }: { person: OfficePerson }) {
  return <div className="space-y-3 text-sm text-slate-600">
    {person.email && <a href={`mailto:${person.email}`} className="flex items-center gap-3 break-all hover:text-[#173879]"><Mail className="h-4 w-4 shrink-0 text-[#b47c20]" />{person.email}</a>}
    {person.extension && <a href={`tel:${officePhone.replace(/\s/g, '')};ext=${person.extension}`} className="flex items-center gap-3 hover:text-[#173879]"><Phone className="h-4 w-4 shrink-0 text-[#b47c20]" />{officePhone} · Ext. {person.extension}</a>}
  </div>;
}

function OfficeMemberProfile({ person }: { person: OfficePerson }) {
  const [details, setDetails] = useState<Partial<OfficePerson> & { phone?: string; researchAreas?: string; hecApprovedSupervisor?: string }>({});
  useEffect(() => {
    if (!person.uafProfileId) return;
    const controller = new AbortController();
    fetch(`/api/faculty-staff?id=${encodeURIComponent(person.uafProfileId)}`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => { if (data.item) setDetails(data.item); })
      .catch(() => {});
    return () => controller.abort();
  }, [person.uafProfileId]);
  const profile = {
    ...details, ...person,
    image: person.image || details.image,
    education: person.education || details.education,
    specialization: person.specialization || details.specialization,
    phone: person.extension ? `${officePhone} · Ext. ${person.extension}` : details.phone,
    address: person.address || details.address || 'Office of the Vice Chancellor, University of Agriculture, Faisalabad'
  };
  return <DirectoryPersonProfile person={profile} backHref="/?page=vice-chancellor-office" directoryName="Vice Chancellor Office" />;
}

export function ViceChancellorOfficePage() {
  const [people, setPeople] = useState<OfficePerson[]>(officePeople);
  const [memberId, setMemberId] = useState('');
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setMemberId(new URLSearchParams(window.location.search).get('member') || '');
    const controller = new AbortController();
    fetch('/api/vice-chancellor-office', { cache: 'no-store', signal: controller.signal })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => { if (Array.isArray(data.items) && data.items.length) setPeople(data.items); })
      .catch(() => {})
      .finally(() => { if (!controller.signal.aborted) setLoaded(true); });
    return () => controller.abort();
  }, []);
  const leader = people.find((person) => person.id === 'vice-chancellor' || /^vice chancellor\b/i.test(person.designation));
  const staff = people.filter((person) => person !== leader);
  const selected = people.find((person) => person.id === memberId);
  if (memberId && !loaded) return <main className="min-h-screen bg-[#f1f3f5] p-10 text-[#173879]">Loading profile…</main>;
  if (memberId && !selected) return <main className="min-h-screen bg-[#f1f3f5] p-10"><p>Office member not found.</p><a className="mt-4 inline-block font-bold text-[#173879]" href="/?page=vice-chancellor-office">Back to Office Team</a></main>;
  if (selected) return <OfficeMemberProfile key={selected.id} person={selected} />;

  return <main className="min-h-screen bg-[#f4f6f8] text-[#10263a]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-[#c99738] bg-[#071b2d] sm:min-h-[430px]">
      <img src="/vice-chancellor-office-hero.jpg" alt="University campus building" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/60 via-[#071b2d]/25 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-6 py-14 text-white sm:px-10">
        <span className="inline-flex rounded-full border border-white/25 bg-[#071b2d]/50 px-4 py-2 text-xs font-bold uppercase tracking-[.17em] text-[#f4bb4b]">University Administration</span>
        <h1 className="mt-5 font-serif-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Office of the <span className="italic text-[#e8a62a]">Vice Chancellor</span></h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-white/95 sm:text-lg">Leadership and office contacts at the University of Agriculture, Faisalabad.</p>
      </div>
    </section>

    <div className="mx-auto max-w-7xl space-y-12 px-5 py-10 sm:px-10 sm:py-14">
      {leader && <section aria-labelledby="vc-heading" className="grid gap-6 rounded-2xl border border-[#dce3ea] bg-white p-5 shadow-sm lg:grid-cols-[minmax(240px,1fr)_1.7fr] lg:p-6">
        <OfficePortrait person={leader} featured />
        <div className="flex flex-col justify-center py-2 lg:px-4">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#a66d12]">University Leadership</p>
          <h2 id="vc-heading" className="mt-3 font-serif-heading text-3xl font-bold text-[#173879] sm:text-4xl">{leader.name}</h2>
          <p className="mt-2 text-lg font-semibold text-slate-600">{leader.designation}</p>
          <div className="my-5 h-px bg-slate-200" />
          <OfficeContact person={leader} />
          <a href={officeProfileHref(leader.id)} className="mt-5 inline-flex w-fit items-center gap-2 font-bold text-[#173879] hover:underline">View profile <ArrowRight className="h-4 w-4" /></a>
          <a href={vcBookingUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-[#173879] px-5 py-3 text-sm font-bold text-white hover:bg-[#071b2d]"><CalendarDays className="h-4 w-4 text-[#f4bb4b]" /> Schedule an appointment</a>
        </div>
      </section>}

      <section aria-labelledby="office-team-heading">
        <div className="mb-6"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a66d12]">Office directory</p><h2 id="office-team-heading" className="mt-2 text-2xl font-bold text-[#173879] sm:text-3xl">Office Team</h2></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {staff.map((person) => <article key={person.id} className="overflow-hidden rounded-2xl border border-[#dce3ea] bg-white shadow-sm">
            <OfficePortrait person={person} />
            <div className="p-5"><span className="inline-flex rounded-lg bg-[#e9effa] p-2 text-[#173879]"><UsersRound className="h-4 w-4" /></span><h3 className="mt-3 text-lg font-bold text-[#173879]">{person.name}</h3><p className="mt-1 min-h-10 text-sm text-slate-600">{person.designation}</p><div className="mt-4 border-t border-slate-100 pt-4"><OfficeContact person={person} /></div><a href={officeProfileHref(person.id)} className="mt-5 inline-flex w-full items-center justify-between rounded-xl bg-[#071b2d] px-4 py-3 text-sm font-bold text-white hover:bg-[#173879]">View profile <ArrowRight className="h-4 w-4 text-[#f4bb4b]" /></a></div>
          </article>)}
        </div>
      </section>

      <section className="grid gap-4 rounded-2xl border border-[#dce3ea] bg-white p-6 shadow-sm sm:grid-cols-2">
        <div className="flex items-start gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-[#b47c20]" /><div><h2 className="font-bold text-[#173879]">Office Location</h2><p className="mt-1 text-sm leading-6 text-slate-600">University of Agriculture, Agriculture University Road, Faisalabad, Pakistan 38000</p></div></div>
        <div className="flex items-start gap-3"><Clock3 className="mt-1 h-5 w-5 shrink-0 text-[#b47c20]" /><div><h2 className="font-bold text-[#173879]">Working Hours</h2><p className="mt-1 text-sm text-slate-600">Monday to Friday, 8:00 AM to 4:00 PM</p><a href="tel:+92419200161" className="mt-1 inline-block text-sm font-semibold text-[#173879]">{officePhone}</a></div></div>
      </section>
    </div>
  </main>;
}
