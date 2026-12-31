'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Save, Trash2, X } from 'lucide-react';
import { initialProViceChancellorOffice, type ProViceChancellorMember, type ProViceChancellorOffice } from '../lib/proViceChancellorOffice';

const fields: { key: Exclude<keyof ProViceChancellorMember, 'links' | 'publications'>; label: string; multiline?: boolean }[] = [
  { key: 'name', label: 'Full name' }, { key: 'designation', label: 'Designation' },
  { key: 'email', label: 'Email' }, { key: 'secondaryEmail', label: 'Secondary email' },
  { key: 'phone', label: 'Phone' }, { key: 'address', label: 'Address' },
  { key: 'education', label: 'Education' }, { key: 'specialization', label: 'Specialization' },
  { key: 'hecApprovedSupervisor', label: 'HEC approved supervisor' }, { key: 'status', label: 'Status' },
  { key: 'researchAreas', label: 'Research areas', multiline: true },
  { key: 'academicExperience', label: 'Academic experience', multiline: true }, { key: 'achievements', label: 'Research and achievements', multiline: true },
  { key: 'biography', label: 'Biography', multiline: true }, { key: 'responsibilities', label: 'Responsibilities', multiline: true },
];

export function ProViceChancellorOfficeEditor({ onClose, initialOffice = initialProViceChancellorOffice, endpoint = '/api/pro-vice-chancellor-office', officeTitle = 'Pro-Vice Chancellor Office', leaderTitle = 'Pro-Vice Chancellor' }: {
  onClose: () => void; initialOffice?: ProViceChancellorOffice; endpoint?: string; officeTitle?: string; leaderTitle?: string;
}) {
  const [office, setOffice] = useState<ProViceChancellorOffice>(initialOffice);
  const [selected, setSelected] = useState('leader');
  const [token, setToken] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(endpoint, { cache: 'no-store', signal: controller.signal })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => { setOffice(data); setLoaded(true); })
      .catch(() => { if (!controller.signal.aborted) setMessage('Could not load the office content. Close and reopen the editor to try again.'); });
    return () => controller.abort();
  }, [endpoint]);
  const person = selected === 'leader' ? office.leader : office.staff.find((member) => member.id === selected);
  const updatePerson = (patch: Partial<ProViceChancellorMember>) => {
    setOffice((current) => selected === 'leader' ? { ...current, leader: { ...current.leader, ...patch } } : { ...current, staff: current.staff.map((member) => member.id === selected ? { ...member, ...patch } : member) });
    setMessage('');
  };
  const addMember = () => {
    const id = crypto.randomUUID();
    setOffice((current) => ({ ...current, staff: [...current.staff, { id, name: '', designation: '' }] }));
    setSelected(id); setMessage('');
  };
  const removeMember = () => {
    setOffice((current) => ({ ...current, staff: current.staff.filter((member) => member.id !== selected) }));
    setSelected('leader'); setMessage('');
  };
  const uploadImage = (file?: File) => {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.type) || file.size > 1024 * 1024) { setMessage('Choose a PNG, JPEG, WebP or GIF under 1 MB.'); return; }
    const reader = new FileReader();
    reader.onload = () => updatePerson({ image: String(reader.result) });
    reader.onerror = () => setMessage('Could not read the image.');
    reader.readAsDataURL(file);
  };
  const save = async () => {
    setSaving(true); setMessage('');
    try {
      const response = await fetch(endpoint, { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(office) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not save office content.');
      setMessage('Saved. The public page now uses these details.');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Could not save office content.'); }
    finally { setSaving(false); }
  };
  return <div className="fixed inset-0 z-[100] overflow-y-auto bg-[#071b2d]/60 p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="office-editor-title">
    <div className="mx-auto max-w-5xl rounded-2xl bg-white shadow-2xl">
      <header className="flex items-center justify-between rounded-t-2xl bg-[#071b2d] px-5 py-4 text-white"><h2 id="office-editor-title" className="text-lg font-bold">Edit {officeTitle}</h2><button onClick={onClose} aria-label="Close editor" className="rounded-lg p-2 hover:bg-white/10"><X className="h-5 w-5" /></button></header>
      <div className="grid gap-6 p-5 md:grid-cols-[220px_1fr]">
        <aside className="space-y-2"><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Profiles</p>
          {[{ id: 'leader', name: office.leader.name }, ...office.staff].map((member) => <button key={member.id} onClick={() => setSelected(member.id)} className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${selected === member.id ? 'bg-[#173879] text-white' : 'bg-slate-100 text-[#173879]'}`}>{member.name || 'New staff member'}</button>)}
          <button onClick={addMember} className="inline-flex items-center gap-2 text-sm font-bold text-[#173879]"><Plus className="h-4 w-4" /> Add staff member</button>
        </aside>
        <div className="space-y-5">
          {person && <><div className="flex items-center justify-between"><h3 className="text-xl font-bold text-[#173879]">{selected === 'leader' ? leaderTitle : 'Staff profile'}</h3>{selected !== 'leader' && <button onClick={removeMember} className="inline-flex items-center gap-1 text-sm font-bold text-red-700"><Trash2 className="h-4 w-4" /> Remove</button>}</div>
            <div className="grid gap-3 sm:grid-cols-2">{fields.map(({ key, label, multiline }) => <label key={key} className={`space-y-1 text-sm font-semibold text-slate-700 ${multiline ? 'sm:col-span-2' : ''}`}><span>{label}</span>{multiline ? <textarea value={person[key] || ''} onChange={(e) => updatePerson({ [key]: e.target.value })} className="block w-full rounded-lg border border-slate-300 p-2 font-normal" rows={3} /> : <input value={person[key] || ''} onChange={(e) => updatePerson({ [key]: e.target.value })} className="block w-full rounded-lg border border-slate-300 p-2 font-normal" />}</label>)}</div>
            <div className="space-y-3">
              <h4 className="font-bold text-[#173879]">Academic profile links</h4>
              {(person.links || []).map((link, index) => <div key={index} className="grid gap-2 sm:grid-cols-[1fr_2fr_auto]">
                <input aria-label="Link name" placeholder="Link name" value={link.label} onChange={(e) => updatePerson({ links: person.links?.map((item, i) => i === index ? { ...item, label: e.target.value } : item) })} className="rounded-lg border border-slate-300 p-2" />
                <input aria-label="Link URL" placeholder="https://…" value={link.url} onChange={(e) => updatePerson({ links: person.links?.map((item, i) => i === index ? { ...item, url: e.target.value } : item) })} className="rounded-lg border border-slate-300 p-2" />
                <button onClick={() => updatePerson({ links: person.links?.filter((_, i) => i !== index) })} aria-label="Remove link" className="text-red-700"><Trash2 className="h-4 w-4" /></button>
              </div>)}
              <button onClick={() => updatePerson({ links: [...(person.links || []), { label: '', url: '' }] })} className="text-sm font-bold text-[#173879]">+ Add profile link</button>
            </div>
            <div className="space-y-3">
              <h4 className="font-bold text-[#173879]">Publications</h4>
              {(person.publications || []).map((publication, index) => <div key={index} className="space-y-2 rounded-lg border border-slate-200 p-3">
                {(['title', 'venue', 'year', 'url'] as const).map((key) => <label key={key} className="block text-sm font-semibold capitalize">{key}<input value={publication[key] || ''} onChange={(e) => updatePerson({ publications: person.publications?.map((item, i) => i === index ? { ...item, [key]: e.target.value } : item) })} className="mt-1 block w-full rounded-lg border border-slate-300 p-2 font-normal" /></label>)}
                <button onClick={() => updatePerson({ publications: person.publications?.filter((_, i) => i !== index) })} className="text-sm font-bold text-red-700">Remove publication</button>
              </div>)}
              <button onClick={() => updatePerson({ publications: [...(person.publications || []), { title: '' }] })} className="text-sm font-bold text-[#173879]">+ Add publication</button>
            </div>
            <div className="space-y-2"><label className="block text-sm font-semibold text-slate-700">Photo URL<input value={person.image?.startsWith('data:') ? '' : person.image || ''} onChange={(e) => updatePerson({ image: e.target.value })} placeholder="https://…" className="mt-1 block w-full rounded-lg border border-slate-300 p-2 font-normal" /></label>
              <label className="block text-sm font-semibold text-slate-700">Upload photo<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => uploadImage(e.target.files?.[0])} className="mt-1 block w-full text-sm font-normal" /></label>
              {person.image && <div className="flex items-center gap-3"><img src={person.image} alt="Photo preview" className="h-20 w-20 rounded-lg bg-slate-100 object-contain" /><button onClick={() => updatePerson({ image: '' })} className="text-sm font-bold text-red-700">Remove photo</button></div>}
            </div>
          </>}
          <div className="space-y-3 border-t border-slate-200 pt-4"><h3 className="font-bold text-[#173879]">Office details</h3>{(['phone', 'address', 'hours'] as const).map((key) => <label key={key} className="block text-sm font-semibold capitalize text-slate-700">{key}<input value={office[key]} onChange={(e) => setOffice({ ...office, [key]: e.target.value })} className="mt-1 block w-full rounded-lg border border-slate-300 p-2 font-normal" /></label>)}</div>
          <label className="block text-sm font-semibold text-slate-700">Editor token<input type="password" autoComplete="off" value={token} onChange={(e) => setToken(e.target.value)} className="mt-1 block w-full rounded-lg border border-slate-300 p-2 font-normal" /></label>
          {message && <p role="status" className="text-sm font-semibold text-[#173879]">{message}</p>}
          <button disabled={!loaded || saving || !token} onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-[#173879] px-5 py-3 font-bold text-white disabled:opacity-50"><Save className="h-4 w-4" /> {saving ? 'Saving…' : 'Save to public page'}</button>
        </div>
      </div>
    </div>
  </div>;
}
