// Retired public URLs and the current page each one permanently redirects to.
export const RETIRED_PAGES = {
  "/services/frameless-glass-partitions-dubai": "/glass-partition-dubai",
  "/services/shower-enclosures-dubai": "/shower-glass-dubai",
  "/services/glass-facades-dubai": "/glass-facade-dubai",
  "/services/glass-doors": "/glass-door-installation-dubai",
} as const;

export function permanentRedirect(request: Request, to: string): Response {
  const search = new URL(request.url).search;
  return new Response(null, {
    status: 301,
    headers: { Location: `${to}${search}`, "Cache-Control": "public, max-age=86400" },
  });
}
