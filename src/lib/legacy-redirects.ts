/** Exact legacy URLs only: current pages and unknown paths are never redirected. */
export const LEGACY_REDIRECTS: Readonly<Record<string, string>> = {
  "/keeper-setup-guide": "/blog/keeper-setup-guide",
  "/new-client-form": "/contact",
  "/secure-form": "/pay",
  "/check-my-email-compliance": "/blog/email-deliverability-changes-what-you-need-to-know",
  "/althouse-and-meade-remote-work-survey": "/contact",
  "/cloud": "/microsoft-365",
  "/cloud-services": "/microsoft-365",
  "/services/cloud": "/microsoft-365",
  "/locations/pismo-beach": "/locations/arroyo-grande",
  "/locations/grover-beach": "/locations/arroyo-grande",
  "/locations/oceano": "/locations/arroyo-grande",
  "/locations/shell-beach": "/locations/arroyo-grande",
  "/have-i-been-hacked": "/cybersecurity",
  "/checklist": "/blog/work-from-home-solutions",
  "/checklist/pdf-download-2617": "/blog/work-from-home-solutions",
  "/voip-services": "/business-voip",
  "/services/voip-services": "/business-voip",
  "/compliance": "/cybersecurity",
  "/services/compliance": "/cybersecurity",
  "/services": "/managed-it-services",
  "/reviews": "/about",
  "/attribution": "/about",
  "/managed-services": "/managed-it-services",
  "/services/managed-services": "/managed-it-services",
  "/backup-dr": "/managed-backup",
  "/services/backup-dr": "/managed-backup",
  "/services/backup-dr/digital-signage-business-space": "/managed-it-services",
  "/thanks": "/contact",
  "/halo-customization-services": "/contact",
  "/holidays": "/contact",
  "/payment": "/pay",
  "/technology": "/managed-it-services",
  "/web": "/website-design",
  "/media": "/contact",
  "/services/media": "/contact",
  "/onboarding-form": "/contact",
  "/join": "/about",
  "/blog/microsoft-teams-end-user-training-video/microsoft-teams-720x362": "/blog/microsoft-teams-end-user-training-video",
};

export function getLegacyRedirectTarget(pathname: string): string | undefined {
  const path = pathname === "/" ? pathname : pathname.replace(/\/+$/, "");
  if (Object.hasOwn(LEGACY_REDIRECTS, path)) return LEGACY_REDIRECTS[path];
  if (/^\/blog\/(author|category|tag)\/[^/]+$/.test(path)) return "/blog";
  return undefined;
}

/** Shared GET/HEAD handler; no SSR page is created for legacy URLs. */
export function legacyRedirectResponse({ request }: { request: Request }): Response {
  const target = getLegacyRedirectTarget(new URL(request.url).pathname);
  return target
    ? new Response(null, { status: 301, headers: { Location: target } })
    : new Response(null, { status: 404 });
}