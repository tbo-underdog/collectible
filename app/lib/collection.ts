import fs from 'node:fs/promises';
import path from 'node:path';
import { CollectionItem } from './types';

const DATA = path.join(process.cwd(), 'app', 'data', 'my_collection.json');

export async function readCollection(): Promise<CollectionItem[]> {
  const raw = await fs.readFile(DATA, 'utf8');
  return JSON.parse(raw);
}
export async function writeCollection(items: CollectionItem[]) {
  await fs.writeFile(DATA, JSON.stringify(items, null, 2), 'utf8');
}