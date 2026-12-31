'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FacultyProfileDetailPage } from './FacultyProfileDetailPage';
import type { StaffMember } from './FacultyPortalPage';

export interface PersonRecord {
  name: string; designation: string; phone?: string; email?: string; photoUrl?: string | null;
  qualification?: string; specialization?: string; researchAreas?: string; address?: string;
  secondaryEmail?: string; hecApprovedSupervisor?: string; departmentName: string; facultyName?: string;
}

export const PeopleProfileView: React.FC<{ person: PersonRecord; onBack: () => void; onNavigate?: (section: string) => void; showSectionNavigation?: boolean }> = ({ person, onBack, onNavigate, showSectionNavigation = false }) => {
  const [openMenu, setOpenMenu] = useState<'offices' | 'more' | null>(null);
  const navigateTo = (section: string) => onNavigate?.(section);
  const member: StaffMember = {
    name: person.name, designation: person.designation,
    qualification: person.qualification || 'Not provided',
    specialization: person.specialization || person.designation,
    researchAreas: person.researchAreas,
    address: person.address,
    email: person.email || 'Not provided', phone: person.phone || 'Not provided',
    secondaryEmail: person.secondaryEmail,
    image: person.photoUrl || undefined, hecApprovedSupervisor: person.hecApprovedSupervisor || 'Not provided',
  };
  return <>
    <section className="relative flex min-h-[380px] w-full items-center overflow-hidden border-b border-[#c99738]/40 bg-[#071b2d] text-white sm:min-h-[440px]">
      <div className="absolute inset-0"><img src="/uaf-main-historic-campus.jpg" alt="Historic University of Agriculture Faisalabad campus building" className="h-full w-full scale-105 object-cover object-center"/><div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/55 via-[#071b2d]/35 to-[#071b2d]/15"/></div>
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-10 text-left sm:px-6 sm:py-14 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 shadow-sm backdrop-blur-md"><span className="h-2 w-2 rounded-full bg-[#e8a62a]"/>{person.departmentName}</div>
          <h1 className="font-serif-heading text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-lg sm:text-4xl lg:text-[42px]">Faculty &amp; Staff <span className="font-medium italic text-[#e8a62a]">Profile</span></h1>
          <p className="max-w-2xl text-sm font-medium leading-relaxed text-white drop-shadow-md sm:text-base">{person.designation} · University of Agriculture, Faisalabad</p>
        </div>
      </div>
    </section>
    {showSectionNavigation && <div className="relative z-30 -mt-6 flex justify-center px-3 sm:-mt-7">
      <nav aria-label="DFA&UA sections" className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border-2 border-[#c99738]/80 bg-[#071b2d] px-2.5 py-1.5 text-xs font-bold text-white shadow-[0_12px_32px_rgba(7,27,45,0.4)] sm:gap-1.5 sm:rounded-full sm:px-4 sm:py-2 sm:text-[13px]">
        <button type="button" onClick={() => navigateTo('overview')} className="shrink-0 rounded-full px-3 py-2 transition hover:bg-[#163887] sm:px-3.5">Overview</button>
        <button type="button" onClick={onBack} aria-current="page" className="shrink-0 rounded-full bg-[#163887] px-3 py-2 shadow-md ring-1 ring-blue-400/50 sm:px-3.5">Administration and Staff</button>
        <button type="button" onClick={() => navigateTo('financial-assistance')} className="shrink-0 rounded-full px-3 py-2 transition hover:bg-[#163887] sm:px-3.5">Financial Assistance</button>
        <div className="relative">
          <button type="button" aria-haspopup="menu" aria-expanded={openMenu === 'offices'} onClick={() => setOpenMenu(openMenu === 'offices' ? null : 'offices')} className={`flex items-center gap-1.5 rounded-full px-3 py-2 transition sm:px-3.5 ${openMenu === 'offices' ? 'bg-[#163887]' : 'hover:bg-[#163887]'}`}>Offices <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMenu === 'offices' ? 'rotate-180' : ''}`}/></button>
          {openMenu === 'offices' && <div role="menu" className="absolute left-0 top-full z-50 w-72 pt-2"><div className="overflow-hidden rounded-2xl border border-[#c99738]/50 bg-[#071b2d] py-2 text-white shadow-2xl">{[['office-sfa', 'Student Financial Assistance Office'], ['office-advancement', 'University Advancement & Alumni Office'], ['office-career', 'Office of Career Services'], ['office-career-contact', 'Career Services Contact Us']].map(([section, label]) => <button key={section} type="button" role="menuitem" onClick={() => { setOpenMenu(null); navigateTo(section); }} className="block w-full px-4 py-3 text-left text-sm font-semibold hover:bg-[#163887]">{label}</button>)}</div></div>}
        </div>
        <div className="relative">
          <button type="button" aria-haspopup="menu" aria-expanded={openMenu === 'more'} onClick={() => setOpenMenu(openMenu === 'more' ? null : 'more')} className={`flex items-center gap-1.5 rounded-full px-3 py-2 transition sm:px-3.5 ${openMenu === 'more' ? 'bg-[#163887]' : 'hover:bg-[#163887]'}`}>More <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMenu === 'more' ? 'rotate-180' : ''}`}/></button>
          {openMenu === 'more' && <div role="menu" className="absolute right-0 top-full z-50 w-72 pt-2"><div className="overflow-hidden rounded-2xl border border-[#c99738]/50 bg-[#071b2d] py-2 text-white shadow-2xl">{[['defaulter-scholars', 'Defaulter Scholars'], ['application-forms', 'Scholarship & Application Forms'], ['zakat', 'Zakat Account for Scholarships'], ['calendar', 'UAF Scholarship Calendar'], ['disabled-services', 'Services for Disable People']].map(([section, label]) => <button key={section} type="button" role="menuitem" onClick={() => { setOpenMenu(null); navigateTo(section); }} className="block w-full px-4 py-3 text-left text-sm font-semibold hover:bg-[#163887]">{label}</button>)}<a role="menuitem" href="https://www.peef.org.pk/" target="_blank" rel="noopener noreferrer" className="block w-full px-4 py-3 text-left text-sm font-semibold hover:bg-[#163887]">PEEF ↗</a></div></div>}
        </div>
      </nav>
    </div>}
    <FacultyProfileDetailPage member={member} portraitUrl={person.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'} phoneNum={person.phone || 'Not provided'} departmentName={person.departmentName} departmentShortLabel={person.departmentName} facultyName={person.facultyName || 'University Administration'} showBackBtn onBack={onBack} showJournalsAndArticles={false}/>
  </>;
};
