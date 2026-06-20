import { NoteForm } from "@/components/notes/NoteForm";
import { createNote } from "@/features/notes/actions/createNote";

export default function CreateNotePage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2 border-b border-neutral-200 pb-5 dark:border-neutral-800">
                <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
                    Compose
                </p>
                <h1 className="text-2xl font-semibold tracking-normal text-neutral-950 dark:text-neutral-50">
                    New Note
                </h1>
            </div>

            <NoteForm action={createNote} submitLabel="Save note" />
        </div>
    );
}
