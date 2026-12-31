import { NextResponse } from 'next/server';
import { officePeople, type OfficePerson } from '@/lib/viceChancellorOffice';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Set UAF_OFFICE_DIRECTORY_URL to the database-backed staff API when available.
export async function GET() {
  const endpoint = process.env.UAF_OFFICE_DIRECTORY_URL;
  if (endpoint) {
    try {
      const response = await fetch(endpoint, { cache: 'no-store', headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error(`Office directory returned ${response.status}`);
      const data = await response.json();
      const people: OfficePerson[] = Array.isArray(data) ? data : data.items;
      if (!Array.isArray(people) || !people.length || people.some((person) => !person.id || !person.name || !person.designation)) {
        throw new Error('Invalid office directory response');
      }
      return NextResponse.json({ items: people });
    } catch (error) {
      console.error('Could not load the office directory:', error);
    }
  }
  return NextResponse.json({ items: officePeople });
}
