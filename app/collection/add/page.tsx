'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  name: z.string().min(1),
  issue_number: z.coerce.number().int().nonnegative(),
  publisher: z.string().min(1),
  year: z.coerce.number().int().min(1900).max(new Date().getFullYear() + 1),
  condition: z.enum(['PR','G','VG','F','VF','NM','NM/M']),
  value: z.coerce.number().optional().or(z.literal('').transform(() => undefined)),
  for_trade: z.boolean().default(false),
  cover: z.string().url().or(z.string().startsWith('/')).optional(), // URL or /comic_images/foo.jpg
  need: z.boolean().default(false),
  cover_variant: z.string().default("Direct Edition")
});

type FormData = z.infer<typeof schema>;

export default function AddPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      condition: 'NM',
      for_trade: false,
      cover: '/comic_images/default.jpg',
    },
  });

  const onSubmit = async (data: FormData) => {
    const res = await fetch('/api/collection', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      alert('Failed to save item');
      return;
    }
    reset();
  };

  return (
    <div className="max-w-3xl w-full">
      <h2 className="text-xl font-semibold mb-4">Add a New Item</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input {...register('name')} className="w-full rounded-md border p-2" />
          {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Issue #</label>
          <input type="number" {...register('issue_number')} className="w-full rounded-md border p-2" />
          {errors.issue_number && <p className="text-red-600 text-sm mt-1">{errors.issue_number.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Publisher</label>
          <input {...register('publisher')} className="w-full rounded-md border p-2" />
          {errors.publisher && <p className="text-red-600 text-sm mt-1">{errors.publisher.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Year</label>
          <input type="number" {...register('year')} className="w-full rounded-md border p-2" />
          {errors.year && <p className="text-red-600 text-sm mt-1">{errors.year.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Condition</label>
          <select {...register('condition')} className="w-full rounded-md border p-2">
            {['PR','G','VG','F','VF','NM','NM/M'].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.condition && <p className="text-red-600 text-sm mt-1">{errors.condition.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Estimated Value (USD)</label>
          <input type="number" step="0.01" {...register('value')} className="w-full rounded-md border p-2" />
          {errors.value && <p className="text-red-600 text-sm mt-1">{errors.value.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Cover (URL or public path)</label>
          <input
            placeholder="https://... or /comic_images/asm_16.jpg"
            {...register('cover')}
            className="w-full rounded-md border p-2"
          />
          <p className="text-xs text-gray-500 mt-1">
            Use a full image URL or a local path in <code>/public/comic_images</code> (e.g. <code>/comic_images/default.jpg</code>).
          </p>
          {errors.cover && <p className="text-red-600 text-sm mt-1">{errors.cover.message}</p>}
        </div>

        <div className="flex items-center gap-2 md:col-span-2">
          <input id="for_trade" type="checkbox" {...register('for_trade')} className="h-4 w-4" />
          <label htmlFor="for_trade" className="text-sm">Mark as available for trade</label>
        </div>

        <div className="flex items-center gap-2 md:col-span-2">
          <input id="for_trade" type="checkbox" {...register('need')} className="h-4 w-4" />
          <label htmlFor="for_trade" className="text-sm">Mark as need for collection</label>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Cover Variant</label>
          <input {...register('cover_variant')} className="w-full rounded-md border p-2" />
          {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {isSubmitting ? 'Saving…' : 'Add to Collection'}
          </button>
        </div>
      </form>
    </div>
  );
}
