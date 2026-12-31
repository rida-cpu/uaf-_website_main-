'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, FileText, Search } from 'lucide-react';
import records from '../data/undergraduateMeritLists.json';

const categories = [
  { id: 'open', title: 'Open Merit Lists', detail: 'Open merit selections for undergraduate programs.' },
  { id: 'open-leftover', title: 'Open Leftover Lists', detail: 'Selections for seats left after open merit rounds.' },
  { id: 'quota', title: 'Quota Merit Lists', detail: 'Quota selections across degree programs and campuses.' },
  { id: 'i-category', title: 'I Category Merit Lists', detail: 'I Category selections and leftover lists.' },
  { id: 'district', title: 'District Merit Lists', detail: 'District selections and leftover lists.' },
  { id: 'evening', title: 'Evening & Self Merit Lists', detail: 'Evening and self-supporting program selections.' },
  { id: 'supplementary', title: 'Supplementary Merit Lists', detail: 'Supplementary selections after earlier rounds.' },
] as const;

function categoryFor(title: string) {
  const t = title.toLowerCase();
  if (t.includes('suppl')) return 'supplementary';
  if (t.includes('district')) return 'district';
  if (t.includes('evening') || t.includes('self')) return 'evening';
  if (t.includes('i cat')) return 'i-category';
  if (t.includes('quota')) return 'quota';
  if (t.includes('open') && t.includes('leftover')) return 'open-leftover';
  if (t.includes('open')) return 'open';
  return '';
}

function selectedCategory() {
  if (typeof window === 'undefined') return '';
  const id = new URLSearchParams(window.location.search).get('category') || '';
  return categories.some((category) => category.id === id) ? id : '';
}

interface UndergraduateMeritListsPageProps { onBack: () => void; }

