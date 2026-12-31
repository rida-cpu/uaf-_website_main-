'use client';

import React, { useMemo, useState } from 'react';
import { FileText, Plus, Save, Trash2, X } from 'lucide-react';
import { addManagedDownload, deleteManagedDocument, saveDocumentTarget, useManagedDocuments } from '../services/documentLinkStore';

export function DocumentManagerModal({ onClose }: { onClose: () => void }) {
  const documents = useManagedDocuments();
  const [targets, setTargets] = useState<Record<string, string>>({});
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('General');
  const [url, setUrl] = useState('');
  const [message, setMessage] = useState('');
  const sorted = useMemo(() => [...documents].sort((a, b) => a.label.localeCompare(b.label)), [documents]);
  const addDocument = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !url.trim()) return;
    addManagedDownload({ label: title.trim(), category: category.trim() || 'General', targetUrl: url.trim() });
    setTitle(''); setUrl(''); setMessage('Document added to Downloads.');
  };
  const saveTarget = (id: string, current: string) => {
    saveDocumentTarget(id, targets[id] ?? current);
    setMessage('Document link saved.');
  };

  return <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-labelledby="document-manager-title">
    <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
      <header className="flex items-center justify-between gap-4 bg-[#071b2d] px-5 py-4 text-white sm:px-7">
        <div><p className="text-xs font-bold uppercase tracking-[.16em] text-amber-300">Admin tools</p><h2 id="document-manager-title" className="mt-1 text-xl font-bold">Manage website documents</h2><p className="mt-1 text-sm text-white/75">Replace links across the site or add a file to the Downloads page.</p></div>
        <button type="button" onClick={onClose} aria-label="Close document manager" className="rounded-full p-2 hover:bg-white/10"><X className="h-5 w-5"/></button>
      </header>
      <div className="overflow-y-auto p-5 sm:p-7">
        <form onSubmit={addDocument} className="mb-7 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[1fr_170px_1.3fr_auto] sm:items-end">
          <label className="text-xs font-bold text-slate-700">Document title<input value={title} onChange={(e) => setTitle(e.target.value)} required className="mt-1 block h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal" placeholder="Application form"/></label>
          <label className="text-xs font-bold text-slate-700">Category<input value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 block h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal" placeholder="Admissions"/></label>
          <label className="text-xs font-bold text-slate-700">File URL<input value={url} onChange={(e) => setUrl(e.target.value)} required type="text" className="mt-1 block h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal" placeholder="https://… or /documents/file.pdf"/></label>
          <button className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#163887] px-4 text-sm font-bold text-white hover:bg-[#071b2d]"><Plus className="h-4 w-4"/>Add</button>
        </form>
        {message && <p role="status" className="mb-4 text-sm font-semibold text-emerald-700">{message}</p>}
        <div className="mb-3 flex items-center justify-between gap-3"><h3 className="font-bold text-[#163887]">Detected document links</h3><span className="text-xs text-slate-500">Visit a page to register its file links here.</span></div>
        <div className="space-y-3">
          {sorted.map((item) => <article key={item.id} className="grid gap-3 rounded-xl border border-slate-200 p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto] md:items-center">
            <div className="flex min-w-0 items-start gap-3"><span className="rounded-lg bg-blue-50 p-2 text-[#163887]"><FileText className="h-4 w-4"/></span><div className="min-w-0"><p className="truncate text-sm font-bold text-slate-800">{item.label}</p><p className="truncate text-xs text-slate-500">{item.custom ? `Downloads · ${item.category}` : item.sourceUrl}</p></div></div>
            <input aria-label={`File URL for ${item.label}`} value={targets[item.id] ?? item.targetUrl} onChange={(e) => setTargets((previous) => ({ ...previous, [item.id]: e.target.value }))} className="h-10 min-w-0 rounded-lg border border-slate-300 px-3 text-sm"/>
            <div className="flex gap-2"><button type="button" onClick={() => saveTarget(item.id, item.targetUrl)} className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#163887] px-3 text-sm font-bold text-white"><Save className="h-4 w-4"/>Save</button>{item.custom && <button type="button" onClick={() => deleteManagedDocument(item.id)} aria-label={`Remove ${item.label}`} className="grid h-10 w-10 place-items-center rounded-lg border border-red-200 text-red-700 hover:bg-red-50"><Trash2 className="h-4 w-4"/></button>}</div>
          </article>)}
          {!sorted.length && <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">No document links have been detected yet. Open a page with documents, then return here to manage those links.</p>}
        </div>
      </div>
    </div>
  </div>;
}
