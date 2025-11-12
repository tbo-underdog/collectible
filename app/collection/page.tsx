import fs from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import CardClient from "@/app/collection/CardClient";

const DATA_PATH = path.join(process.cwd(), "app/data/my_collection.json");

type Item = {
  id: string;
  name: string;
  issue_number: number;
  publisher: string;
  year: number;
  condition: string;
  value?: number;
  for_trade: boolean;
  cover: string;
};

async function readComics(): Promise<Item[]> {
  const raw = await fs.readFile(DATA_PATH, "utf8").catch(() => "[]");
  return JSON.parse(raw);
}

async function editComic(id: string, patch: Partial<Item>) {
  "use server";
  const raw = await fs.readFile(DATA_PATH, "utf8").catch(() => "[]");
  const items: Item[] = JSON.parse(raw);
  const i = items.findIndex((x) => String(x.id) === String(id));
  if (i === -1) return;

  items[i] = {
    ...items[i],
    ...patch,
    id: items[i].id,
  };
  await fs.writeFile(DATA_PATH, JSON.stringify(items, null, 2), "utf8");
  revalidatePath("/collection");
}

async function deleteComic(id: string) {
  "use server";
  const raw = await fs.readFile(DATA_PATH, "utf8").catch(() => "[]");
  const items: Item[] = JSON.parse(raw);
  const next = items.filter((x) => String(x.id) !== String(id));
  await fs.writeFile(DATA_PATH, JSON.stringify(next, null, 2), "utf8");
  revalidatePath("/collection");
}

export default async function CollectionPage() {
  const comics = await readComics();

  return (
    <div className="flex min-h-screen items-start justify-center bg-zinc-50 dark:bg-black">
      <main className="w-full max-w-5xl py-16 px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
          {comics.map((comic) => (
            <CardClient
              key={comic.id}
              comic={comic}
              onSave={editComic}     // server action
              onDelete={deleteComic} // server action
            />
          ))}
        </div>
      </main>
    </div>
  );
}
