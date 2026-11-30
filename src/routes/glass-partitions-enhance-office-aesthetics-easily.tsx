import { createFileRoute } from "@tanstack/react-router";

// Old URL still receiving visits; permanently redirect to the matching current page.
export const Route = createFileRoute("/glass-partitions-enhance-office-aesthetics-easily")({
  server: {
    handlers: {
      GET: async () =>
        new Response(null, {
          status: 301,
          headers: { Location: "/office-glass-partition-dubai", "Cache-Control": "public, max-age=86400" },
        }),
    },
  },
});
