---
repo: "PandelisZ/cryptographically-verifiable-ci-runner"
name: "cryptographically-verifiable-ci-runner"
description: "vci: cryptographically verifiable CI. Skip tests a trusted signer already ran against identical inputs."
readmeQualityOk: true
url: "https://github.com/PandelisZ/cryptographically-verifiable-ci-runner"
homepage: "https://pandelisz.github.io/cryptographically-verifiable-ci-runner/"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
topics: ["cache", "ci", "scale", "speed"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-28T09:03:12Z"
lastCommitAt: "2026-12-21T11:04:44Z"
lastReleaseAt: "2026-10-15T17:37:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 52
maintainers: ["PandelisZ", "cursor[bot]", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/f2002c3a3212ddf055940812ed783044ee14232527630dde86ac5ef3af29b989/PandelisZ/cryptographically-verifiable-ci-runner"
---

# vci

**Stop paying CI to re-run tests you already ran.** Up to 90% less CI time per pull request, with a signed proof behind every skipped test.

vci is a command-line tool and a GitHub Action. A developer or an AI agent runs some tests on their own machine; vci records exactly what those tests depended on, signs that record, and stores it in git. When the pull request reaches CI, vci checks each record and runs only the tests nobody has already run against the same inputs.

```
$ vci plan --base-ref origin/main
SKIP spec/models/order_spec.rb     (attested by alice@example.com (SHA256:tsNeKgQt…))
SKIP services/pricing              (attested by build-agent (SHA256:RASHZ3Nm…))
RUN  spec/requests/orders_spec.rb  (no attestation)
RUN  services/billing              (no valid attestation (1 candidates; best failed inputs: entry:services/billing/rates.json))
2 to skip, 2 to run
```

Works with **Vitest, node:test (`node --test`), pytest, Go, Cargo, Rails (Minitest) and RSpec**, on macOS and Linux. MIT.
