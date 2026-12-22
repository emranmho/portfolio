---
name: "ClothStore"
summary: "The shop and back office for AHD Apparels, a cash-on-delivery business. I lead the team and wrote most of the code. If a customer taps twice on a slow connection, they still get one order."
stack: [dotnet, csharp, efcore, postgresql, nextjs, react, typescript, docker, github-actions]
repoUrl:
liveUrl: "https://ahdapparels.store"
featured: true
order: 1
topPosition: 2
details:
  company: "SoftRitual"
  role: "Lead the team, wrote most of the code"
  builtWith: ".NET 10, PostgreSQL, Next.js, Docker"
  stat: { value: "180–200", large: false }
  result: "orders a month, live since July 2026"
  diagram:
    label: "Two identical checkout requests produce one order"
    rows:
      - - { title: "Checkout", note: "first tap" }
        - { title: "Checkout", note: "second tap" }
      - - { title: "One order", note: "never a duplicate", highlight: true }
  points:
    - title: "One order, even with two taps"
      text: "A repeated checkout request returns the original order instead of creating a second one."
    - title: "Stock and coupons stay correct"
      text: "When two customers order at the same moment, they can't both take the last item or the same coupon."
    - title: "Staff access changes at once"
      text: "There are 65 separate permissions, checked live, so removing someone's access takes effect immediately."
    - title: "Tested before every release"
      text: "850+ automated tests, with releases automated through GitHub Actions and Docker."
---

## The problem

AHD Apparels sells clothes online and takes payment in cash on delivery. The shop needed a storefront for customers and a back office for staff, and it had to stay correct when connections are slow and several people order at once.

The easiest mistake to make is a duplicate order. A customer taps the order button, nothing seems to happen, and they tap again.

## How checkout avoids duplicate orders

Each checkout request is reduced to a short fingerprint, called a hash. Two taps on the same order produce the same fingerprint, so the system can recognize the second one as a repeat.

A PostgreSQL advisory lock makes identical requests wait for each other, even if they arrive at the same moment. The first one creates the order. The second one finds it and returns it, so the customer sees one normal confirmation.

## Keeping stock and coupons correct

Stock uses optimistic concurrency. Before saving a change, the system checks that the stock hasn't changed since it was read. If another order got there first, the change is refused instead of selling the same item twice.

A coupon is checked and claimed in a single step, so two orders can't both use the last one.

## How it's built

The backend is a .NET 10 minimal API with 192 endpoints over a 41-table PostgreSQL database. It is organized as vertical slices, so the code for each feature stays together.

There are two Next.js 16 apps in front of it. Both talk to the API through their own server, a design called Backend-for-Frontend, so API tokens never reach the browser.

## Testing and releases

More than 850 automated tests back each release, and GitHub Actions and Docker handle the release itself. The shop has been live since July 2026 and handles 180–200 orders a month.
