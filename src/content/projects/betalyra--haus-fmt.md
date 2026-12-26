---
repo: "betalyra/haus-fmt"
name: "haus-fmt"
description: "A data format that feels like home."
readmeQualityOk: true
url: "https://github.com/betalyra/haus-fmt"
homepage: "https://haus-fmt.org"
language: "TypeScript"
topics: ["data-format", "extensible-records", "json-alternative", "polymorphic-variants"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-11-07T22:41:04Z"
lastCommitAt: "2026-12-26T20:40:33Z"
lastReleaseAt: "2026-12-23T17:55:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 58
maintainers: ["sigma-andex"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5b90da3490dd68cacc05bbe1be98221e3d01504878e8374d7c8a9c6f4fa9044/betalyra/haus-fmt"
---

haus

**A data format for humans: friendly to write, pleasant to read, and at home in your code.**

> ⚠️ **Highly experimental.** Everything may still change. Play with it, but don't use it in production.

## haus in a nutshell

haus lets your data say what it means. An order isn't a bag of strings and flags: it is `Shipped`, `Pending` or `Cancelled`, its total is exact `Money`, and an empty note is plainly `None`. You write it the way you'd sketch it in a notebook, with comments, no quoted keys and no fuss about the last comma. Your code reads it straight into real types.

```haus
// Comments are welcome, keys don't need quotes, trailing commas are fine.
{
  order: 1042,
  total: Money(30.30, EUR),
  status: Shipped { at: Instant("2026-11-08T09:12:00Z") },
  gift: True,
  note: None,
}
```

And a stream of events is just one item after another, which you can append to at any time:

```haus
UserCreated { id: 42, email: "jan@example.com" },
PaymentReceived { id: 42, amount: Money(19.99, EUR) },
Heartbeat,
```

New kinds of events can show up later: a reader that only cares about users just skips the rest, without breaking.
