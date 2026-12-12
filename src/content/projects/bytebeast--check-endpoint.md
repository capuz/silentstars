---
repo: "bytebeast/check-endpoint"
name: "check-endpoint"
description: "Live per-phase HTTP timing probe: DNS, TCP, TLS, TTFB, body transfer, and streaming chunk timing (ITL), streamed as each phase completes."
readmeQualityOk: true
url: "https://github.com/bytebeast/check-endpoint"
homepage: "https://bytebeast.github.io/check-endpoint/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["api-testing", "cli", "curl", "devops", "dns", "http", "http-timing", "latency", "monitoring", "networking"]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-07-02T00:35:11Z"
lastCommitAt: "2026-12-12T18:47:22Z"
lastReleaseAt: "2026-12-12T18:47:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 61
maintainers: ["bytebeast", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1286614276/f0de1ced-3cde-4f17-a0dd-dc9edb9e90ab"
discussionCount: 2
---

# check-endpoint.py

> I originally wrote this script after discovering that curl can independently
> measure each phase of an HTTP connection. I've since vibe-coded it into
> something considerably more complete and robust.

**_A live, per-phase HTTP timing probe_**, like `curl -w` on steroids using
`pycurl`. Each timing field prints the moment it becomes available, so a hung
request visibly stalls at exactly the phase where it's stuck rather than
silently timing out.

**Built for checking internal and external endpoints from the outside in**,
especially the ones you don't control or can't get shell access to: a
third-party API, a partner's service, a backend hidden behind a load balancer or
CDN. When the endpoint owner insists "everything looks fine on our end" but your
users say otherwise, `check-endpoint` gives you independent, client-side,
per-phase evidence of exactly where the time goes (or where it breaks), so you
can point at the real problem instead of guessing. Add `--assert-status` /
`--max-*` to turn that evidence into a pass/fail check, or `--prometheus` to
watch it continuously.

---

## Screenshots

This is how it would be done using only curl.
