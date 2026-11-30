import { createFileRoute } from "@tanstack/react-router";

// Old URL still receiving visits; permanently redirect to the matching current page.
export const Route = createFileRoute("/curved-glass-partitions-bend-glass")({
  server: {
    handlers: {
      GET: async () =>
        new Response(null, {
          status: 301,
          headers: { Location: "/blog/curved-glass-partitions-dubai", "Cache-Control": "public, max-age=86400" },
        }),
    },
  },
});
