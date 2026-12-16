---
repo: "OlexiyOdarchuk/go-monobank-sdk"
name: "go-monobank-sdk"
description: "Go SDK for all five public Monobank APIs (personal, corporate, business, acquiring, installment) + community-documented jar lookup. ECDSA webhooks, retries, hooks, MCC/currency enums, fake server for tests."
originalDescription: "Go SDK for all five public Monobank APIs (personal, corporate, business, acquiring, installment) + community-documented jar lookup. ECDSA webhooks, retries, hooks, MCC/currency enums, fake server for tests."
descriptionLang: "uk"
readmeQualityOk: true
url: "https://github.com/OlexiyOdarchuk/go-monobank-sdk"
homepage: "https://pkg.go.dev/github.com/OlexiyOdarchuk/go-monobank-sdk"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["api-rest", "banking", "fintech", "go-package", "monobank", "monobank-api", "monobank-sdk", "package", "rest", "rest-api"]
stars: 9
forks: 0
openIssues: 23
closedIssues: 11
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-13T20:17:59Z"
lastCommitAt: "2026-12-16T16:47:39Z"
lastReleaseAt: "2026-06-23T13:42:20Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 86
undervaluedScore: 48
maintainers: ["OlexiyOdarchuk"]
openGraphImageUrl: "https://opengraph.githubassets.com/98b0aacdb8aa2863207b365b9b70fa6443a3caaf078c608b580ad37ac830ada4/OlexiyOdarchuk/go-monobank-sdk"
---

# go-monobank-sdk

🇺🇦 Ukrainian · [🇬🇧 English](https://github.com/OlexiyOdarchuk/go-monobank-sdk/blob/HEAD/README.en.md)

A full-featured Go SDK for all public monobank APIs: **personal**, **corporate** (with monoKEP), **business** (corp-api for legal entities), **acquiring** (with subscriptions / monopay-keys / split-receivers / T2P), **installment** (Покупка частинами, i.e. purchase in installments) and **jar** (public jars). Beyond the clients themselves, the SDK includes server-side helpers that would otherwise have to be written by hand to safely accept webhooks: ECDSA signature verification, a ready-made `http.Handler`, retry deduplication, HMAC-SHA256 for ПЧ (installment) callbacks, typed MCC and currency enums, and testing utilities.

> Started as a fork of [vtopc/go-monobank](https://github.com/vtopc/go-monobank); it grew because upstream deliberately stays a thin wrapper over the Open API only. Here you will find everything that isn't there.

## Installation

```bash
go get github.com/OlexiyOdarchuk/go-monobank-sdk/v2
```

Requires Go 1.26+ (paginators use `iter.Seq2`; the minimum of 1.26 is set by `go 1.26.0` in `go.mod`).
