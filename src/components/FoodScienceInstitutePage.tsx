'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, Search, UserRound } from 'lucide-react';
import { DirectoryPersonProfile, type DirectoryProfile } from './DirectoryPersonProfile';
import { NifsatSectionContent } from './NifsatSectionContent';
import { getPageSection, sectionPagePath } from '../lib/routePaths';
import { useManagedFacultyDirectory } from '../services/facultyDirectory';

type Member = DirectoryProfile & { id: string };
const href = (section: string) => sectionPagePath('food-science-institute', section);
const tabs = [
  ['faculty-home', 'Faculty Home'], ['overview', 'Overview'], ['director', 'The Director General'],
  ['objectives', 'Objectives'], ['sections', 'Sections'], ['faculty-staff', 'Faculty and Staff'],
  ['program-courses', 'Program & Courses'], ['careers', 'Career Opportunities'], ['collaboration', 'Collaboration'],
  ['mou', 'Memorandum of Understanding'], ['internship', 'Internship Program'], ['achievements', 'Significant Achievements'],
  ['laboratories', 'Laboratories'], ['research', 'Research'], ['development', 'Development Project'],
  ['publications', 'Publications'], ['society', 'Societies'],
];
const researchTabs = [['research-achievements', 'Research Achievements'], ['research-projects', 'Research Projects']];
const societyTabs = [['professional-society', 'Pakistan Society of Food Scientists & Technologists'], ['student-society', 'Society of Food Scientists']];

