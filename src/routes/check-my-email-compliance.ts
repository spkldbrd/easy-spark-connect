import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { legacyRedirectResponse } from "@/lib/legacy-redirects";

export const Route = createFileRoute("/check-my-email-compliance")({
  server: { handlers: { GET: legacyRedirectResponse, HEAD: legacyRedirectResponse } },
});
