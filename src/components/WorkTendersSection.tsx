'use client';

import React, { useMemo, useState } from 'react';
import { ArrowDownToLine, CalendarDays, Clock3, FileText } from 'lucide-react';
import officialTenderRecords from '../data/tenders.json';

const TENDER_YEARS = ['All', ...Array.from({ length: 13 }, (_, index) => String(2027 - index))];

const TENDER_RECORDS = officialTenderRecords as Array<{
  title: string;
  year: string;
  dueDate: string;
  documentUrl: string;
}>;

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    .format(new Date(`${date}T00:00:00`));
}

export function WorkTendersSection() {
  const [selectedYear, setSelectedYear] = useState('2026');
  const [visibleCount, setVisibleCount] = useState(30);
  const visibleTenders = useMemo(
    () => TENDER_RECORDS.filter((tender) => selectedYear === 'All' || tender.year === selectedYear),
    [selectedYear],
  );

  return (
    <section aria-label="Work tenders" className="space-y-5">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold uppercase tracking-wide text-[#071b2d]">Filter by year</h3>
          <span className="text-xs text-stone-500">{visibleTenders.length.toLocaleString()} {visibleTenders.length === 1 ? 'notice' : 'notices'}</span>
        </div>
        <div role="group" aria-label="Filter work tenders by year" className="flex gap-2 overflow-x-auto pb-1">
          {TENDER_YEARS.map((year) => (
            <button key={year} type="button" onClick={() => { setSelectedYear(year); setVisibleCount(30); }} aria-pressed={selectedYear === year}
              className={`min-w-14 rounded-lg px-3 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c99738] ${selectedYear === year ? 'bg-[#163887] text-white shadow-sm' : 'bg-slate-50 text-[#173879] hover:bg-[#e8eef9]'}`}>
              {year}
            </button>
          ))}
        </div>
      </div>

      {visibleTenders.length ? (
        <div className="space-y-3">
          {visibleTenders.slice(0, visibleCount).map((tender, index) => {
            const open = new Date(`${tender.dueDate}T23:59:59`).getTime() >= Date.now();
            return (
              <a key={`${tender.title}-${tender.documentUrl}-${index}`} href={tender.documentUrl} target="_blank" rel="noopener noreferrer"
                className="group block rounded-xl border border-slate-200 border-l-4 border-l-[#163887] bg-white px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#c99738] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163887] sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wide text-[#163887]">{tender.year} UAF tender notice</span>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${open ? 'bg-emerald-50 text-emerald-800' : 'bg-stone-100 text-stone-600'}`}>{open ? 'Open' : 'Closed'}</span>
                </div>
                <h3 className="mt-2 text-base font-bold leading-snug text-[#071b2d] transition group-hover:text-[#163887] sm:text-lg">{tender.title}</h3>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-stone-100 pt-3 text-xs font-medium text-stone-600">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-[#163887]" />Due date: {formatDate(tender.dueDate)}</span>
                  <span className="inline-flex items-center gap-1.5"><FileText className="h-4 w-4 text-[#163887]" />Official tender document</span>
                  <span className="ml-auto inline-flex items-center gap-1.5 font-bold text-[#163887]">Download <ArrowDownToLine className="h-4 w-4 transition group-hover:translate-y-0.5" /></span>
                </div>
              </a>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-5 py-10 text-center">
          <Clock3 className="mx-auto h-8 w-8 text-[#163887]" />
          <h3 className="mt-3 font-bold text-[#071b2d]">No tender records listed for {selectedYear}</h3>
          <p className="mt-1 text-sm text-stone-600">Choose another year to browse the official archive records.</p>
        </div>
      )}

      {visibleCount < visibleTenders.length && (
        <div className="flex justify-center pt-1">
          <button type="button" onClick={() => setVisibleCount((count) => count + 30)} className="rounded-lg border border-[#163887] px-5 py-2.5 text-sm font-bold text-[#163887] transition hover:bg-[#163887] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c99738]">
            Show more tenders ({(visibleTenders.length - visibleCount).toLocaleString()} remaining)
          </button>
        </div>
      )}

      <p className="text-xs leading-5 text-stone-500">Tender notices, due dates, and documents are from the official UAF tender archive.</p>
    </section>
  );
}