function MemberCard({ person }: { person: Member }) {
  const [failed, setFailed] = useState(false);
  return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex h-44 items-center justify-center overflow-hidden rounded-xl bg-[#e8edf4]">{person.image && !failed ? <img src={person.image} alt={person.name} onError={() => setFailed(true)} className="h-full w-full object-contain" /> : <UserRound className="h-14 w-14 text-[#173879]/40" />}</div>
    <h3 className="mt-4 text-lg font-bold text-[#173879]">{person.name}</h3><p className="text-sm text-slate-600">{person.designation}</p>
    <a href={href('faculty-staff') + '?member=' + person.id} className="mt-4 inline-flex items-center gap-2 font-semibold text-[#173879] hover:underline">View profile <ArrowRight className="h-4 w-4" /></a>
  </article>;
}

export function FoodScienceInstitutePage() {
  const members = useManagedFacultyDirectory('food-nifsat');
  const params = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search);
  const requested = getPageSection('food-science-institute');
  const section = requested === 'research' ? 'research-achievements' : requested;
  const selected = section === 'faculty-staff' ? members.find(p => p.id === params.get('member')) : undefined;
  const [search, setSearch] = useState('');
  const [more, setMore] = useState(false);
  const [activeSub, setActiveSub] = useState<string | null>(null);
  const [pinnedSub, setPinnedSub] = useState<string | null>(null);
  const [pinned, setPinned] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const submenuRef = useRef<HTMLDivElement>(null);
  const [submenuTop, setSubmenuTop] = useState(0);
  useLayoutEffect(() => {
    if (!more || !activeSub) return;
    const positionSubmenu = () => {
      const menu = menuRef.current;
      const submenu = submenuRef.current;
      const item = menu?.querySelector<HTMLElement>('[data-submenu-parent="' + activeSub + '"]');
      if (!menu || !submenu || !item) return;
      const menuRect = menu.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      const height = submenu.getBoundingClientRect().height;
      const availableBelow = window.innerHeight - itemRect.top - 8;
      const preferred = availableBelow >= height ? itemRect.top : itemRect.bottom - height;
      const viewportTop = Math.max(8, Math.min(preferred, window.innerHeight - height - 8));
      setSubmenuTop(viewportTop - menuRect.top);
    };
    positionSubmenu();
    window.addEventListener('resize', positionSubmenu);
    window.addEventListener('scroll', positionSubmenu, true);
    return () => {
      window.removeEventListener('resize', positionSubmenu);
      window.removeEventListener('scroll', positionSubmenu, true);
    };
  }, [more, activeSub]);

  if (selected) return <DirectoryPersonProfile person={selected} backHref={href('faculty-staff')} directoryName="NIFSAT Faculty and Staff" />;
  const label = [...tabs, ...researchTabs, ...societyTabs].find(([id]) => id === section)?.[1] || 'Overview';
  const matches = members.filter(p => (p.name + ' ' + (p.designation || '') + ' ' + (p.specialization || '')).toLowerCase().includes(search.toLowerCase()));
  const isActive = (id: string) => id === section || (id === 'research' && section.startsWith('research-')) || (id === 'society' && section.endsWith('-society'));
  return <main className="min-h-screen bg-[#f1f3f5] text-[#10263a]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden border-b border-[#c99738] bg-[#071b2d] sm:min-h-[430px]">
      <img src="/faculty-nifsat-building.jpg" alt="National Institute of Food Science and Technology building" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/85 via-[#071b2d]/60 to-[#071b2d]/25" />
      <div className="relative mx-auto w-full max-w-[1800px] px-6 py-20 text-white sm:px-12">
        <span className="inline-flex rounded-full border border-white/25 bg-[#071b2d]/60 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#f8bb37]">Faculty of Food, Nutrition & Home Sciences</span>
        <h1 className="mt-6 max-w-5xl font-serif-heading text-4xl font-bold leading-tight sm:text-6xl">National Institute of <em className="text-[#f5b52e]">Food Science & Technology</em></h1>
        <p className="mt-5 max-w-3xl text-base leading-8 sm:text-xl">Education, research and industry links in food science and human nutrition.</p>
      </div>
    </section>
    <nav aria-label="NIFSAT navigation" className="relative z-10 mx-auto -mt-7 flex w-fit max-w-[96%] flex-wrap justify-center gap-1 rounded-[28px] border border-[#c99738] bg-[#0b2030] p-2 shadow-xl">
      {tabs.slice(0, 5).map(([id, text]) => <a key={id} href={id === 'faculty-home' ? '/faculty/fac-food/overview' : href(id)} aria-current={isActive(id) ? 'page' : undefined} className={`rounded-full px-4 py-3 text-sm font-semibold text-white ${isActive(id) ? 'bg-[#203f87] ring-1 ring-[#527ac2]' : 'hover:bg-white/10'}`}>{text}</a>)}
      <div className="relative" onMouseEnter={() => { if (window.matchMedia('(hover: hover)').matches) setMore(true); }} onMouseLeave={() => { if (!pinned) { setMore(false); setActiveSub(null); } else setActiveSub(pinnedSub); }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) { setMore(false); setActiveSub(null); setPinnedSub(null); setPinned(false); } }} onKeyDown={e => { if (e.key === 'Escape') { setMore(false); setActiveSub(null); setPinnedSub(null); setPinned(false); } }}>
        <button type="button" aria-expanded={more} onClick={() => { if (pinned) { setPinned(false); setMore(false); setActiveSub(null); setPinnedSub(null); } else { setPinned(true); setMore(true); } }} className={`flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white ${tabs.slice(5).some(([id]) => isActive(id)) ? 'bg-[#203f87]' : 'hover:bg-white/10'}`}>More <ChevronDown className="h-4 w-4" /></button>
        {more && <div ref={menuRef} className="absolute right-0 top-full z-20 w-72 pt-2">
          <div className="max-h-[60vh] overflow-y-auto rounded-2xl border border-[#c99738]/60 bg-[#0b2030] p-2 shadow-xl">
            {tabs.slice(5).map(([id, text]) => id === 'research' || id === 'society' ? <div key={id} onMouseEnter={() => setActiveSub(id)} onFocus={() => setActiveSub(id)}>
              <button type="button" data-submenu-parent={id} aria-expanded={activeSub === id} aria-controls={activeSub === id ? 'nifsat-submenu' : undefined} onClick={() => { if (pinnedSub === id) { setPinnedSub(null); setActiveSub(null); } else { setPinnedSub(id); setActiveSub(id); setPinned(true); } }} className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-white hover:bg-[#203f87] ${activeSub === id || isActive(id) ? 'bg-[#203f87]' : ''}`}>{text} <ChevronRight className="h-4 w-4 text-[#f5b52e]" /></button>
            </div> : <a key={id} href={href(id)} onMouseEnter={() => setActiveSub(pinnedSub)} className={`block rounded-lg px-3 py-2.5 text-sm font-semibold text-white hover:bg-[#203f87] ${isActive(id) ? 'bg-[#203f87]' : ''}`}>{text}</a>)}
          </div>
          {activeSub && <>
            <div ref={submenuRef} id="nifsat-submenu" style={{ top: submenuTop }} className="absolute right-full hidden w-72 pr-2 sm:block">
              <div className="max-h-[60vh] overflow-y-auto rounded-2xl border border-[#c99738]/60 bg-[#0b2030] p-2 shadow-xl">
                {(activeSub === 'research' ? researchTabs : societyTabs).map(([sub, title]) => <a key={sub} href={href(sub)} className={`block rounded-lg px-3 py-3 text-sm font-semibold text-white hover:bg-[#203f87] focus:bg-[#203f87] ${section === sub ? 'bg-[#203f87]' : ''}`}>{title}</a>)}
              </div>
            </div>
            <div className="mt-2 rounded-2xl border border-[#c99738]/60 bg-[#0b2030] p-2 shadow-xl sm:hidden">
              {(activeSub === 'research' ? researchTabs : societyTabs).map(([sub, title]) => <a key={sub} href={href(sub)} className="block rounded-lg px-3 py-3 text-sm font-semibold text-white hover:bg-[#203f87]">{title}</a>)}
            </div>
          </>}
        </div>}
      </div>
    </nav>
    <div className="mx-auto max-w-[1600px] px-5 pb-14 pt-9 sm:px-10">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66d12]">NIFSAT</p>
      <h2 className="mb-6 mt-2 text-3xl font-bold text-[#173879] sm:text-4xl">{label}</h2>
      {section === 'faculty-staff' ? <>
        <label className="mb-5 flex max-w-xl items-center gap-3 rounded-xl border border-slate-300 bg-white px-4"><Search className="h-5 w-5 text-[#173879]" /><input aria-label="Search faculty" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or specialization" className="w-full py-3 outline-none" /></label>
        <p className="mb-4 text-sm text-slate-600">{matches.length} members</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{matches.map(p => <MemberCard key={p.id} person={p} />)}</div>
      </> : <>
        <NifsatSectionContent section={section} />
        {section === 'overview' && <a href={href('faculty-staff')} className="mt-7 inline-flex items-center gap-2 font-bold text-[#173879] hover:underline">Meet the faculty and staff <ArrowRight className="h-4 w-4" /></a>}
      </>}
    </div>
  </main>;
}
