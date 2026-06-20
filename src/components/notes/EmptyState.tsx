import { SquarePen } from "lucide-react";
import Link from "next/link";

export function EmptyState() {
    return (
        <div className="flex min-h-72 flex-col items-center justify-center rounded-md border border-dashed border-neutral-300 bg-white/70 px-6 py-12 text-center dark:border-neutral-800 dark:bg-neutral-900/60">
            <div className="mb-4 flex size-12 items-center justify-center rounded-md bg-cyan-50 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300">
                <SquarePen className="size-5" />
            </div>
            <p className="text-lg font-semibold text-neutral-950 dark:text-neutral-50">No notes yet</p>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">Create your first note.</p>
            <Link
                href="/notes/create"
                className="mt-5 inline-flex h-10 items-center rounded-md bg-neutral-950 px-4 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
                New note
            </Link>
        </div>
    );
}
