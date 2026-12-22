---
name: "This website's API"
summary: "The .NET API behind this website, which I built and look after. You can send it real requests from your browser, or see how it is performing right now."
stack: [dotnet, csharp, efcore, sqlite, docker]
repoUrl: "https://github.com/emranmho/portfolio"
liveUrl: "https://api.emran.blog/docs"
featured: false
order: 6
---

A production-deployed Minimal API where the architecture is the exhibit: layered projects with compile-enforced dependency rules, CQRS via MediatR on exactly two endpoints as a pattern demo, SQLite-backed metrics collected by custom middleware, and a rate-limited public playground. Deployed by Dokploy behind Traefik, gated by GitHub Actions.
