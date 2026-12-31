'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  CheckCircle2,
  GraduationCap,
  Leaf,
  Mail,
  MapPin,
  Microscope,
  Phone,
  School,
  ShieldCheck,
  Users,
} from 'lucide-react';

type Section = 'overview' | 'admissions' | 'staff' | 'schools';

const sections: { id: Section; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'admissions', label: 'Admissions & Programs' },
  { id: 'staff', label: 'Faculty & Staff' },
  { id: 'schools', label: 'Laboratory Schools' },
];

const degreePrograms = [
  'Biochemistry',
  'Botany',
  'Chemistry',
  'Physics',
  'Mathematics',
  'Statistics',
  'Zoology',
  'Computer Science',
  'Software Engineering',
  'English',
  'Rural Sociology',
];

const campuses = [
  { name: 'Laboratory Higher Secondary School (Boys)', location: 'Main UAF Campus', detail: 'Boys higher-secondary campus within UAF’s Laboratory Schools network.' },
  { name: 'Laboratory Higher Secondary School (Girls)', location: 'Main UAF Campus · Jail Road', detail: 'Established in 1979 and recognized by BISE Faisalabad; includes classrooms, laboratories, a library and play grounds.' },
  { name: 'Laboratory Junior School', location: 'Main UAF Campus', detail: 'Play Group to Grade 5, with a foundation stage, play field, outdoor activity areas and parent-teacher support.' },
  { name: 'Junior Laboratory Girls High School', location: 'PARS Campus · Jhang Road', detail: 'Opened in 2010; classes from nursery to Grade 8 for boys and girls, with Grade 9 and 10 coaching for girls.' },
  { name: 'Laboratory High School', location: 'Dera Ghazi Khan Campus', detail: 'UAF’s D.G. Khan campus extends the Laboratory Schools system with trained teaching staff and school facilities.' },
];

type FacultyMember = {
  name: string;
  role: string;
  email: string;
  phone?: string;
  qualification?: string;
  specialization?: string;
  researchAreas?: string;
};

const faculty: FacultyMember[] = [
  { name: 'Dr. Muhammad Anwar-ul-Haq', role: 'Principal', email: 'haq.gondal@uaf.edu.pk', phone: '+92 41 9201304 · Ext. 2910' },
  { name: 'Mr. Ahmad Adnan', role: 'Incharge / Lecturer', email: 'ahmed.adnan@uaf.edu.pk', phone: '+92 41 9330303 · Ext. 5052', qualification: 'MS', specialization: 'Image Processing', researchAreas: 'Medical image processing, IoT and blockchain' },
  { name: 'Dr. Muhammad Irfan Majeed', role: 'Associate Professor', email: 'irfan.majeed@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 5013' },
  { name: 'Dr. Muhammad Adnan Iqbal', role: 'Associate Professor', email: 'adnan.iqbal@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 5013' },
  { name: 'Dr. Haq Nawaz', role: 'Associate Professor', email: 'haq.nawaz@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 3309' },
  { name: 'Dr. Athar Mahmood', role: 'Associate Professor', email: 'athar.mahmood@uaf.edu.pk', phone: '+92 41 9200161 · Ext. 5027' },
  { name: 'Dr. Ateeq-ur-Rehman', role: 'Associate Professor', email: 'ateeq.rehman@uaf.edu.pk', phone: '+92 41 9330303 · Ext. 5014' },
  { name: 'Dr. Kashif Kamran', role: 'Associate Professor', email: 'k.kamran@uaf.edu.pk' },
  { name: 'Dr. Bilal Ramzan', role: 'Hostel Superintendent / Assistant Professor', email: 'bilal.ramzan@uaf.edu.pk', phone: '+92 41 9330303 · Ext. 2315' },
  { name: 'Dr. Muhammad Haroon Hamed', role: 'Associate Senior Tutor / Assistant Professor', email: 'haroon.hamed@uaf.edu.pk' },
  { name: 'Dr. Saadiya Zia', role: 'Assistant Professor', email: 'dr.saadiyazia@uaf.edu.pk' },
  { name: 'Dr. Arifa Mehreen', role: 'Assistant Professor', email: 'arifa.mehreen@uaf.edu.pk' },
];

