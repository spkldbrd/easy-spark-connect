import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { WP_BASE, type WPPost } from "@/lib/wp";
import { isIndexableSlug, isSyndicationSchedule } from "@/lib/blog-indexability";

const BASE_URL = "https://digitalsolution.com";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const STATIC_ENTRIES: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/managed-it-services", changefreq: "monthly", priority: "0.9" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/ai-solutions", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" },
  { path: "/blog", changefreq: "daily", priority: "0.9" },
  { path: "/locations/atascadero", changefreq: "monthly", priority: "0.7" },
  { path: "/locations/paso-robles", changefreq: "monthly", priority: "0.7" },
  { path: "/locations/san-luis-obispo", changefreq: "monthly", priority: "0.7" },
  { path: "/locations/arroyo-grande", changefreq: "monthly", priority: "0.7" },
  { path: "/locations/morro-bay", changefreq: "monthly", priority: "0.7" },
  { path: "/locations/templeton", changefreq: "monthly", priority: "0.7" },
  { path: "/locations/santa-margarita", changefreq: "monthly", priority: "0.7" },
  { path: "/locations/nipomo", changefreq: "monthly", priority: "0.7" },
  { path: "/locations/cayucos", changefreq: "monthly", priority: "0.7" },
  { path: "/locations/avila-beach", changefreq: "monthly", priority: "0.7" },
  { path: "/website-design", changefreq: "monthly", priority: "0.8" },
  { path: "/network-cabling", changefreq: "monthly", priority: "0.8" },
  { path: "/hardware-procurement", changefreq: "monthly", priority: "0.8" },
  { path: "/managed-backup", changefreq: "monthly", priority: "0.8" },
  { path: "/business-voip", changefreq: "monthly", priority: "0.8" },
  { path: "/microsoft-365", changefreq: "monthly", priority: "0.8" },
  { path: "/cybersecurity", changefreq: "monthly", priority: "0.8" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
];

async function fetchAllPostEntries(): Promise<SitemapEntry[]> {
  const entries: SitemapEntry[] = [];
  const catRes = await fetch(`${WP_BASE}/categories?slug=techtips&_fields=id`);
  if (!catRes.ok) throw new Error(`WP category fetch failed: ${catRes.status}`);
  const techtipsId = ((await catRes.json()) as { id: number }[])[0]?.id;
  let page = 1;
  let totalPages = 1;
  do {
    const res = await fetch(`${WP_BASE}/posts?per_page=100&page=${page}&_fields=slug,modified,date,categories`);
    if (!res.ok) throw new Error(`WP fetch failed: ${res.status}`);
    totalPages = Number(res.headers.get("x-wp-totalpages") || "1");
    const posts = (await res.json()) as (Pick<WPPost, "slug" | "modified" | "date"> & { categories?: number[] })[];
    for (const p of posts) {
      if (!isIndexableSlug(p.slug)) continue;
      if (techtipsId !== undefined && p.categories?.includes(techtipsId) && isSyndicationSchedule(p.date)) continue;
      entries.push({
        path: `/blog/${p.slug}`,
        lastmod: p.modified ? new Date(p.modified).toISOString() : undefined,
        changefreq: "monthly",
        priority: "0.6",
      });
    }
    page += 1;
  } while (page <= totalPages);
  return entries;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        let entries: SitemapEntry[] = [...STATIC_ENTRIES];
        try {
          const posts = await fetchAllPostEntries();
          entries = entries.concat(posts);
        } catch (err) {
          console.error("Sitemap: WP fetch failed; serving static entries only.", err);
        }

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
