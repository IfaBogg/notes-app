"use client";

import ThemeToggle from "@/components/layout/ThemeToggle";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-neutral-200 bg-white/85 px-4 backdrop-blur sm:px-6 dark:border-neutral-800 dark:bg-neutral-950/85">
            <div>
                <p className="text-xs font-medium uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                    Workspace
                </p>
                <h1 className="text-base font-semibold text-neutral-950 dark:text-neutral-50">
                    Notes
                </h1>
            </div>

            <div className="flex items-center gap-3">
                <ThemeToggle />
                <button
                    type="button"
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="inline-flex size-10 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-700 shadow-sm transition hover:border-red-200 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:border-red-900 dark:hover:text-red-300"
                    aria-label="Sign out"
                    title="Sign out"
                >
                    <LogOut className="size-4" />
                </button>
            </div>
        </header>
    );
}
