"use client";

import { useEffect, useState } from "react";
import { Note } from "@/types/note";

const STORAGE_KEY = "notes";

function readStoredNotes() {
    if (typeof window === "undefined") {
        return [];
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
        return [];
    }

    try {
        const parsed = JSON.parse(stored);
        return parsed.map((note: Note) => ({
            ...note,
            createdAt: new Date(note.createdAt),
        }));
    } catch (error) {
        console.error("Failed to parse notes:", error);
        return [];
    }
}

export function useNotes() {
    const [notes, setNotes] = useState<Note[]>(readStoredNotes);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    }, [notes]);

    const createNote = (title: string, content: string): Note => {
        const newNote: Note = {
            id: Date.now().toString(),
            title,
            content,
            createdAt: new Date(),
        };
        setNotes([newNote, ...notes]);
        return newNote;
    };

    const updateNote = (id: string, title: string, content: string): void => {
        setNotes(notes.map(note =>
            note.id === id ? { ...note, title, content } : note
        ));
    };

    const deleteNote = (id: string): void => {
        setNotes(notes.filter(note => note.id !== id));
    };

    return { notes, isLoaded: true, createNote, updateNote, deleteNote };
}
