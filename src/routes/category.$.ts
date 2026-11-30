import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

// Legacy WordPress archive URLs — permanent redirect to the blog index.
export const Route = createFileRoute("/category/$")({
  server: { handlers: {
    GET: () => new Response(null, { status: 301, headers: { Location: "/blog" } }),
    HEAD: () => new Response(null, { status: 301, headers: { Location: "/blog" } }),
  } },
});
