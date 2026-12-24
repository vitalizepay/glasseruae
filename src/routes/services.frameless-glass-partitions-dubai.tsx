import { createFileRoute } from "@tanstack/react-router";
import { RETIRED_PAGES, permanentRedirect } from "@/lib/redirects";

const FROM = "/services/frameless-glass-partitions-dubai";

// Merged into the page it redirects to; kept as a server-side 301 for visitors and search engines.
export const Route = createFileRoute("/services/frameless-glass-partitions-dubai")({
  server: {
    handlers: {
      GET: async ({ request }) => permanentRedirect(request, RETIRED_PAGES[FROM]),
      HEAD: async ({ request }) => permanentRedirect(request, RETIRED_PAGES[FROM]),
    },
  },
});