export const CommunityCollegePage: React.FC<{ initialSection?: string }> = ({ initialSection }) => {
  const initial = sections.find((section) => section.id === initialSection)?.id ?? 'overview';
  const [active, setActive] = useState<Section>(initial);
  const [selectedFacultyEmail, setSelectedFacultyEmail] = useState<string | null>(null);
  const pageContentRef = useRef<HTMLElement>(null);
  const selectedFaculty = faculty.find((person) => person.email === selectedFacultyEmail) || null;

  useEffect(() => {
    const cards = pageContentRef.current?.querySelectorAll<HTMLElement>('article');
    if (!cards?.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting));
    }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [active, selectedFacultyEmail]);

  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const profile = params.get('profile');
      const section = params.get('section');
      setSelectedFacultyEmail(faculty.some((person) => person.email === profile) ? profile : null);
      if (sections.some((item) => item.id === section)) setActive(section as Section);
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const choose = (id: Section) => {
    setActive(id);
    setSelectedFacultyEmail(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('profile');
    if (id === 'overview') url.searchParams.delete('section');
    else url.searchParams.set('section', id);
    window.history.replaceState({}, '', url);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openFacultyProfile = (email: string) => {
    setSelectedFacultyEmail(email);
    setActive('staff');
    const url = new URL(window.location.href);
    url.searchParams.set('section', 'staff');
    url.searchParams.set('profile', email);
    window.history.pushState({}, '', url);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const returnToFaculty = () => {
    setSelectedFacultyEmail(null);
    const url = new URL(window.location.href);
    url.searchParams.set('section', 'staff');
    url.searchParams.delete('profile');
    window.history.replaceState({}, '', url);
  };

  return (
    <main className="min-h-screen bg-[#f5f7fa] font-sans text-slate-800">
      <section className="relative isolate h-[360px] overflow-hidden bg-[#071b2d] text-white sm:h-[430px] lg:h-[460px]">
        <img src="/community-college-building.jpg" alt="UAF Community College PARS campus building" className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_42%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06172a]/65 via-[#06172a]/35 to-[#06172a]/10" />
        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1370px] items-center px-5 sm:px-8">
          <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-white/20 bg-black/35 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.12em] text-amber-200 backdrop-blur-sm">
            <Leaf className="h-3.5 w-3.5" /> PARS · Faisalabad
          </div>
          <h1 className="max-w-5xl font-serif-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[39px]">
            UAF Community College <span className="font-medium italic text-[#f0b43c]">— {sections.find((section) => section.id === active)?.label}</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-white/90 sm:text-base">
            Quality education in agriculture, sciences and allied disciplines at the PARS campus.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold sm:text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/40 px-3 py-1.5"><Building2 className="h-3.5 w-3.5 text-amber-300" />Academic programs</span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/40 px-3 py-1.5"><Users className="h-3.5 w-3.5 text-amber-300" />Community learning</span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/40 px-3 py-1.5"><MapPin className="h-3.5 w-3.5 text-amber-300" />PARS campus</span>
          </div>
          </div>
        </div>
      </section>

      <div className="relative z-20 -mt-5 flex justify-center px-3">
        <nav aria-label="Community College sections" className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-[#d99a21] bg-[#071b2d] p-1.5 text-white shadow-[0_12px_24px_rgba(0,0,0,0.2)] sm:px-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => choose(section.id)}
              aria-current={active === section.id ? 'page' : undefined}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition sm:px-4 ${active === section.id ? 'bg-[#163887] text-white shadow-sm' : 'text-white hover:bg-white/10'}`}
            >
              {section.label}
            </button>
          ))}
        </nav>
      </div>

      <section ref={pageContentRef} data-profile-view={selectedFaculty ? 'true' : undefined} data-faculty-list={active === 'staff' && !selectedFaculty ? 'true' : undefined} className={`community-college-cards mx-auto px-4 pb-16 pt-14 sm:px-6 sm:pt-16 ${selectedFaculty ? 'max-w-[1260px]' : 'max-w-[1130px]'}`}>

        {active === 'overview' && (
          <div className="space-y-8">
            <div className="grid gap-5 rounded-xl border border-slate-200 border-l-4 border-l-[#163887] bg-white p-5 shadow-sm sm:grid-cols-[1fr_300px] sm:p-6">
              <article className="min-w-0">
                <div className="mb-3 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-[#163887]"><Building2 className="h-5 w-5" /></span>
                  <div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Established 2008</p><h3 className="text-lg font-bold text-[#163887]">A college serving its community</h3></div>
                </div>
                <p className="text-[13px] leading-[1.65] text-slate-700">
                  The University of Agriculture, Faisalabad established its Community College at the Postgraduate Agricultural Research Station (PARS), near Airport Chowk on Jhang Road, Faisalabad. Its purpose is to provide quality education and develop skilled people in agriculture, basic sciences and allied disciplines for public and private sector work.
                </p>
                <p className="mt-3 text-[13px] leading-[1.65] text-slate-700">
                  The college was created to widen access for students from rural communities, including students across Punjab’s 36 districts. Admissions are merit based, with district domicile used in final confirmation where applicable. Morning and evening study options and scholarship support are part of the college’s published approach.
                </p>
              </article>

              <figure className="group relative min-h-[220px] overflow-hidden rounded-lg border border-slate-200 bg-[#163887] sm:min-h-[250px]">
                <img src="/community-college-building.jpg" alt="The UAF Community College PARS campus building" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071b2d]/90 via-transparent to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-3.5 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[.18em] text-amber-300">PARS Campus</p>
                  <p className="mt-1 text-sm font-bold">UAF Community College</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/85"><MapPin className="h-3.5 w-3.5" /> Near Airport Chowk, Jhang Road</p>
                </figcaption>
              </figure>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { icon: Building2, label: 'Campus', value: 'PARS, Faisalabad' },
                { icon: GraduationCap, label: 'Study options', value: 'Morning & evening' },
                { icon: Users, label: 'Community reach', value: 'Across Punjab' },
              ].map(({ icon: Icon, label, value }) => <article key={label} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-[#163887]"><Icon className="h-5 w-5" /></span><div><p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">{label}</p><p className="mt-1 text-sm font-bold text-slate-900">{value}</p></div></article>)}
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                { icon: Microscope, title: 'Learning with facilities', body: 'The campus includes a spacious academic building and equipped laboratories to support academic work and practical learning.' },
                { icon: BookOpen, title: 'Academic breadth', body: 'Programs span agriculture and allied subjects, basic sciences, computing, languages and professional education.' },
                { icon: Users, title: 'Student support', body: 'Hostel arrangements are managed through wardens, while the Directorate of Students’ Affairs supports student concerns and co-curricular activities.' },
              ].map(({ icon: Icon, title, body }) => (
                <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-50 text-[#a8740e]"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 text-lg font-bold text-[#163887]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
                </article>
              ))}
            </div>

            <article className="rounded-xl border border-slate-200 border-l-4 border-l-[#163887] bg-white p-6 shadow-sm sm:p-7">
              <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#a8740e]">Vision & objectives</p>
              <h3 className="mt-2 max-w-3xl text-xl font-bold text-[#163887]">Helping students grow into confident, responsible contributors</h3>
              <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">UAF describes a welcoming and supportive learning environment where students can develop their potential, celebrate achievement, respect others and contribute to society. The college aims to provide diverse, challenging education through effective teaching and learning, while promoting personal development and social responsibility.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {['Innovative teaching and learning', 'Confidence, character and personal growth', 'Skills for agriculture and rural development'].map((item) => <p key={item} className="flex items-start gap-2 text-sm font-semibold text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b98116]" />{item}</p>)}
              </div>
            </article>
          </div>
        )}

        {active === 'admissions' && (
          <div className="space-y-7">
            <article className="rounded-xl border border-slate-200 border-l-4 border-l-[#163887] bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-widest text-[#a8740e]">Academic pathways</p><h3 className="mt-2 text-2xl font-bold text-[#163887]">Programs listed for UAF Community College, PARS</h3><p className="mt-3 leading-7 text-slate-600">UAF’s published overview and current admission information describe undergraduate, postgraduate and professional study. Program availability and eligibility can change by admission session.</p></div>
              </div>
            </article>
            <div className="grid gap-5 lg:grid-cols-2">
              <article className="rounded-xl border border-slate-200 border-l-4 border-l-[#163887] bg-white p-6 shadow-sm sm:p-8">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-[#163887]"><GraduationCap className="h-5 w-5" /></span>
                <h3 className="mt-4 text-xl font-bold text-[#163887]">Undergraduate programs</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Recent UAF Community College admission information lists these BS subjects. The available morning/evening mode depends on the program and session.</p>
                <div className="mt-5 grid gap-2 sm:grid-cols-2">{degreePrograms.map((program) => <div key={program} className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />BS {program}</div>)}</div>
                <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">The 2026–27 entry-test notice also lists an Associate Degree in Renewable Energy Technologies. Check the official notice for the current offering and requirements.</p>
              </article>
              <div className="space-y-5">
                {[
                  { title: 'Postgraduate study', body: 'M.Phil. programs are listed in Botany, Chemistry, Physics and Zoology, with morning and evening options described in UAF’s college overview.' },
                  { title: 'Professional and other programs', body: 'The college overview lists a B.Ed. 1.5-year weekend program, associated/master’s weekend study, community development programs and diplomas. UAF’s prospectus also describes Modern Agriculture Technology (MAT) and the English Access program.' },
                  { title: 'How to apply', body: 'Admissions are merit based. Use UAF’s current admission notice to confirm eligibility, entry-test requirements, application method, deadlines and fee information for the session you are applying to.' },
                ].map((item) => <article key={item.title} className="rounded-xl border border-slate-200 border-l-4 border-l-[#163887] bg-white p-6 shadow-sm"><h3 className="text-lg font-bold text-[#163887]">{item.title}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{item.body}</p></article>)}
              </div>
            </div>
          </div>
        )}

        {active === 'staff' && selectedFaculty && (
          <div>
            <article className="grid gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-[275px_1fr] sm:p-7 lg:gap-7 lg:p-8">
              <div className="space-y-3">
                <div className="flex min-h-[220px] flex-col items-center justify-center rounded-lg border border-slate-200 bg-gradient-to-br from-[#f1f5fb] to-white p-5 text-center">
                  <div className="grid h-32 w-32 place-items-center rounded-full border-[3px] border-[#163887] bg-[#edf3fb] text-center shadow-[0_0_0_4px_#e8a62a]"><span className="px-4 text-xs font-bold uppercase tracking-wider text-[#163887]/70">Faculty photo</span></div>
                  <span className="mt-4 text-[10px] font-semibold text-slate-500">Photo can be added later</span>
                </div>
                <div className="space-y-2 rounded-lg border border-slate-200 border-l-4 border-l-[#163887] bg-white p-4 text-xs text-slate-700">
                  <a href={`mailto:${selectedFaculty.email}`} className="flex items-start gap-2 break-all font-semibold text-[#176b62] hover:underline"><Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#163887]" />{selectedFaculty.email}</a>
                  {selectedFaculty.phone && <p className="flex items-start gap-2"><Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#163887]" />{selectedFaculty.phone}</p>}
                  <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#163887]" />UAF Community College, PARS, Jhang Road, Faisalabad</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#a8740e]">Faculty Profile</p>
                <h2 className="mt-1 text-2xl font-extrabold leading-tight text-[#102a43] sm:text-3xl">{selectedFaculty.name}</h2>
                <p className="mt-1 text-sm font-bold text-slate-800">{selectedFaculty.role}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                  <span><strong className="text-[#163887]">Education:</strong> {selectedFaculty.qualification || 'Not listed in the published directory'}</span>
                  <span><strong className="text-[#163887]">Specialization:</strong> {selectedFaculty.specialization || 'Not listed in the published directory'}</span>
                </div>
                <h3 className="mt-5 border-b border-slate-200 pb-2 text-base font-bold text-[#102a43]">Biography &amp; Academic Profile</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">UAF’s public directory lists {selectedFaculty.name} as {selectedFaculty.role} at Community College PARS. This profile presents the role and contact information available from the university directory.</p>

                <article className="mt-4 rounded-lg border border-blue-200 border-l-4 border-l-[#163887] bg-blue-50/60 p-4">
                  <h3 className="text-[10px] font-extrabold uppercase tracking-wide text-[#102a43]">Research Areas &amp; Academic Focus</h3>
                  <p className="mt-1.5 text-sm font-semibold leading-5 text-slate-700">{selectedFaculty.researchAreas || 'Further research and supervision details are not listed in the public directory.'}</p>
                </article>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <article className="rounded-lg border border-slate-200 border-l-4 border-l-[#163887] bg-white p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[#163887]">Academic Instruction &amp; Research</p>
                    <h3 className="mt-1 text-sm font-bold text-[#102a43]">{selectedFaculty.role}</h3>
                    <p className="mt-2 text-xs leading-5 text-slate-600">Community College PARS · University of Agriculture, Faisalabad</p>
                  </article>
                  <article className="rounded-lg border border-slate-200 border-l-4 border-l-[#163887] bg-white p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[#163887]">Institutional Contact</p>
                    <h3 className="mt-1 text-sm font-bold text-[#102a43]">UAF Community College, PARS</h3>
                    <p className="mt-2 text-xs leading-5 text-slate-600">For current academic details, contact the faculty member using the published UAF email above.</p>
                  </article>
                </div>
              </div>
            </article>
          </div>
        )}

        {active === 'staff' && !selectedFaculty && (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {faculty.map((person) => (
                <article key={person.email} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-[#e9f0f7] via-[#f7f9fc] to-[#dce6f2]">
                    <div className="absolute inset-3 rounded-lg border border-white/80" />
                    <div className="flex flex-col items-center gap-2 text-center">
                      <span className="grid h-14 w-14 place-items-center rounded-full border border-white bg-white text-[10px] font-bold uppercase tracking-wider text-[#163887]/65 shadow-sm">Photo</span>
                      <span className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#163887]/60">Add faculty image</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-base font-bold leading-5 text-[#163887]">{person.name}</h4>
                    <p className="mt-1 text-sm text-slate-500">{person.role}</p>
                    {person.phone && <p className="mt-4 text-xs text-slate-500">{person.phone}</p>}
                    <a href={`mailto:${person.email}`} className="mt-2 inline-block break-all text-sm font-semibold text-[#176b62] hover:underline">{person.email}</a>
                    <button type="button" onClick={() => openFacultyProfile(person.email)} className="mt-4 inline-flex w-full items-center gap-1.5 border-t border-slate-100 pt-3 text-left text-xs font-bold text-[#163887] hover:underline">View Profile <ArrowUpRight className="h-3.5 w-3.5" /></button>
                  </div>
                </article>
              ))}
          </div>
        )}

        {active === 'schools' && (
          <div className="space-y-5">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#a8740e]">UAF school network</p>
              <h2 className="mt-2 text-2xl font-bold text-[#163887]">Laboratory Schools &amp; College System</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">UAF established its Laboratory School System in 1966 under the supervision of former Vice Chancellor Dr. Zafar Ali Hashmi. It supports academic and personal development, and gives agriculture graduates and postgraduate students an educational setting connected with research. The system was upgraded to the Laboratory School &amp; College System in 2012.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ['1966', 'Laboratory School System established'],
                  ['1969', 'Junior Laboratory School began'],
                  ['1979', 'Laboratory Girls High School began'],
                  ['2012', 'Upgraded to School & College System'],
                ].map(([year, detail]) => <div key={year} className="rounded-lg border border-blue-100 bg-blue-50/60 p-3"><p className="text-lg font-bold text-[#163887]">{year}</p><p className="mt-1 text-xs leading-5 text-slate-600">{detail}</p></div>)}
              </div>
            </article>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {campuses.map((campus, index) => <article key={campus.name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><span className="text-[10px] font-bold uppercase tracking-widest text-[#a8740e]">Campus {String(index + 1).padStart(2, '0')}</span><h3 className="mt-2 text-base font-bold leading-6 text-[#163887]">{campus.name}</h3><p className="mt-2 flex items-center gap-2 text-xs font-semibold text-slate-500"><MapPin className="h-3.5 w-3.5 text-[#176b62]" />{campus.location}</p><p className="mt-3 text-sm leading-6 text-slate-600">{campus.detail}</p></article>)}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="flex items-center gap-2 text-base font-bold text-[#163887]"><School className="h-5 w-5 text-[#b98116]" />Learning &amp; facilities</h3><p className="mt-3 text-sm leading-6 text-slate-600">UAF lists laboratories, libraries, computer rooms, furnished classrooms, playgrounds and outdoor activity areas across its campuses. The system offers school education through intermediate level and uses English as a medium of instruction.</p></article>
              <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="flex items-center gap-2 text-base font-bold text-[#163887]"><GraduationCap className="h-5 w-5 text-[#b98116]" />Student development</h3><p className="mt-3 text-sm leading-6 text-slate-600">The system promotes academic achievement, confidence, character and social responsibility. Students have received awards and scholarships through BISE Faisalabad, and co-curricular activities and parent involvement support their growth.</p></article>
            </div>
          </div>
        )}

      </section>
    </main>
  );
};
