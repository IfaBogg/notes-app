import { deleteNote } from "@/features/notes/actions/createNote";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { sanitizeNoteHtml } from "@/lib/note-content";
import { Edit3, Trash2 } from "lucide-react";
import { getServerSession } from "next-auth";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

export default async function NoteDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
        redirect("/login");
    }

    const { id } = await params;

    const note = await db.note.findFirst({
        where: {
            id,
            userId: session.user.id,
        },
    });

    if (!note) {
        notFound();
    }

    const deleteNoteWithId = deleteNote.bind(null, note.id);

    return (
        <article className="space-y-6">
            <div className="flex flex-col gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-start sm:justify-between dark:border-neutral-800">
                <div className="min-w-0">
                    <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
                        {note.category ?? "General"}
                    </p>
                    <h1 className="mt-2 text-2xl font-semibold tracking-normal text-neutral-950 dark:text-neutral-50">
                        {note.title}
                    </h1>
                    <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                        Created {note.createdAt.toLocaleDateString()}
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Link
                        href={`/notes/${note.id}/edit`}
                        className="inline-flex h-10 items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-700 shadow-sm transition hover:border-cyan-300 hover:text-cyan-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-cyan-700 dark:hover:text-cyan-300"
                    >
                        <Edit3 className="size-4" />
                        Edit
                    </Link>
                    <form action={deleteNoteWithId}>
                        <button className="inline-flex h-10 items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 text-sm font-medium text-red-600 shadow-sm transition hover:border-red-300 hover:bg-red-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-red-300 dark:hover:border-red-900 dark:hover:bg-red-950/40">
                            <Trash2 className="size-4" />
                            Delete
                        </button>
                    </form>
                </div>
            </div>

            <div
                className="rounded-md border border-neutral-200 bg-white p-6 text-sm leading-7 text-neutral-800 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 [&_a]:text-cyan-700 [&_b]:font-bold [&_font]:leading-7 dark:[&_a]:text-cyan-300"
                dangerouslySetInnerHTML={{ __html: sanitizeNoteHtml(note.content) }}
            />
        </article>
    );
}
