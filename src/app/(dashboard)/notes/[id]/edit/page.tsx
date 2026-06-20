import { NoteForm } from "@/components/notes/NoteForm";
import { updateNote } from "@/features/notes/actions/createNote";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { notFound, redirect } from "next/navigation";

export default async function EditNotePage({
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

    const updateNoteWithId = updateNote.bind(null, note.id);

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2 border-b border-neutral-200 pb-5 dark:border-neutral-800">
                <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
                    Edit
                </p>
                <h1 className="text-2xl font-semibold tracking-normal text-neutral-950 dark:text-neutral-50">
                    {note.title}
                </h1>
            </div>

            <NoteForm
                action={updateNoteWithId}
                submitLabel="Update note"
                defaultTitle={note.title}
                defaultContent={note.content}
                defaultCategory={note.category}
            />
        </div>
    );
}
