"use client";

import React from "react";
import Image from "next/image";

type Item = {
    id: string;
    name: string;
    issue_number: number;
    publisher: string;
    year: number;
    condition: string;
    value?: number;
    for_trade: boolean;
    need: boolean;
    cover_variant: string;
    cover: string;
};

export default function CardClient({
    comic,
    onSave,
    onDelete,
}: {
    comic: Item;
    onSave: (id: string, patch: Partial<Item>) => Promise<void>;   // server action
    onDelete: (id: string) => Promise<void>;                        // server action
}) {
    const [editing, setEditing] = React.useState(false);
    const [saving, setSaving] = React.useState(false);
    const [deleting, setDeleting] = React.useState(false);

    const [form, setForm] = React.useState({
        name: comic.name,
        issue_number: String(comic.issue_number),
        publisher: comic.publisher,
        year: String(comic.year),
        condition: comic.condition,
        value: comic.value === undefined ? "" : String(comic.value),
        for_trade: comic.for_trade,
        need: comic.need,
        cover_variant: comic.cover_variant,
        cover: comic.cover,
    });

    const save = async () => {
        setSaving(true);
        await onSave(comic.id, {
            name: form.name,
            issue_number: Number(form.issue_number || 0),
            publisher: form.publisher,
            year: Number(form.year || 0),
            condition: form.condition,
            value: form.value === "" ? undefined : Number(form.value),
            for_trade: form.for_trade,
            need: form.need,
            cover_variant: form.cover_variant,
            cover: form.cover || "/comic_images/default.jpg",
        });
        setSaving(false);
        setEditing(false);
    };

    const doDelete = async () => {
        if (!confirm("Delete this item?")) return;
        setDeleting(true);
        await onDelete(comic.id);
        setDeleting(false);
    };

    return (
        <div className="p-4 border rounded-lg shadow-sm bg-white dark:bg-zinc-900">
            <Image
                loading="eager"
                src={form.cover || "/comic_images/default.jpg"}
                alt={`${comic.name} #${comic.issue_number}`}
                width={200}
                height={300}
                className="w-[200px] h-[300px] rounded-md shadow"
            />

            {!editing ? (
                <>
                    <div className="mt-2 text-sm">
                        <p className="font-semibold">
                            {comic.name} #{comic.issue_number}
                        </p>
                        <p>
                            {comic.publisher}, {comic.year}
                        </p>
                        <p>Condition: {comic.condition}</p>
                        <p>Value: ${comic.value ?? 0}</p>
                        {comic.for_trade && <p className="text-green-600">For Trade</p>}
                    </div>
                    <div className="mt-3 flex gap-2">
                        <button
                            className="px-3 py-1 rounded bg-blue-600 text-white text-sm"
                            onClick={() => setEditing(true)}
                        >
                            Edit
                        </button>
                        <button
                            className="px-3 py-1 rounded bg-red-600 text-white text-sm"
                            onClick={doDelete}
                            disabled={deleting}
                        >
                            {deleting ? "Deleting…" : "Delete"}
                        </button>
                    </div>
                </>
            ) : (
                <div className="mt-3 grid grid-cols-1 gap-2 text-sm">
                    <input className="border p-2 rounded" value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <input className="border p-2 rounded" type="number" value={form.issue_number}
                        onChange={(e) => setForm({ ...form, issue_number: e.target.value })} />
                    <input className="border p-2 rounded" value={form.publisher}
                        onChange={(e) => setForm({ ...form, publisher: e.target.value })} />
                    <input className="border p-2 rounded" type="number" value={form.year}
                        onChange={(e) => setForm({ ...form, year: e.target.value })} />
                    <select className="border p-2 rounded" value={form.condition}
                        onChange={(e) => setForm({ ...form, condition: e.target.value })}>
                        {["PR", "G", "VG", "F", "VF", "NM", "NM/M"].map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                    <input className="border p-2 rounded" type="number" step="0.01" value={form.value}
                        onChange={(e) => setForm({ ...form, value: e.target.value })} />
                    <input className="border p-2 rounded" value={form.cover}
                        onChange={(e) => setForm({ ...form, cover: e.target.value })} />
                    <label className="flex items-center gap-2">
                        <input type="checkbox" checked={form.for_trade}
                            onChange={(e) => setForm({ ...form, for_trade: e.target.checked })} />
                        For Trade
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" checked={form.need}
                            onChange={(e) => setForm({ ...form, need: e.target.checked })} />
                        Need?
                    </label>
                    <input className="border p-2 rounded" value={form.cover_variant}
                        onChange={(e) => setForm({ ...form, name: e.target.value })} />

                    <div className="flex gap-2">
                        <button onClick={save} disabled={saving}
                            className="px-3 py-1 rounded bg-green-600 text-white">
                            {saving ? "Saving…" : "Save"}
                        </button>
                        <button onClick={() => setEditing(false)} className="px-3 py-1 rounded border">
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
