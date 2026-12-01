import { expect, test } from "bun:test";
import { getLegacyRedirectTarget, legacyRedirectResponse } from "./legacy-redirects.ts";

const expectedRedirects = {"/keeper-setup-guide": "/blog/keeper-setup-guide", "/new-client-form": "/contact", "/secure-form": "/pay", "/check-my-email-compliance": "/blog/email-deliverability-changes-what-you-need-to-know", "/althouse-and-meade-remote-work-survey": "/contact", "/cloud": "/microsoft-365", "/cloud-services": "/microsoft-365", "/locations/pismo-beach": "/locations/arroyo-grande", "/locations/grover-beach": "/locations/arroyo-grande", "/locations/oceano": "/locations/arroyo-grande", "/locations/shell-beach": "/locations/arroyo-grande", "/services/cloud": "/microsoft-365", "/have-i-been-hacked": "/cybersecurity", "/checklist": "/blog/work-from-home-solutions", "/checklist/pdf-download-2617": "/blog/work-from-home-solutions", "/voip-services": "/business-voip", "/services/voip-services": "/business-voip", "/compliance": "/cybersecurity", "/services/compliance": "/cybersecurity", "/services": "/managed-it-services", "/reviews": "/about", "/attribution": "/about", "/managed-services": "/managed-it-services", "/services/managed-services": "/managed-it-services", "/backup-dr": "/managed-backup", "/services/backup-dr": "/managed-backup", "/services/backup-dr/digital-signage-business-space": "/managed-it-services", "/thanks": "/contact", "/halo-customization-services": "/contact", "/holidays": "/contact", "/payment": "/pay", "/technology": "/managed-it-services", "/web": "/website-design", "/media": "/contact", "/services/media": "/contact", "/onboarding-form": "/contact", "/join": "/about", "/blog/microsoft-teams-end-user-training-video/microsoft-teams-720x362": "/blog/microsoft-teams-end-user-training-video"};

for (const [path, target] of Object.entries(expectedRedirects)) {
  test(`${path} and its trailing slash redirect to ${target}`, async () => {
    for (const variant of [path, `${path}/`]) {
      expect(getLegacyRedirectTarget(variant)).toBe(target);
      for (const method of ["GET", "HEAD"]) {
        const local = legacyRedirectResponse({ request: new Request(`https://preview.example${variant}`, { method }) });
        expect(local.status).toBe(301);
        expect(local.headers.get("location")).toBe(target);
        const response = await fetch(`http://localhost:8080${variant}`, { method, redirect: "manual" });
        expect(response.status).toBe(301);
        expect(response.headers.get("location")).toBe(target);
      }
    }
  });
}
for (const archive of ["author", "category", "tag"]) {
  test(`legacy blog ${archive} archive redirects to /blog`, async () => {
    for (const method of ["GET", "HEAD"]) {
      for (const suffix of ["", "/"]) {
        const path = `/blog/${archive}/example${suffix}`;
        expect(getLegacyRedirectTarget(path)).toBe("/blog");
        const response = await fetch(`http://localhost:8080${path}`, { method, redirect: "manual" });
        expect(response.status).toBe(301);
        expect(response.headers.get("location")).toBe("/blog");
      }
    }
  });
}
for (const path of ["/", "/contact", "/blog", "/pay", "/about", "/managed-it-services", "/microsoft-365", "/cybersecurity", "/ai-solutions", "/locations/atascadero", "/locations/paso-robles", "/locations/san-luis-obispo", "/locations/arroyo-grande", "/unknown", "/services/unknown", "/blog/keeper-setup-guide"]) {
  test(`${path} is not a legacy redirect`, () => {
    expect(getLegacyRedirectTarget(path)).toBeUndefined();
    expect(legacyRedirectResponse({ request: new Request(`https://preview.example${path}`) }).status).toBe(404);
  });
}
for (const path of ["/", "/contact", "/blog"]) {
  test(`${path} still serves HTTP 200 without redirects`, async () => {
    const response = await fetch(`http://localhost:8080${path}`, { redirect: "manual" });
    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
  });
}
