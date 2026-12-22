---
name: "LendR"
summary: "A web and Android app for money lent between people. Both sides confirm each loan, and two payments at the same moment can never exceed the balance. I lead the build."
stack: [dotnet, csharp, efcore, postgresql, react, typescript, docker, github-actions, android]
repoUrl:
liveUrl:
featured: true
order: 2
topPosition: 3
details:
  company: "SoftRitual"
  role: "Lead the build"
  builtWith: ".NET 10, PostgreSQL, React, Android"
  result: "85 active users, with a Google Play release planned."
  diagram:
    label: "Lender and borrower both confirm one shared record"
    rows:
      - - { title: "Lender", note: "confirms" }
        - { title: "Borrower", note: "confirms" }
      - - { title: "One record", note: "shared by both", highlight: true }
  points:
    - title: "Both people agree on every loan"
      text: "The other person approves or rejects each loan, and either side can record part payments."
    - title: "Payments can't exceed the balance"
      text: "Even if two payments are made at the same moment, together they can't come to more than is owed."
    - title: "Sign in with a password, Google or fingerprint"
      text: "Device tokens change with use, and a reused token is detected."
    - title: "One codebase for web and Android"
      text: "Both come from the same React and TypeScript code, backed by 1,300+ automated tests."
---

## The problem

When people lend each other money, each side keeps their own memory of it. LendR gives both of them one shared record that they have both agreed to. It also tracks personal expenses and budgets.

## Two people, one record

A loan involves two people, so one person can't simply declare it. When someone records a loan, the other person approves or rejects it. After that, either side can record part payments against the same balance.

## Stopping payments from exceeding the balance

Because either side can record a payment, two can arrive at the same moment. If each one checked the balance separately, both could look fine, and together they could come to more than is owed.

LendR records payments in serializable transactions. The database treats simultaneous payments as if they happened one after the other, so the second is always checked against the balance the first one left.

## Signing in safely

People can sign in with a password, Google or a fingerprint. For fingerprint sign-in, the device holds a token that is replaced as it is used. If an old token appears again, it may have been copied, and the system detects it.

## How it's built

The backend uses ASP.NET Core 10, EF Core and PostgreSQL. Its 110 REST endpoints are organized as vertical slices with MediatR, so the code for each feature stays together.

The web and Android apps come from one React and TypeScript codebase. A custom Android plugin lets the app install verified updates from inside the app.

## Testing and releases

GitHub Actions runs the tests, deploys versioned Docker images and builds the signed Android app. There are more than 1,300 automated tests. LendR has 85 active users, and a Google Play release is planned.
