---
repo: "jwa-software/rocq-principia"
name: "rocq-principia"
description: "Library for Rocq"
readmeQualityOk: true
url: "https://github.com/jwa-software/rocq-principia"
language: "Rocq Prover"
languages: ["Rocq Prover"]
languagePcts: [99]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-09-13T19:27:02Z"
lastCommitAt: "2026-12-05T12:14:41Z"
lastReleaseAt: "2026-12-03T19:47:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 52
maintainers: ["jwa-software"]
openGraphImageUrl: "https://opengraph.githubassets.com/934948c36273e5b56f8e8939df637959c87d3af7cf5109fdfff31a7ba10ab956/jwa-software/rocq-principia"
---

# Principia
Library for Rocq

A general-purpose Rocq library in layers, under the logical root `Principia`.

---

## Why

- **A clean room.** Every definition, notation and proof is written from first principles. No definition or proof is taken from Rocq's standard library.
- **Names that say what they mean.** In Rocq's own library a law is called `plus_n_Sm` or `le_n_S`, and a reader has to learn each name before a proof can be read. In Principia every name is made of full English words and states the law: `Nat0.addition.commutativity`, `List.concatenation.right.identity`.
- **Proofs that read as logic is taught.** Rocq's usual tactics work backward: `apply` strips the goal layer by layer into the premises of a lemma, the reverse of a derivation in a logic course. Principia's tactics go forward, from what is known to what follows, under the names logic gives them: `modus ponens`, `modus tollens`, the syllogisms. `apply` does not exist in Principia.

---
