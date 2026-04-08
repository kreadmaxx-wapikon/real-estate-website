"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { adminBtnPrimary } from "@/lib/adminUi";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-[calc(100vh-0px)] bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 px-4 py-12 md:py-16">
      <div className="mx-auto max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white shadow-lg shadow-indigo-900/50">
            P
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-indigo-300/90">
            ProXpert admin
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/40 backdrop-blur-md md:p-8">
          <h1 className="text-xl font-bold tracking-tight text-white md:text-2xl">
            Sign in
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Manage listings, inquiries, and business settings.
          </p>

          <form
            className="mt-8 space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setLoading(true);
              try {
                const res = await fetch("/api/admin/login", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ username, password }),
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data?.error ?? "Login failed");

                toast.success("Welcome back!");
                router.push("/admin");
              } catch (err) {
                toast.error(
                  err instanceof Error ? err.message : "Could not login"
                );
              } finally {
                setLoading(false);
              }
            }}
          >
            <div>
              <div className="mb-2 text-xs font-semibold text-slate-300">
                Username
              </div>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="luxury-input border-white/10 bg-white/10 text-white placeholder:text-slate-500"
                placeholder="admin"
                autoComplete="username"
                aria-label="Admin username"
              />
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold text-slate-300">
                Password
              </div>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="luxury-input border-white/10 bg-white/10 text-white placeholder:text-slate-500"
                placeholder="••••••••"
                type="password"
                autoComplete="current-password"
                aria-label="Admin password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`${adminBtnPrimary} h-11 w-full`}
              aria-label="Sign in to admin"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>

            <p className="text-center text-xs text-slate-500">
              Seed defaults with{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-slate-300">
                npm run prisma:migrate
              </code>{" "}
              then{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-slate-300">
                npm run prisma:seed
              </code>
              .
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
