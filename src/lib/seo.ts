export function getSiteUrl() {
  const envSite = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envSite) {
    return envSite.replace(/\/+$/, "");
  }

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    const normalized = vercel.startsWith("http") ? vercel : `https://${vercel}`;
    return normalized.replace(/\/+$/, "");
  }

  return "http://localhost:3000";
}

