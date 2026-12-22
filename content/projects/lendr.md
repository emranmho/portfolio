---
name: "LendR"
summary: "Lending and personal budget tracker for web and Android."
stack: [dotnet, csharp, efcore, postgresql, react, typescript, docker, github-actions, android]
repoUrl:
liveUrl:
featured: true
order: 2
---

A web and Android app for tracking money lent and borrowed, where both sides confirm each loan, plus personal expenses and budgets. A SoftRitual product, live with 85 active users; Google Play release planned. The ASP.NET Core 10, EF Core and PostgreSQL backend has 110 REST endpoints as vertical slices with MediatR. Loans are two-party: the other person approves or rejects, and either side records partial payments. Serializable transactions mean simultaneous payments cannot exceed the balance. Sign-in works with password, Google and fingerprint, with rotating device tokens and reuse detection. Web and Android come from one React and TypeScript codebase, with a custom Android plugin for verified in-app updates. GitHub Actions runs tests, versioned Docker deployments and signed Android builds; 1,300+ automated tests.
