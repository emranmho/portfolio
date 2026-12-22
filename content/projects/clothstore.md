---
name: "ClothStore"
summary: "E-commerce and order management platform: the cash-on-delivery storefront and back office for AHD Apparels."
stack: [dotnet, csharp, efcore, postgresql, nextjs, react, typescript, docker, github-actions]
repoUrl:
liveUrl: "https://ahdapparels.store"
featured: true
order: 1
---

The cash-on-delivery storefront and back office for AHD Apparels (ahdapparels.store), live since July 2026 and handling 180–200 orders a month. A SoftRitual product, built by a team of three; I lead the project and wrote most of the code. It is a .NET 10 minimal API organized as vertical slices: 192 endpoints over a 41-table PostgreSQL database. Idempotent checkout uses request hashing and PostgreSQL advisory locks, so a retried request returns the original order. Optimistic concurrency on stock and atomic coupon claims handle simultaneous orders. Permission-based access control has 65 permissions, checked live so revoked access takes effect immediately. Two Next.js 16 apps use a Backend-for-Frontend design that keeps API tokens out of the browser. Releases are automated with GitHub Actions and Docker, backed by 850+ automated tests.
