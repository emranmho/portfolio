---
name: "StockLine"
summary: "An inventory system for our stock business. I led its modernization in a two-person team: all nine feature areas moved from a legacy ASP.NET MVC app to a .NET 10 API and a React front end on PostgreSQL."
stack: [dotnet, csharp, react, typescript, postgresql, efcore, docker, clean-architecture, rest-api, playwright]
repoUrl:
liveUrl:
featured: false
order: 3
---

An inventory and lot management system used to manage our stock business, a SoftRitual project. I led its modernization in a 2-person team. We moved it from a legacy ASP.NET MVC app to a Clean Architecture API with MediatR vertical slices and Carter minimal APIs. All 9 feature areas were ported to a React 19 + TypeScript SPA with TanStack Query, JWT authentication and role-based route guards. The database moved from SQLite to PostgreSQL with EF Core migrations applied on startup. Both apps are containerized with multi-stage Docker builds and nginx, with Playwright end-to-end tests across mobile, tablet and desktop.
