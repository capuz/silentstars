---
repo: "DenDizirik/graphite-browser-android"
name: "graphite-browser-android"
description: "A security-first browser for any Android with built-in privacy protections. Based on GrapheneOS Vanadium."
readmeQualityOk: true
url: "https://github.com/DenDizirik/graphite-browser-android"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [67, 30]
topics: ["android", "browser", "chromium", "privacy", "vanadium"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-07T06:15:31Z"
lastCommitAt: "2026-12-22T12:50:47Z"
lastReleaseAt: "2026-12-19T08:58:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 52
maintainers: ["DenDizirik"]
openGraphImageUrl: "https://opengraph.githubassets.com/783bd26c1ed231660574f2e56f88da94dad1de95c78703fe0b159492a3a7347e/DenDizirik/graphite-browser-android"
---

---

## What Graphite is

Graphite is [Vanadium](https://github.com/GrapheneOS/Vanadium) adapted to run
on regular Android phones. It brings over Vanadium's browser hardening and
built-in ad and tracker blocking.

## Security and privacy

- **Compiler hardening:** CFI, ThinLTO, stack protector, stack-clash protection,
  zero-initialized locals, V8 sandbox and BTI.
- **JITless by default:** JavaScript runs without a JIT. WebAssembly uses the
  DrumBrake interpreter with bounds checks. Sites can be granted a JIT exception.
- **Site isolation:** Origin-keyed SiteInstances, out-of-process frames,
  isolated renderer UIDs, `NoNewPrivs` and seccomp. Back/forward cache (BFCache)
  preserves isolation when restoring a page.
- **Telemetry off by default:** Metrics, crash uploads, variations, domain
  reliability, Omaha update checks and component-updater pings are disabled.
  Signed security components use Chromium's Google endpoints in Graphite.
  See the [network audit](https://github.com/DenDizirik/graphite-browser-android/blob/HEAD/docs/NETWORK-AUDIT.md).
