import { hasCategorySlug, type WPPost } from "@/lib/wp";

/** Pending review by William — noindex and kept out of the sitemap. */
export const UNSURE_SLUGS = new Set([
  "be-aware-of-covid-19-phishing-scams",
  "internet-issues-try-clearing-your-browser-cache",
]);

/** Syndicated (MSP Marketing Edge) posts — noindex and kept out of the sitemap. */
export const CANNED_SLUGS = new Set([
  "its-time-to-govern-team-ai-use",
  "beware-the-next-generations-of-phishing-attacks",
  "habits-to-make-your-windows-11-pc-last-longer",
  "how-to-stop-ai-projects-from-stalling",
  "still-relying-on-windows-10-extended-support-time-to-upgrade",
  "dont-trust-ai-with-these-security-essentials",
  "is-this-the-top-productivity-app-for-windows",
  "teams-update-stop-accidental-quitting",
  "is-data-security-your-main-priority",
  "windows-11s-focus-on-efficiency",
  "beware-this-alert-from-microsoft-azure",
  "how-to-stop-ai-in-an-emergency",
  "microsoft-fixing-the-biggest-issues-in-windows",
  "stop-ai-agents-creating-security-blind-spot",
  "beware-of-this-fake-windows-11-update",
  "should-you-stop-ai-on-fridays",
  "warning-dont-fall-for-fake-captcha",
  "whats-new-in-copilot-wave-3",
  "only-one-thing-you-can-rely-on-cybercriminals-for",
  "should-businesses-use-an-ai-voice-assistant",
  "yet-another-performance-boost-for-windows-eleven",
  "could-this-really-be-the-future-of-cybersecurity",
  "are-your-employees-becoming-ai-middleware",
  "is-your-team-using-prohibited-ai-tools",
  "ai-saves-time-but-dont-let-it-replace-your-personality",
  "excel-is-getting-better-at-finding-the-answers",
  "ai-can-save-time-but-is-it-really-saving-money",
  "remember-everyone-need-cybersecurity-training",
  "microsoft-is-preparing-for-a-cyberthreats-that-hasnt-happened-yet",
  "are-you-measuring-ai-or-just-paying-for-ai",
  "are-you-still-using-password-you-created-years-ago",
  "dont-forget-to-protect-your-browsing-privacy",
]);

/** Known original company posts (documentation; indexable by default anyway). */
export const INDEXABLE_SLUGS = new Set([
  "welcome-to-our-new-website",
  "label-printers-wine-club-shipments",
  "work-from-home-solutions",
  "a-word-about-equipment",
  "press-release-coronavirus",
  "web-meeting-tips-tricks",
  "microsoft-teams-end-user-training-video",
  "advisory2020",
  "press-release-coronavirus-scam-advisory",
  "requesting-support",
  "email-deliverability-changes-what-you-need-to-know",
  "classic-outlook-50gb-limit-fix",
  "keeper-setup-guide",
]);

/** Weekly syndication schedule publishes at 00:05:00. */
export function isSyndicationSchedule(date: string | undefined): boolean {
  return !!date && date.includes("T00:05:00");
}

export function isIndexableSlug(slug: string): boolean {
  return !CANNED_SLUGS.has(slug) && !UNSURE_SLUGS.has(slug);
}

export function isIndexablePost(post: WPPost): boolean {
  if (!isIndexableSlug(post.slug)) return false;
  if (INDEXABLE_SLUGS.has(post.slug)) return true;
  if (hasCategorySlug(post, "techtips") && isSyndicationSchedule(post.date)) return false;
  return true;
}
