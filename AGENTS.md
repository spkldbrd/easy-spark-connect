# Architecture rules

- Keep route-specific content and buildSeo metadata in leaf routes; use shared section components only for layout, so each service and city retains unique indexable HTML.
- Use local-seo builders for full headquarters NAP, service, and FAQ structured data; service areas must never imply a branch address.
- CityPage responseCopy is city-specific; North County hour-based claims must not be inherited by central or South County pages.
- Emit GA4 conversions through the guarded analytics helper and delegate link/CTA clicks once from the root; record form leads only after successful submission and never send form contents to analytics.
- Registration aliases use server handlers with relative 301 Location headers so previews remain on their current origin.
- Legacy WordPress URLs use an exact shared redirect map and thin server-only GET/HEAD routes; keep child aliases unnested from legacy parents so current pages and unknown URLs remain unaffected.- Individual service pages (e.g. /managed-backup, /business-voip) use ServiceDetailPage; /managed-it-services stays the hub layout. Why: consistent look and no one-off layouts.
- /pricing is direct-URL only: noindex, not in the sitemap, and no user-facing links or calculator mentions anywhere else. Why: internal/client sharing only.
- ServiceDetailPage passes route-owned imageAlt to PageHero; empty alt is reserved for decorative imagery so meaningful service images can be described without changing other pages.
