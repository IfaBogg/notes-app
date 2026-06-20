"use client";

import { useState } from "react";

export function NoteEditor({
    defaultValue,
    onSave,
}: {
    defaultValue?: { title: string; content: string };
    onSave: (data: { title: string; content: string }) => void;
}) {
    const [title, setTitle] = useState(defaultValue?.title || "");
    const [content, setContent] = useState(defaultValue?.content || "");

    return (
        <div className="max-w-2xl mx-auto space-y-4">
            <input
                className="w-full text-2xl font-semibold bg-transparent outline-none"
                placeholder="Title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                className="w-full h-64 bg-transparent outline-none"
                placeholder="Write your note..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <button
                onClick={() => onSave({ title, content })}
                className="bg-black text-white px-4 py-2 rounded"
            >
                Save
            </button>
        </div>
    );
}