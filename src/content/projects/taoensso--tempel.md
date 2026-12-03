---
repo: "taoensso/tempel"
name: "tempel"
description: "Data security framework for Clojure"
readmeQualityOk: true
url: "https://github.com/taoensso/tempel"
homepage: "https://www.taoensso.com/tempel"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [100]
topics: ["clojure", "cryptography", "data-privacy", "encryption", "epl", "taoensso", "authentication", "e2ee", "end-to-end-encryption"]
stars: 156
forks: 4
openIssues: 5
closedIssues: 10
watchers: 7
contributors: 2
recentReleases: 1
createdAt: "2023-03-16T09:28:52Z"
lastCommitAt: "2026-12-03T03:00:22Z"
lastReleaseAt: "2026-11-21T04:03:57Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 82
undervaluedScore: 38
maintainers: ["ptaoussanis"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd096d92035fb02d567ac1ff5f271c42897222efff02f51856c73aff86a13fbc/taoensso/tempel"
fundingLinks: ["GITHUB:https://github.com/ptaoussanis", "CUSTOM:https://www.taoensso.com/clojure"]
---

[**API**][cljdoc] | [**Wiki**][GitHub wiki] | [Slack][] | Latest release: [v1.2.0](https://github.com/taoensso/tempel/blob/HEAD/../../releases/tag/v1.2.0) (2026-12-03)

# Tempel

### Data security framework for Clojure

**Tempel** is a lightweight encryption *framework* that wraps the JVM's native crypto facilities to provide a **particularly high-level Clojure API** for easily protecting your users' data.

More than another collection of crypto utils, Tempel offers a **coherent and opinionated API for secure data management** that is focused on helping with the [toughest parts](https://github.com/taoensso/tempel/blob/HEAD/../../wiki/1-Getting-started#challenges) of actually **using encryption in practice**.

Its [tiny API](https://github.com/taoensso/tempel/blob/HEAD/../../wiki/1-Getting-started#api-overview) and focus on **smart keychains** helps shield you from unnecessary and error-prone complexity, greatly simplifying the most common data security needs.

👉 Tempel is [NOT intended](https://github.com/taoensso/tempel/blob/HEAD/../../wiki/3-Faq#can-i-decrypt-tempel-data-with-other-tools) for interop with other cryptographic tools/APIs!
