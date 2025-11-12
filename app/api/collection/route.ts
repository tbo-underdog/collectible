import { NextRequest } from 'next/server';
import { nanoid } from 'nanoid';
import { readCollection, writeCollection } from '@/lib/collection';
import { CollectionItem } from '@/lib/types';

export async function GET() {
  const items = await readCollection();
  return Response.json(items);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const items = await readCollection();
  const created: CollectionItem = {
    id: nanoid(),
    name: body.name, issue_number: Number(body.issue_number),
    publisher: body.publisher, year: Number(body.year),
    condition: body.condition, value: body.value ? Number(body.value) : undefined,
    for_trade: !!body.for_trade,
    cover: body.cover || '/comic_images/default.jpg'
  };
  items.push(created);
  await writeCollection(items);
  return Response.json(created, { status: 201 });
}
