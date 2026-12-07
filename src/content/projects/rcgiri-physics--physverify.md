---
repo: "rcgiri-physics/physverify"
name: "physverify"
description: "Code verification for numerical simulation: test whether simulation code behaves as the mathematics predicts (convergence order, exact and manufactured solutions, conservation laws, time-integration coefficients)"
readmeQualityOk: true
url: "https://github.com/rcgiri-physics/physverify"
homepage: "https://rcgiri-physics.github.io/physverify/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["computational-physics", "method-of-manufactured-solutions", "numerical-methods", "physics", "pytest", "python", "simulation", "testing", "verification", "butcher-tableau"]
stars: 11
forks: 7
openIssues: 9
closedIssues: 67
watchers: 0
contributors: 8
recentReleases: 10
createdAt: "2026-10-19T11:17:07Z"
lastCommitAt: "2026-12-07T13:59:35Z"
lastReleaseAt: "2026-10-31T15:55:43Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 97
undervaluedScore: 68
maintainers: ["rcgiri-physics", "Mazen-alshryfy", "techkayacodes"]
openGraphImageUrl: "https://opengraph.githubassets.com/58b6d20f3eeb5f6ba68b3a943675b8f844ec26cb9cb0d55b1cbef43d1f99eda6/rcgiri-physics/physverify"
discussionCount: 1
---

# physverify — code verification for numerical simulation

**Test whether simulation code behaves as the mathematics predicts.** Check convergence order, agreement with exact or manufactured solutions, conservation laws, and time-integration coefficients.

A simulation can run, give plausible numbers and still be wrong: a sign slip, a missing factor of 2, one coefficient copied with a digit dropped. Comparing with one stored answer rarely shows it, because nobody knows the exact answer for a real simulation. The mathematics still predicts things you can test: the error must shrink at the method's order, a manufactured solution must come back, an insulated domain must keep its heat, a Runge–Kutta table must satisfy its order conditions. physverify runs those tests and says in plain words what was tested and what came out: PASS, FAIL, EXACT or INCONCLUSIVE, with the numbers.
