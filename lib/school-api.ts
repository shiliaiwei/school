import { navLinks, site, type NavLink } from "@/data/site";

/**
 * Future realtime API contract.
 * Set NEXT_PUBLIC_SNP_API_URL when the school backend is ready.
 * Expected endpoints (same shapes as local data, no UI redesign needed):
 *   GET /site/navigation  -> NavLink[]
 *   GET /site/content     -> page content records
 *   GET /news             -> news and events
 *   GET /admissions       -> admissions facts
 *   POST /forms/{type}    -> encrypted form envelope (lib/form-security.ts)
 * Until then, local collected content is the safe fallback.
 */
export const schoolApiBase = process.env.NEXT_PUBLIC_SNP_API_URL?.replace(/\/$/, "");

export async function fetchNavigation(): Promise<readonly NavLink[]> {
  if (!schoolApiBase) return navLinks;
  try {
    const response = await fetch(`${schoolApiBase}/site/navigation`, {
      // Realtime-ready: always revalidate, never serve stale navigation.
      cache: "no-store",
      headers: { accept: "application/json" },
    });
    if (!response.ok) return navLinks;
    const data = (await response.json()) as NavLink[];
    return Array.isArray(data) && data.length ? data : navLinks;
  } catch {
    return navLinks;
  }
}

export const siteIdentity = site;
