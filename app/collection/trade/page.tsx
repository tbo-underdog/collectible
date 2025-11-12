import Image from "next/image";
import comics from "@/app/data/my_collection.json";

export default function Trade() {
  const tradeComics = comics.filter((comic) => comic.for_trade);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
      {tradeComics.map((comic) => (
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
            <p>
              {comic.publisher}, {comic.year}
            </p>
            <p>Condition: {comic.condition}</p>
            <p>Value: ${comic.value}</p>
            {comic.for_trade && <p className="text-green-600">For Trade</p>}
          </div>
        </div>
      ))}
    </div>
  );
}
