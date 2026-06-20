import ThemeToggle from "@/components/layout/ThemeToggle";
import { db } from "@/lib/db";
import bcrypt from "bcrypt";
import { UserPlus } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

async function registerUser(formData: FormData) {
    "use server";

    const email = formData.get("email")?.toString().trim() ?? "";
    const password = formData.get("password")?.toString() ?? "";

    if (!email || !password) {
        throw new Error("Email and password are required.");
    }

    const existingUser = await db.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        throw new Error("A user with that email already exists.");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await db.user.create({
        data: {
            email,
            password: hashedPassword,
        },
    });

    redirect("/login");
}

export default function RegisterPage() {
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
                    <h1 className="mt-2 text-2xl font-semibold">Create account</h1>
                </div>

                <form action={registerUser} className="flex flex-col gap-4">
                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        className="h-11 rounded-md border border-neutral-200 bg-white px-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-neutral-800 dark:bg-neutral-950"
                        required
                    />
                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        className="h-11 rounded-md border border-neutral-200 bg-white px-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-neutral-800 dark:bg-neutral-950"
                        required
                    />
                    <button className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-neutral-950 px-4 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200">
                        <UserPlus className="size-4" />
                        Create account
                    </button>
                </form>

                <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
                    Already registered?{" "}
                    <Link href="/login" className="font-semibold text-cyan-700 dark:text-cyan-300">
                        Sign in
                    </Link>
                </p>
            </div>
        </main>
    );
}
