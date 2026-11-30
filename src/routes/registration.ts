import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

export const Route = createFileRoute("/registration")({
  server: { handlers: {
    GET: () => new Response(null, { status: 301, headers: { Location: "/contact" } }),
    HEAD: () => new Response(null, { status: 301, headers: { Location: "/contact" } }),
  } },
});