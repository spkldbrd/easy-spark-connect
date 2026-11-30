import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { legacyRedirectResponse } from "@/lib/legacy-redirects";

export const Route = createFileRoute("/althouse-and-meade-remote-work-survey")({
  server: { handlers: { GET: legacyRedirectResponse, HEAD: legacyRedirectResponse } },
});
