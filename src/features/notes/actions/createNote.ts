"use server";

import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { sanitizeNoteHtml } from "@/lib/note-content";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

async function requireUserId() {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
        throw new Error("Unauthorized");
    }

    return session.user.id;
}

export async function createNote(formData: FormData) {
    const userId = await requireUserId();
    const title = formData.get("title")?.toString().trim() ?? "";
    const content = sanitizeNoteHtml(formData.get("content")?.toString() ?? "");
    const category = formData.get("category")?.toString().trim() || null;

    if (!title || !content) {
        throw new Error("Title and content are required.");
    }

    await db.note.create({
        data: {
            title,
            content,
            category,
            userId,
        },
    });

    redirect("/notes");
}

export async function updateNote(id: string, formData: FormData) {
    const userId = await requireUserId();
    const title = formData.get("title")?.toString().trim() ?? "";
    const content = sanitizeNoteHtml(formData.get("content")?.toString() ?? "");
    const category = formData.get("category")?.toString().trim() || null;

    if (!title || !content) {
        throw new Error("Title and content are required.");
    }

    await db.note.updateMany({
        where: {
            id,
            userId,
        },
        data: {
            title,
            content,
            category,
        },
    });

    redirect(`/notes/${id}`);
}

export async function deleteNote(id: string) {
    const userId = await requireUserId();

    await db.note.deleteMany({
        where: {
            id,
            userId,
        },
    });

    redirect("/notes");
}
