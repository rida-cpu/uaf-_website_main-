'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, Clock3, Mail, MapPin, Phone, UserRound } from 'lucide-react';
import { DirectoryPersonProfile } from './DirectoryPersonProfile';
import { initialProViceChancellorOffice, type ProViceChancellorMember, type ProViceChancellorOffice } from '../lib/proViceChancellorOffice';

function Portrait({ person }: { person: ProViceChancellorMember }) {
  const [failed, setFailed] = useState(false);
  return <div className="flex h-48 items-center justify-center overflow-hidden bg-[#e8edf4] text-[#173879]">
    {person.image && !failed ? <img src={person.image} alt={person.name} onError={() => setFailed(true)} className="h-full w-full object-contain" /> : <UserRound className="h-16 w-16 text-[#173879]/50" strokeWidth={1.3} />}
  </div>;
}

export function ProViceChancellorOfficePage() {
  const [office, setOffice] = useState<ProViceChancellorOffice>(initialProViceChancellorOffice);
  const [memberId, setMemberId] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    setMemberId(new URLSearchParams(window.location.search).get('member') || '');
    const controller = new AbortController();
    fetch('/api/pro-vice-chancellor-office', { cache: 'no-store', signal: controller.signal })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => { if (data.leader && Array.isArray(data.staff)) setOffice(data); })
      .catch(() => { if (!controller.signal.aborted) setError(true); })
      .finally(() => { if (!controller.signal.aborted) setLoaded(true); });
    return () => controller.abort();
  }, []);
  const hasLeader = Boolean(office.leader?.name?.trim());
  const members = [...(hasLeader ? [office.leader] : []), ...office.staff];
  const selected = members.find((person) => person.id === memberId);
  if (!loaded) return <main className="min-h-screen bg-[#f4f6f8] p-10 text-[#173879]">Loading office…</main>;
  if (error) return <main className="min-h-screen bg-[#f4f6f8] p-10 text-[#173879]"><p>Office information is temporarily unavailable.</p><button onClick={() => window.location.reload()} className="mt-4 font-bold underline">Try again</button></main>;
  if (selected) return <DirectoryPersonProfile key={selected.id} person={{ ...selected, address: selected.address || office.address }} backHref="/?page=pro-vice-chancellor-office" directoryName="Pro-Vice Chancellor Office" />;
  const profileLink = (id: string) => `/?page=pro-vice-chancellor-office&member=${encodeURIComponent(id)}`;

  return <main className="min-h-screen bg-[#f4f6f8] text-[#10263a]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-[#c99738] bg-[#071b2d] sm:min-h-[430px]">
      <img src="/vice-chancellor-office-hero.jpg" alt="University campus building" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/60 via-[#071b2d]/25 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-6 py-14 text-white sm:px-10">
        <span className="inline-flex rounded-full border border-white/25 bg-[#071b2d]/50 px-4 py-2 text-xs font-bold uppercase tracking-[.17em] text-[#f4bb4b]">University Administration</span>
        <h1 className="mt-5 font-serif-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Office of the <span className="italic text-[#e8a62a]">Pro-Vice Chancellor</span></h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-white/95 sm:text-lg">Leadership and contact information for the Pro-Vice Chancellor’s Office at UAF.</p>
      </div>
    </section>
    {members.length > 0 && <div className="mx-auto max-w-7xl space-y-12 px-5 py-10 sm:px-10 sm:py-14">
      {memberId && !selected && <p className="rounded-xl bg-white p-4 text-sm text-slate-600">Member profile unavailable. <a href="/?page=pro-vice-chancellor-office" className="font-bold text-[#173879]">Return to the office</a></p>}
      {hasLeader && <section className="grid overflow-hidden rounded-2xl border border-[#dce3ea] bg-white shadow-sm md:grid-cols-[minmax(240px,1fr)_1.8fr]">
        <Portrait key={office.leader.id + (office.leader.image || '')} person={office.leader} />
        <div className="p-6 sm:p-8"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a66d12]">University Leadership</p><h2 className="mt-3 font-serif-heading text-3xl font-bold text-[#173879] sm:text-4xl">{office.leader.name}</h2><p className="mt-2 text-lg font-semibold text-slate-600">{office.leader.designation}</p>
          {office.leader.biography && <p className="mt-4 leading-7 text-slate-600">{office.leader.biography}</p>}
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600">{office.leader.email && <a href={`mailto:${office.leader.email}`} className="inline-flex items-center gap-2 hover:text-[#173879]"><Mail className="h-4 w-4 text-[#a66d12]" />{office.leader.email}</a>}{office.leader.phone && <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4 text-[#a66d12]" />{office.leader.phone}</span>}</div>
          <a href={profileLink(office.leader.id)} className="mt-5 inline-flex items-center gap-2 font-bold text-[#173879] hover:underline">View profile <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>}
      {office.staff.length > 0 && <section><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a66d12]">Office directory</p><h2 className="mb-6 mt-2 text-3xl font-bold text-[#173879]">Office Team</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{office.staff.map((person) => <article key={person.id} className="overflow-hidden rounded-2xl border border-[#dce3ea] bg-white shadow-sm"><Portrait person={person} /><div className="p-5"><h3 className="text-lg font-bold text-[#173879]">{person.name}</h3><p className="mt-1 text-sm text-slate-600">{person.designation}</p><a href={profileLink(person.id)} className="mt-4 inline-flex items-center gap-2 font-bold text-[#173879] hover:underline">View profile <ArrowRight className="h-4 w-4" /></a></div></article>)}</div></section>}
      <section className="grid gap-5 rounded-2xl border border-[#dce3ea] bg-white p-6 shadow-sm sm:grid-cols-2">
        <div className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-[#a66d12]" /><div><h2 className="font-bold text-[#173879]">Office Location</h2><p className="mt-1 text-sm leading-6 text-slate-600">{office.address}</p></div></div>
        <div className="flex gap-3"><Clock3 className="h-5 w-5 shrink-0 text-[#a66d12]" /><div><h2 className="font-bold text-[#173879]">Working Hours</h2><p className="mt-1 text-sm text-slate-600">{office.hours}</p><p className="mt-2 text-sm font-semibold text-[#173879]">{office.phone}</p></div></div>
      </section>
    </div>}
  </main>;
}