export const UndergraduateMeritListsPage: React.FC<UndergraduateMeritListsPageProps> = ({ onBack }) => {
  const [categoryId, setCategoryId] = useState(selectedCategory);
  const [query, setQuery] = useState('');
  const [campus, setCampus] = useState('');
  const [round, setRound] = useState('');
  const [page, setPage] = useState(1);
  const category = categories.find((item) => item.id === categoryId);
  const categoryRecords = useMemo(() => records.filter((record) => categoryFor(record.title) === categoryId), [categoryId]);
  const campuses = useMemo(() => [...new Set(categoryRecords.map((record) => record.campus))].sort(), [categoryRecords]);
  const rounds = useMemo(() => [...new Set(categoryRecords.map((record) => record.title))], [categoryRecords]);
  const filtered = useMemo(() => categoryRecords.filter((record) =>
    (!campus || record.campus === campus) && (!round || record.title === round) &&
    `${record.title} ${record.degree} ${record.campus} ${record.description}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [categoryRecords, campus, round, query]);
  const pageSize = 24;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));

  useEffect(() => {
    const onPop = () => { setCategoryId(selectedCategory()); setQuery(''); setCampus(''); setRound(''); setPage(1); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigateCategory = (id: string) => {
    const url = new URL(window.location.href);
    if (id) url.searchParams.set('category', id); else url.searchParams.delete('category');
    window.history.pushState({}, '', url);
    setCategoryId(id); setQuery(''); setCampus(''); setRound(''); setPage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return <div className="min-h-screen bg-[#f4f6f8] text-stone-800">
    <section className="relative flex min-h-[270px] items-center overflow-hidden sm:min-h-[320px]">
      <img src="/uaf_historic_campus.jpg" alt="Historic UAF campus" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/85 via-[#071b2d]/65 to-[#071b2d]/20" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
        <button onClick={category ? () => navigateCategory('') : onBack} className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#071b2d]/45 px-4 py-2 text-sm font-semibold text-white hover:bg-[#071b2d]/70"><ArrowLeft className="h-4 w-4" /> {category ? 'Back to categories' : 'Back to Admissions'}</button>
        <div><p className="inline-flex rounded-full border border-white/25 bg-[#071b2d]/50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Admissions · Session 2026–2027</p></div>
        <h1 className="mt-4 font-serif-heading text-4xl font-bold text-white sm:text-5xl">Undergraduate <span className="text-[#e8a62a] italic">Merit Lists</span></h1>
      </div>
    </section>
    <main className="mx-auto max-w-7xl px-4 py-9 sm:px-8 sm:py-12">
      {!category ? <>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a66d12]">University of Agriculture Faisalabad</p>
        <h2 className="mb-7 mt-2 text-2xl font-bold text-[#163887] sm:text-3xl">Merit List Categories</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((item, index) => <button key={item.id} onClick={() => navigateCategory(item.id)} className="flex min-h-52 flex-col items-start rounded-2xl border border-stone-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-[#bd831f] hover:shadow-md">
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${index % 2 ? 'bg-[#bd831f]' : 'bg-[#163887]'}`}><FileText className="h-5 w-5" /></span>
            <h3 className="mt-4 text-lg font-bold text-[#163887]">{item.title}</h3><p className="mt-2 text-sm leading-6 text-stone-600">{item.detail}</p>
            <span className="mt-4 text-sm font-bold text-[#163887]">View PDFs · {records.filter((record) => categoryFor(record.title) === item.id).length} files</span>
          </button>)}
        </div>
      </> : <>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a66d12]">Session 2026–2027</p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-bold text-[#163887] sm:text-3xl">{category.title}</h2><span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-600 shadow-sm">{filtered.length} PDF files</span></div>
        <div className="my-6 grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_1fr_2fr]">
          <select aria-label="Filter by round" value={round} onChange={(e) => { setRound(e.target.value); setPage(1); }} className="rounded-lg border border-stone-200 bg-white px-3 py-3 text-sm text-stone-700"><option value="">All rounds</option>{rounds.map((value) => <option key={value}>{value}</option>)}</select>
          <select aria-label="Filter by campus" value={campus} onChange={(e) => { setCampus(e.target.value); setPage(1); }} className="rounded-lg border border-stone-200 bg-white px-3 py-3 text-sm text-stone-700"><option value="">All campuses</option>{campuses.map((value) => <option key={value}>{value}</option>)}</select>
          <label className="flex items-center gap-2 rounded-lg border border-stone-200 px-3"><Search className="h-4 w-4 shrink-0 text-stone-500" /><input aria-label="Search merit PDFs" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search degree, campus or list" className="w-full bg-transparent py-3 text-sm outline-none" /></label>
        </div>
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="hidden grid-cols-[1.4fr_1fr_1.3fr_auto] gap-4 bg-[#071b2d] px-5 py-4 text-xs font-bold uppercase tracking-wider text-white md:grid"><span>Merit list</span><span>Campus</span><span>Degree</span><span>PDF</span></div>
          {filtered.slice((page - 1) * pageSize, page * pageSize).map((record, index) => <article key={`${record.url}-${index}`} className="grid gap-3 border-b border-stone-100 px-5 py-4 last:border-0 md:grid-cols-[1.4fr_1fr_1.3fr_auto] md:items-center md:gap-4">
            <div className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e9effa] text-[#163887]"><FileText className="h-4 w-4" /></span><div><h3 className="font-bold text-[#163887]">{record.title}</h3>{record.description && <p className="mt-1 text-xs text-stone-500">{record.description}</p>}</div></div>
            <p className="text-sm text-stone-600">{record.campus}</p><p className="text-sm text-stone-600">{record.degree}</p>
            <a href={record.url} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#163887]/25 px-4 py-2 text-sm font-bold text-[#163887] hover:bg-[#163887] hover:text-white">Open PDF <ExternalLink className="h-4 w-4" /></a>
          </article>)}
          {!filtered.length && <p className="px-5 py-12 text-center text-stone-500">No PDFs match these filters.</p>}
        </div>
        {pageCount > 1 && <div className="mt-5 flex items-center justify-between gap-3"><span className="text-sm text-stone-600">Page {page} of {pageCount}</span><div className="flex gap-2"><button disabled={page === 1} onClick={() => setPage(page - 1)} className="inline-flex items-center gap-1 rounded-lg border bg-white px-3 py-2 text-sm font-semibold text-[#163887] disabled:opacity-40"><ChevronLeft className="h-4 w-4" /> Previous</button><button disabled={page === pageCount} onClick={() => setPage(page + 1)} className="inline-flex items-center gap-1 rounded-lg border bg-white px-3 py-2 text-sm font-semibold text-[#163887] disabled:opacity-40">Next <ChevronRight className="h-4 w-4" /></button></div></div>}
      </>}
    </main>
  </div>;
};
