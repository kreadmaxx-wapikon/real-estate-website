"use client";

import { CSRF_COOKIE_NAME, CSRF_HEADER_NAME } from "@/lib/csrf.shared";

function getCookie(name: string) {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${name}=`));
  if (!match) return null;
  return decodeURIComponent(match.split("=").slice(1).join("="));
}

export async function adminFetch(input: RequestInfo | URL, init?: RequestInit) {
  const csrf = getCookie(CSRF_COOKIE_NAME);
  const headers = new Headers(init?.headers);
  if (csrf) headers.set(CSRF_HEADER_NAME, csrf);
  return fetch(input, { ...init, headers });
}

