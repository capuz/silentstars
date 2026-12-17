---
repo: "rcrida/jcsp"
name: "jcsp"
description: "Java Constraint Satisfaction Problems"
readmeQualityOk: true
url: "https://github.com/rcrida/jcsp"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-10T08:56:51Z"
lastCommitAt: "2026-12-17T11:23:32Z"
lastReleaseAt: "2026-05-21T16:00:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 50
maintainers: ["rcrida", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/118f8ca151b54838bcc52eaf81d979e4f3f672789f082b188bc3395cdf7d4414/rcrida/jcsp"
discussionCount: 1
---

# jcsp — constraint solving for modern Java

jcsp is a constraint programming solver for Java 21+. Describe a problem as variables, domains
and constraints; get back a lazy `Stream` of solutions, or the optimum of an objective.

## Why jcsp

- **Values, not mutable state.** Variables, domains, constraints and assignments are immutable,
  so a solve's state can be shared, inspected and tested without trailing or undo. jcsp trades
  some raw speed for that.
- **Answers you can trust.** `getSolution()` returning `Optional.empty()` is a proof that no
  solution exists; running out of time or being cancelled throws instead. A drained optimization
  stream is a proof of optimality.
- **Real-world inputs.** It reads XCSP3 competition instances directly, and every solution its
  corpus runner finds is checked by the XCSP3 project's own `SolutionChecker`.
- **Streams and parallelism.** Solutions arrive as a `Stream<Assignment>`, independent
  subproblems are solved concurrently, and local-search restarts run in parallel.
