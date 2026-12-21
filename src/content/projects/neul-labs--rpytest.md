---
repo: "neul-labs/rpytest"
name: "rpytest"
description: "Run your pytest suite faster. Change nothing."
readmeQualityOk: true
url: "https://github.com/neul-labs/rpytest"
homepage: "https://rpytest.neullabs.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["pytest", "python", "rust", "drop-in", "neul-labs", "npm", "pypi", "test-framework", "test-runner", "fast-tests"]
stars: 13
forks: 7
openIssues: 21
closedIssues: 18
watchers: 0
contributors: 6
recentReleases: 1
createdAt: "2025-12-12T23:24:20Z"
lastCommitAt: "2026-12-21T14:43:51Z"
lastReleaseAt: "2026-12-18T12:21:53Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 61
undervaluedScore: 67
maintainers: ["dipankar", "BlackYuriJDU", "easedai"]
openGraphImageUrl: "https://opengraph.githubassets.com/cfa46cab8c5c80ac324daa072aeb396c8d1f1077480b1005eaa37093f165fbc2/neul-labs/rpytest"
discussionCount: 4
---

# rpytest

**Run your pytest suite faster. Change nothing.**

rpytest is a Rust-powered, drop-in replacement for `pytest` that eliminates startup and collection overhead while keeping your existing tests, fixtures, and plugins completely untouched.

**[Website](https://rpytest.neullabs.com)** · **[Documentation](https://docs.neullabs.com/rpytest)** · **[GitHub](https://github.com/neul-labs/rpytest)**

```bash
# Install and run - that's it
pip install rpytest
rpytest
```

## Why rpytest?

| Metric | pytest | rpytest | Improvement |
|--------|--------|---------|-------------|
| Wall clock (480 tests) | 2.91s | 1.55s | **1.9x faster** |
| CLI memory usage | 35.8 MB | 6.2 MB | **5.8x less** |

The speed comes from a persistent daemon that keeps Python warm between runs. No more paying interpreter startup costs on every invocation.
