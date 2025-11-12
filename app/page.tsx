import Image from "next/image";
import comics from "@/app/data/sample.json";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-5xl flex-col items-center justify-start py-16 px-8 bg-white dark:bg-black">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
          {comics.map((comic) => (
            <div key={comic.id} className="p-4 border rounded-lg shadow-sm bg-white dark:bg-zinc-900">
              <Image
                src={comic.cover}
                alt={`${comic.name} #${comic.issue_number}`}
                width={200}
                height={300}
                className="rounded-md shadow"
              />
              <div className="mt-2 text-sm">
                <p className="font-semibold">
                  {comic.name} #{comic.issue_number}
                </p>
                <p>{comic.publisher}, {comic.year}</p>
                <p>Condition: {comic.condition}</p>
                <p>Value: ${comic.value}</p>
                {comic.for_trade && <p className="text-green-600">For Trade</p>}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
