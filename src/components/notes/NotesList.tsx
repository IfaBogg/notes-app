import { NoteCard } from "./NoteCard";
import { EmptyState } from "./EmptyState";
import { Note } from "@/types/note";

export function NoteList({ notes }: { notes: Note[] }) {
  if (!notes.length) {
    return <EmptyState />;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  );
}
