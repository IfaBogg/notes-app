"use client";

import { LayoutDashboard, SquarePen, StickyNote } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Notes", href: "/notes", icon: StickyNote },
    { name: "Create Note", href: "/notes/create", icon: SquarePen },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden w-64 shrink-0 border-r border-neutral-200 bg-white md:flex md:flex-col dark:border-neutral-800 dark:bg-neutral-950">
            <div className="border-b border-neutral-200 p-6 dark:border-neutral-800">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-md bg-cyan-600 text-white shadow-sm shadow-cyan-900/20">
                        <StickyNote className="size-5" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
                            Notes App
                        </p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Personal desk
                        </p>
                    </div>
                </div>
            </div>

            <nav className="flex flex-col gap-1 px-3 py-4">
                {links.map((link) => {
                    const active = link.href === "/"
                        ? pathname === "/" || pathname === "/dashboard"
                        : pathname === link.href;
                    const Icon = link.icon;

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition ${active
                                    ? "bg-neutral-950 text-white shadow-sm dark:bg-white dark:text-neutral-950"
                                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-50"
                                }`}
                        >
                            <Icon className="size-4" />
                            {link.name}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
