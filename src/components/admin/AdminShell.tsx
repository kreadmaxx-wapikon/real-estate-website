"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AdminLogoutButton from "@/components/admin/AdminLogoutButton";

function getPageTitle(pathname: string): string {
  const p = pathname.replace(/\/$/, "") || "/";
  if (p === "/admin") return "Dashboard";
  if (p === "/admin/properties/new") return "Add Property";
  if (/^\/admin\/properties\/\d+\/edit$/.test(p)) return "Edit Property";
  if (p.startsWith("/admin/properties")) return "Properties";
  if (p.startsWith("/admin/inquiries")) return "Inquiries";
  if (p.startsWith("/admin/settings")) return "Settings";
  return "Admin";
}

function IconLayout({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  );
}

function IconBuilding({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v0M9 12v0M9 15v0M9 18v0" />
    </svg>
  );
}

function IconInbox({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M22 12h-6l-2 3h-4l-2-3H2" />
      <path d="M5.45 5 2 12v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-9l-3.45-7A2 2 0 0 0 16.76 3H7.24a2 2 0 0 0-1.79 1.05z" />
    </svg>
  );
}

function IconSettings({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

const navItems = [
  { href: "/admin", label: "Dashboard", Icon: IconLayout, match: (p: string) => p === "/admin" || p === "/admin/" },
  {
    href: "/admin/properties",
    label: "Properties",
    Icon: IconBuilding,
    match: (p: string) => p.startsWith("/admin/properties"),
  },
  {
    href: "/admin/inquiries",
    label: "Inquiries",
    Icon: IconInbox,
    match: (p: string) => p.startsWith("/admin/inquiries"),
  },
  {
    href: "/admin/settings",
    label: "Settings",
    Icon: IconSettings,
    match: (p: string) => p.startsWith("/admin/settings"),
  },
] as const;

export default function AdminShell({
  username,
  children,
}: {
  username: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "/admin";
  const normalized = pathname.replace(/\/$/, "") || "/";
  const title = getPageTitle(pathname);

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside
        className="flex w-full shrink-0 flex-col border-b border-white/10 bg-slate-900 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r"
        aria-label="Admin navigation"
      >
        <div className="border-b border-white/10 px-5 py-6 lg:border-0">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white shadow-lg shadow-indigo-900/40">
              P
            </span>
            <div>
              <div className="text-sm font-bold tracking-tight text-white">
                ProXpert
              </div>
              <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Admin
              </div>
            </div>
          </div>
          <p className="mt-4 truncate text-xs text-slate-500">
            Signed in as{" "}
            <span className="font-semibold text-slate-300">{username}</span>
          </p>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3 pb-4 lg:px-3 lg:pt-2">
          {navItems.map(({ href, label, Icon, match }) => {
            const active = match(normalized);
            return (
              <Link
                key={href}
                href={href}
                className={[
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium outline-none transition",
                  active
                    ? "bg-indigo-500/15 text-white shadow-inner shadow-indigo-900/20 ring-1 ring-indigo-400/30"
                    : "text-slate-400 hover:bg-white/5 hover:text-white",
                  "focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900",
                ].join(" ")}
                aria-current={active ? "page" : undefined}
              >
                <Icon
                  className={[
                    "h-5 w-5 shrink-0",
                    active ? "text-indigo-400" : "text-slate-500",
                  ].join(" ")}
                />
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200/90 bg-white/95 px-5 shadow-sm backdrop-blur-md md:px-8">
          <h1 className="truncate text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
            {title}
          </h1>
          <AdminLogoutButton />
        </header>

        <div className="flex-1 p-5 md:p-8 lg:p-10">
          <div className="mx-auto max-w-7xl">{children}</div>
        </div>
      </div>
    </div>
  );
}
