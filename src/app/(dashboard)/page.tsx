// app/(dashboard)/page.tsx
import { db } from "@/lib/db";
import { authOptions } from "@/lib/auth";
import { NoteList } from "@/components/notes/NotesList";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function Page() {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
        redirect("/login");
    }

    const notes = await db.note.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2 border-b border-neutral-200 pb-5 dark:border-neutral-800">
                <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
                    Dashboard
                </p>
                <h1 className="text-2xl font-semibold tracking-normal text-neutral-950 dark:text-neutral-50">
                    All Notes
                </h1>
            </div>
            <NoteList notes={notes} />
        </div>
    );
}
