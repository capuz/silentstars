---
repo: "OlexiyOdarchuk/go-monobank-sdk"
name: "go-monobank-sdk"
description: "Go SDK for all five public Monobank APIs (personal, corporate, business, acquiring, installment) + community-documented jar lookup. ECDSA webhooks, retries, hooks, MCC/currency enums, fake server for tests."
originalDescription: "Go SDK for all five public Monobank APIs (personal, corporate, business, acquiring, installment) + community-documented jar lookup. ECDSA webhooks, retries, hooks, MCC/currency enums, fake server for tests."
descriptionLang: "uk"
readmeQualityOk: true
url: "https://github.com/OlexiyOdarchuk/go-monobank-sdk"
homepage: "https://monobank.ishawyha.dev/"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["api-rest", "banking", "fintech", "go-package", "monobank", "monobank-api", "monobank-sdk", "package", "rest", "rest-api"]
stars: 9
forks: 6
openIssues: 11
closedIssues: 221
watchers: 0
contributors: 6
recentReleases: 2
createdAt: "2026-05-13T20:17:59Z"
lastCommitAt: "2026-12-30T10:59:32Z"
lastReleaseAt: "2026-11-16T16:47:18Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 75
maintainers: ["OlexiyOdarchuk"]
openGraphImageUrl: "https://opengraph.githubassets.com/e43c2defce824290b737d06f66bb5de5a7a5e2c5c614fb7255e0f392a8df7368/OlexiyOdarchuk/go-monobank-sdk"
---

# go-monobank-sdk

🇺🇦 Ukrainian · [🇬🇧 English](https://github.com/OlexiyOdarchuk/go-monobank-sdk/blob/HEAD/README.en.md)

A full-featured Go SDK for all public monobank APIs: **personal**, **corporate** (with monoKEP), **business** (corp-api for legal entities), **acquiring** (with subscriptions / monopay-keys / split-receivers / T2P), **installment** (Purchase in Installments) and **jar** (public jars). Beyond the clients themselves, the SDK includes server-side helpers that would otherwise have to be written from scratch to safely accept webhooks: ECDSA signature verification, a ready-made `http.Handler`, retry deduplication, HMAC-SHA256 for installment (PCh) callbacks, typed enums for MCC and currencies, and testing utilities.

> Started as a fork of [vtopc/go-monobank](https://github.com/vtopc/go-monobank); it grew because upstream deliberately stays a thin wrapper over the Open API only. Here you will find everything that is not there.

## Installation

```bash
go get github.com/OlexiyOdarchuk/go-monobank-sdk/v2
```

Requires Go 1.26+ (paginators use `iter.Seq2`; the minimum of 1.26 is set by `go 1.26.0` in `go.mod`).
