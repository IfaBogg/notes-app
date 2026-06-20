"use client";

import {
    Bold,
    Italic,
    Palette,
    Save,
    Type,
    Underline,
} from "lucide-react";
import { useRef } from "react";

type NoteFormProps = {
    action: (formData: FormData) => void | Promise<void>;
    submitLabel: string;
    defaultTitle?: string;
    defaultContent?: string;
    defaultCategory?: string | null;
};

const fonts = ["Arial", "Georgia", "Verdana", "Courier New"];
const colors = ["#18181b", "#0891b2", "#16a34a", "#ca8a04", "#dc2626", "#7c3aed"];

export function NoteForm({
    action,
    submitLabel,
    defaultTitle = "",
    defaultContent = "",
    defaultCategory = "",
}: NoteFormProps) {
    const editorRef = useRef<HTMLDivElement>(null);
    const contentInputRef = useRef<HTMLInputElement>(null);

    function syncContent() {
        if (contentInputRef.current) {
            contentInputRef.current.value = editorRef.current?.innerHTML ?? "";
        }
    }

    function applyCommand(command: string, value?: string) {
        editorRef.current?.focus();
        document.execCommand(command, false, value);
        syncContent();
    }

    function handlePaste(event: React.ClipboardEvent<HTMLDivElement>) {
        event.preventDefault();
        const text = event.clipboardData.getData("text/plain");
        document.execCommand("insertText", false, text);
        syncContent();
    }

    return (
        <form action={action} onSubmit={syncContent} className="max-w-4xl space-y-4">
            <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
                <input
                    name="title"
                    defaultValue={defaultTitle}
                    placeholder="Title"
                    className="h-12 w-full rounded-md border border-neutral-200 bg-white px-4 text-sm text-neutral-950 shadow-sm outline-none transition placeholder:text-neutral-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-50"
                    required
                />
                <input
                    name="category"
                    defaultValue={defaultCategory ?? ""}
                    placeholder="Category"
                    className="h-12 w-full rounded-md border border-neutral-200 bg-white px-4 text-sm text-neutral-950 shadow-sm outline-none transition placeholder:text-neutral-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-50"
                />
            </div>

            <div className="rounded-md border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 p-2 dark:border-neutral-800">
                    <button
                        type="button"
                        onClick={() => applyCommand("bold")}
                        className="inline-flex size-9 items-center justify-center rounded-md text-neutral-700 transition hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800"
                        aria-label="Bold"
                        title="Bold"
                    >
                        <Bold className="size-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => applyCommand("italic")}
                        className="inline-flex size-9 items-center justify-center rounded-md text-neutral-700 transition hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800"
                        aria-label="Italic"
                        title="Italic"
                    >
                        <Italic className="size-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => applyCommand("underline")}
                        className="inline-flex size-9 items-center justify-center rounded-md text-neutral-700 transition hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800"
                        aria-label="Underline"
                        title="Underline"
                    >
                        <Underline className="size-4" />
                    </button>

                    <div className="mx-1 h-6 w-px bg-neutral-200 dark:bg-neutral-800" />

                    <label className="flex h-9 items-center gap-2 rounded-md border border-neutral-200 px-2 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-300">
                        <Type className="size-4" />
                        <select
                            defaultValue={fonts[0]}
                            onChange={(event) => applyCommand("fontName", event.target.value)}
                            className="bg-transparent text-sm outline-none"
                            aria-label="Font"
                        >
                            {fonts.map((fontName) => (
                                <option key={fontName} value={fontName}>
                                    {fontName}
                                </option>
                            ))}
                        </select>
                    </label>

                    <div className="flex h-9 items-center gap-2 rounded-md border border-neutral-200 px-2 dark:border-neutral-800">
                        <Palette className="size-4 text-neutral-600 dark:text-neutral-300" />
                        {colors.map((swatch) => (
                            <button
                                key={swatch}
                                type="button"
                                aria-label={`Text color ${swatch}`}
                                title={swatch}
                                onClick={() => applyCommand("foreColor", swatch)}
                                className="size-5 rounded-full border border-white shadow ring-1 ring-neutral-200"
                                style={{ backgroundColor: swatch }}
                            />
                        ))}
                        <input
                            type="color"
                            defaultValue={colors[0]}
                            onChange={(event) => applyCommand("foreColor", event.target.value)}
                            className="size-6 cursor-pointer rounded border-0 bg-transparent p-0"
                            aria-label="Custom text color"
                            title="Custom text color"
                        />
                    </div>
                </div>

                <input
                    ref={contentInputRef}
                    type="hidden"
                    name="content"
                    defaultValue={defaultContent}
                />
                <div
                    ref={editorRef}
                    contentEditable
                    suppressContentEditableWarning
                    onInput={syncContent}
                    onBlur={syncContent}
                    onPaste={handlePaste}
                    className="min-h-96 w-full overflow-y-auto px-4 py-4 text-sm leading-7 text-neutral-950 outline-none dark:text-neutral-50 [&_b]:font-bold [&_font]:leading-7"
                    data-placeholder="Write your note..."
                    dangerouslySetInnerHTML={{ __html: defaultContent }}
                />
            </div>

            <button className="inline-flex h-10 items-center gap-2 rounded-md bg-neutral-950 px-4 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200">
                <Save className="size-4" />
                {submitLabel}
            </button>
        </form>
    );
}
