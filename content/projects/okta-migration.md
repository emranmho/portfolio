---
name: "Okta migration"
summary: "A clinical-research platform needed a new sign-in provider without losing a single account. I led the migration and built the batch system behind it, so a failed step could be retried safely."
stack: [dotnet, csharp, dapper, polly, oauth, okta]
repoUrl:
liveUrl:
featured: true
order: 0
topPosition: 1
details:
  company: "ReliSource"
  role: "Led the migration, built the system"
  builtWith: ".NET 10, Dapper, Polly, OAuth 2.0"
  stat: { value: "60,000+", large: true }
  result: "accounts moved in one run, with zero data loss"
  diagram:
    label: "Accounts go from the old sign-in through a batch system with safe retries to Okta"
    rows:
      - - { title: "Old sign-in", note: "60,000+ accounts" }
      - - { title: "Batch system", note: "retries safely", highlight: true }
      - - { title: "Okta", note: "zero lost" }
  points:
    - title: "Sending an account twice does no harm"
      text: "When a request fails halfway, you often can't tell whether it arrived. Processing is repeatable, so any account can safely be sent again."
    - title: "Temporary failures are retried"
      text: "The batch system waits and tries again, so a brief network or service problem doesn't stop the run."
    - title: "Access tokens are reused"
      text: "The system signs in to Okta as an application and keeps its token, instead of asking for a new one with every request."
---

## The problem

The platform's users had to move from an older sign-in system to Okta. In a move like this, one missing account is one person who may not be able to sign in, so "mostly worked" was not good enough.

## How the migration ran

I built a batch system in .NET 10, with Dapper for the database work. It signs in to Okta as an application, using OAuth 2.0 client credentials, and keeps its access token so it doesn't have to ask for a new one with every request.

Across 60,000+ accounts, some requests can be expected to fail for a moment. Polly retries those automatically, so a short network or service problem doesn't stop the run.

## Why retries had to be safe

Retrying only helps if sending something twice does no harm. When a request fails halfway, you often can't tell whether it arrived. If a second attempt could create a duplicate or overwrite good data, every retry would be a new risk.

So processing is idempotent: sending the same account again gives the same result as sending it once. After any failure, the safe answer is always to send it again.

## The result

All 60,000+ accounts moved to Okta in a single run, with zero data loss.
