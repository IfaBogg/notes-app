"use client";

import ThemeToggle from "@/components/layout/ThemeToggle";
import { LogIn } from "lucide-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);
        setError(null);

        const result = await signIn("credentials", {
            redirect: false,
            email,
            password,
        });

        setIsLoading(false);

        if (result?.error) {
            setError("Invalid email or password.");
            return;
        }

        router.push("/notes");
    }

    return (
        <main className="min-h-screen bg-neutral-100 px-4 py-6 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50">
            <div className="mx-auto flex max-w-md justify-end">
                <ThemeToggle />
            </div>

            <div className="mx-auto mt-16 w-full max-w-md rounded-md border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <div className="mb-6">
                    <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
                        Notes App
                    </p>
                    <h1 className="mt-2 text-2xl font-semibold">Sign in</h1>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Email"
                        className="h-11 rounded-md border border-neutral-200 bg-white px-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-neutral-800 dark:bg-neutral-950"
                        required
                    />
                    <input
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Password"
                        className="h-11 rounded-md border border-neutral-200 bg-white px-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-neutral-800 dark:bg-neutral-950"
                        required
                    />
                    {error && <p className="text-sm text-red-600 dark:text-red-300">{error}</p>}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-neutral-950 px-4 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800 disabled:opacity-60 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                    >
                        <LogIn className="size-4" />
                        {isLoading ? "Signing in..." : "Sign in"}
                    </button>
                </form>

                <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
                    Need an account?{" "}
                    <Link href="/register" className="font-semibold text-cyan-700 dark:text-cyan-300">
                        Register
                    </Link>
                </p>
            </div>
        </main>
    );
}
