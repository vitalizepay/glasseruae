import { SEO_LOCATIONS, SEO_SERVICES } from "@/lib/seo";

export const FIT_OUT_PAGE = "/glass-solutions-interior-fit-out-dubai";

const LISTED: ReadonlySet<string> = new Set([...SEO_SERVICES, ...SEO_LOCATIONS].map((p) => p.to));

/** Service pages, location pages and blog articles carry the fit-out call-out; the fit-out page and homepage never do. */
export function showsFitOutCallout(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (path === FIT_OUT_PAGE || path === "/") return false;
  if (LISTED.has(path)) return true;
  return /^\/(blog|services)\/[^/]+$/.test(path);
}
