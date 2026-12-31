import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const directoryUrl = 'https://web.uaf.edu.pk/FacultyProfile/Directory';
const decodeHtml = (value: string) => value
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#39;|&#x27;/gi, "'")
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
  .replace(/&#x([\da-f]+);/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)));
const cleanText = (value: string) => decodeHtml(value.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]*>/g, ' '))
  .replace(/[\u00a0\s]+/g, ' ').trim();

export async function GET(request: Request) {
  const profileId = new URL(request.url).searchParams.get('id');
  if (profileId) {
    if (!/^\d+$/.test(profileId)) return NextResponse.json({ error: 'Invalid profile ID' }, { status: 400 });
    try {
      const profileUrl = `https://web.uaf.edu.pk/FacultyProfile/Profile/${profileId}`;
      const response = await fetch(profileUrl, { headers: { Accept: 'text/html', 'User-Agent': 'Mozilla/5.0' }, next: { revalidate: 1800 } });
      if (!response.ok) throw new Error(`UAF profile returned ${response.status}`);
      const html = await response.text();
      const fields: Record<string, string> = {};
      for (const match of html.matchAll(/<td\b[^>]*class=["']tdSetting["'][^>]*>([\s\S]*?)<\/td>\s*<td\b[^>]*>([\s\S]*?)<\/td>/gi)) {
        fields[cleanText(match[1]).toLowerCase()] = cleanText(match[2]);
      }
      if (!fields['full name:']) throw new Error('Profile information unavailable');
      const imagePath = html.match(/<img\b[^>]*src=["']([^"']*\/UploadFiles\/StaffPic\/[^"']+)["']/i)?.[1];
      return NextResponse.json({ item: {
        id: profileId,
        name: fields['full name:'], designation: fields['designation:'] || '',
        education: fields['qualification:'] || '', specialization: fields['specialization:'] || '',
        researchAreas: fields['research areas:'] || '', address: fields['address:'] || '',
        phone: fields['phone (office):'] || '', email: fields['email (primary):'] || '',
        secondaryEmail: fields['email (secondary):'] || '', hecApprovedSupervisor: fields['hec approved supervisor:'] || '',
        image: imagePath ? new URL(imagePath, profileUrl).href : undefined
      } });
    } catch (error) {
      console.error('Could not load UAF staff profile:', error);
      return NextResponse.json({ error: 'Profile temporarily unavailable.' }, { status: 502 });
    }
  }
  try {
    const response = await fetch(directoryUrl, {
      headers: { Accept: 'text/html', 'User-Agent': 'Mozilla/5.0' },
      next: { revalidate: 1800 }
    });
    if (!response.ok) throw new Error(`UAF directory returned ${response.status}`);
    const html = await response.text();
    const lowerHtml = html.toLowerCase();
    const employees = new Map<string, { id: string; name: string; designation: string; email: string; phone: string }>();
    const links = [...html.matchAll(/<a\b[^>]*href=["'][^"']*\/FacultyProfile\/Profile\/(\d+)[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi)];

    for (const match of links) {
      const [, id, rawName] = match;
      const name = cleanText(rawName);
      if (!name) continue;
      const index = match.index ?? 0;
      const rowStart = lowerHtml.lastIndexOf('<tr', index);
      const rowEnd = lowerHtml.indexOf('</tr>', index);
      const row = rowStart >= 0 && rowEnd >= 0 ? html.slice(rowStart, rowEnd + 5) : match[0];
      const rowText = cleanText(row);
      const remainder = rowText.includes(name) ? rowText.slice(rowText.indexOf(name) + name.length) : rowText;
      const email = remainder.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || '';
      const withoutEmail = remainder.replace(email, '');
      const phone = withoutEmail.match(/\+?\d[\d\s().-]{7,}(?:\s*[-–]\s*Ext\.?\s*[\w-]+)?/i)?.[0]?.trim() || '';
      const designation = withoutEmail.replace(phone, '').replace(/\bImage\b/gi, '').replace(/[|•·]+/g, ' ').replace(/\s+/g, ' ').trim();
      const existing = employees.get(id);
      const combinedDesignation = [...new Set([existing?.designation, designation].filter(Boolean))].join(' · ');
      employees.set(id, {
        id,
        name,
        designation: combinedDesignation,
        email: email || existing?.email || '',
        phone: phone || existing?.phone || ''
      });
    }

    const items = [...employees.values()].sort((a, b) => a.name.localeCompare(b.name));
    return NextResponse.json({ items }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  } catch (error) {
    console.error('Could not load UAF Faculty and Staff directory:', error);
    return NextResponse.json({ error: 'Faculty and Staff directory is temporarily unavailable.' }, { status: 502 });
  }
}
