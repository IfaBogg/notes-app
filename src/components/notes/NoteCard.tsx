import { stripHtml } from "@/lib/note-content";
import { Note } from "@/types/note";
import { Edit3, Star } from "lucide-react";
import Link from "next/link";

export function NoteCard({ note }: { note: Note }) {
    const excerpt = stripHtml(note.content);

    return (
        <div className="group flex min-h-48 flex-col rounded-md border border-neutral-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-cyan-700">
            <Link href={`/notes/${note.id}`} className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                    <h2 className="line-clamp-2 text-base font-semibold text-neutral-950 dark:text-neutral-50">
                        {note.title}
                    </h2>
                    {note.favorite && (
                        <Star className="size-4 shrink-0 fill-amber-400 text-amber-500" />
                    )}
                </div>

                <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
                    {excerpt || "No preview available."}
                </p>
            </Link>

            <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                <span>{note.category ?? "General"}</span>
                <Link
                    href={`/notes/${note.id}/edit`}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium text-neutral-600 transition hover:bg-neutral-100 hover:text-cyan-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-cyan-300"
                >
                    <Edit3 className="size-3.5" />
                    Edit
                </Link>
            </div>
        </div>
    );
}
