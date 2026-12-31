'use client';

import React, { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, CalendarDays, Clock3, FileText } from 'lucide-react';

const OFFICIAL_TENDERS_URL = 'https://web.uaf.edu.pk/Main/Tenders';

const TENDER_YEARS = ['All', ...Array.from({ length: 13 }, (_, index) => String(2027 - index))];

const TENDER_RECORDS = [
  {
    reference: 'PENI13729A-2026',
    title: 'PENI13729A marker tender',
    description: 'Official marker tender notice and bidding document.',
    dueDate: '2026-12-31',
    documentUrl: 'https://web.uaf.edu.pk/UploadFiles/Tenders/396c4a73-5d5e-4892-a3b6-a947846f077f.pdf',
  },
  {
    reference: 'Tender No. 59/2026',
    title: 'Purchase of ingredients for animal feed',
    description: 'Bidding documents for animal feed ingredients for the Faculty of Animal Husbandry.',
    dueDate: '2026-12-28',
    documentUrl: 'https://web.uaf.edu.pk/UploadFiles/Tenders/f34c2dd5-ad50-486b-87ce-35960a4b302d.pdf',
  },
  {
    reference: 'Tender No. 58/2026',
    title: 'Purchase of spare parts and hiring services for University vehicles',
    description: 'Tender documents for vehicle spare parts and related hiring services.',
    dueDate: '2026-12-28',
    documentUrl: 'https://web.uaf.edu.pk/UploadFiles/Tenders/c43e0bde-c1b7-4c87-9b96-46f116d75947.pdf',
  },
  {
    reference: 'Motor Pool',
    title: 'Auction of vehicles',
    description: 'Official Motor Pool vehicle auction notice and bidding documents.',
    dueDate: '2026-12-28',
    documentUrl: 'https://web.uaf.edu.pk/UploadFiles/Tenders/9b09e6ed-7a75-4d0e-b196-858e63ffd819.pdf',
  },
];

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    .format(new Date(`${date}T00:00:00`));
}

export function WorkTendersSection() {
  const [selectedYear, setSelectedYear] = useState('2026');
  const visibleTenders = TENDER_RECORDS.filter((tender) => selectedYear === 'All' || tender.dueDate.startsWith(selectedYear));

  return (
    <section aria-labelledby="work-tenders-heading" className="space-y-6">
      <header className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c99738]">Procurement &amp; Inventory Control</p>
        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="work-tenders-heading" className="font-serif-heading text-2xl font-bold text-[#071b2d] sm:text-3xl">Work Tenders</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-stone-600">Browse University tender notices by year. Open a record to download its official bidding document and review the submission deadline.</p>
          </div>
          <a href={OFFICIAL_TENDERS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#163887] px-4 py-2.5 text-sm font-bold text-[#163887] transition hover:bg-[#163887] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c99738]">
            Official UAF tender archive <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold uppercase tracking-wide text-[#071b2d]">Filter by year</h3>
          <span className="text-xs text-stone-500">{visibleTenders.length} {visibleTenders.length === 1 ? 'notice' : 'notices'}</span>
        </div>
        <div role="group" aria-label="Filter work tenders by year" className="flex gap-2 overflow-x-auto pb-1">
          {TENDER_YEARS.map((year) => (
            <button key={year} type="button" onClick={() => setSelectedYear(year)} aria-pressed={selectedYear === year}
              className={`min-w-14 rounded-lg px-3 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c99738] ${selectedYear === year ? 'bg-[#0b6a53] text-white shadow-sm' : 'bg-stone-50 text-[#173879] hover:bg-[#e8eef9]'}`}>
              {year}
            </button>
          ))}
        </div>
      </div>

      {visibleTenders.length ? (
        <div className="space-y-3">
          {visibleTenders.map((tender) => {
            const open = new Date(`${tender.dueDate}T23:59:59`).getTime() >= Date.now();
            return (
              <a key={tender.reference} href={tender.documentUrl} target="_blank" rel="noopener noreferrer"
                className="group block rounded-xl border border-stone-200 border-l-4 border-l-[#0b6a53] bg-white px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#c99738] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163887] sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wide text-[#0b6a53]">{tender.reference}</span>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${open ? 'bg-emerald-50 text-emerald-800' : 'bg-stone-100 text-stone-600'}`}>{open ? 'Open' : 'Closed'}</span>
                </div>
                <h3 className="mt-2 text-base font-bold leading-snug text-[#071b2d] transition group-hover:text-[#163887] sm:text-lg">{tender.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-stone-600">{tender.description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-stone-100 pt-3 text-xs font-medium text-stone-600">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-[#0b6a53]" />Due date: {formatDate(tender.dueDate)}</span>
                  <span className="inline-flex items-center gap-1.5"><FileText className="h-4 w-4 text-[#0b6a53]" />Bidding document (PDF)</span>
                  <span className="ml-auto inline-flex items-center gap-1.5 font-bold text-[#163887]">Download <ArrowDownToLine className="h-4 w-4 transition group-hover:translate-y-0.5" /></span>
                </div>
              </a>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-5 py-10 text-center">
          <Clock3 className="mx-auto h-8 w-8 text-[#0b6a53]" />
          <h3 className="mt-3 font-bold text-[#071b2d]">No local tender records for {selectedYear}</h3>
          <p className="mt-1 text-sm text-stone-600">Check the official UAF archive for notices from this year.</p>
          <a href={OFFICIAL_TENDERS_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#163887] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#071b2d]">Browse official archive <ArrowUpRight className="h-4 w-4" /></a>
        </div>
      )}

      <p className="text-xs leading-5 text-stone-500">Tender details and deadlines can change. Confirm the latest notice and requirements in the official UAF tender archive before submitting a bid.</p>
    </section>
  );
}
