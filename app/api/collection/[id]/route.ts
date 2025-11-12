import { NextRequest } from 'next/server';
import { readCollection, writeCollection } from '@/lib/collection';

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const items = await readCollection();
  const item = items.find(i => i.id === params.id);
  if (!item) return new Response('Not found', { status: 404 });
  return Response.json(item);
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json();
  const items = await readCollection();
  const i = items.findIndex(x => x.id === params.id);
  if (i === -1) return new Response('Not found', { status: 404 });
  items[i] = { ...items[i], ...body, id: params.id }; // merge updates
  await writeCollection(items);
  return Response.json(items[i]);
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const patch = await req.json();
  const items = await readCollection();
  const i = items.findIndex(x => String(x.id) === String(params.id));
  if (i === -1) return new Response("Not found", { status: 404 });
  items[i] = { ...items[i], ...patch, id: items[i].id };
  await writeCollection(items);
  return Response.json(items[i]);
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  const items = await readCollection();
  const next = items.filter(x => String(x.id) !== String(params.id));
  if (next.length === items.length) return new Response("Not found", { status: 404 });
  await writeCollection(next);
  return new Response(null, { status: 204 });
}