import { NextResponse } from 'next/server';
import { readFile, mkdir, writeFile, rename } from 'node:fs/promises';
import path from 'node:path';
import { timingSafeEqual, randomUUID } from 'node:crypto';
import { initialRegistrarOffice, withRegistrarProfileDetails, type RegistrarOffice } from '@/lib/registrarOffice';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const directory = path.join(process.cwd(), '.data');
const file = path.join(directory, 'registrar-office.json');
const noStore = { 'Cache-Control': 'no-store' };

export async function GET() {
  try {
    return NextResponse.json(withRegistrarProfileDetails(JSON.parse(await readFile(file, 'utf8'))), { headers: noStore });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return NextResponse.json(initialRegistrarOffice, { headers: noStore });
    return NextResponse.json({ error: 'Could not load office content.' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const secret = process.env.UAF_ADMIN_EDITOR_TOKEN;
  if (!secret) return NextResponse.json({ error: 'Configure UAF_ADMIN_EDITOR_TOKEN on the server before saving.' }, { status: 503 });
  const provided = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '') || '';
  const expected = Buffer.from(secret);
  const received = Buffer.from(provided);
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) return NextResponse.json({ error: 'Invalid editor token.' }, { status: 401 });
  try {
    const body = await request.text();
    if (Buffer.byteLength(body) > 8 * 1024 * 1024) return NextResponse.json({ error: 'Office content is too large.' }, { status: 413 });
    const data: RegistrarOffice = JSON.parse(body);
    const members = [data.leader, ...(Array.isArray(data.staff) ? data.staff : [])];
    if (!data.leader || !Array.isArray(data.staff) || members.length > 50 || members.some((m) => !m || typeof m.id !== 'string' || !m.id || typeof m.name !== 'string' || !m.name.trim() || typeof m.designation !== 'string' || !m.designation.trim() || (m.image && !/^(https?:\/\/|data:image\/(png|jpeg|webp|gif);base64,|\/[^/])/.test(m.image))) || new Set(members.map((m) => m.id)).size !== members.length || typeof data.phone !== 'string' || typeof data.address !== 'string' || typeof data.hours !== 'string') {
      return NextResponse.json({ error: 'Check the office details and member names.' }, { status: 400 });
    }
    await mkdir(directory, { recursive: true });
    const temporary = path.join(directory, `registrar-${randomUUID()}.tmp`);
    await writeFile(temporary, JSON.stringify(data, null, 2), 'utf8');
    await rename(temporary, file);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Could not save Registrar Office:', error);
    return NextResponse.json({ error: 'Could not save office content.' }, { status: 500 });
  }
}
