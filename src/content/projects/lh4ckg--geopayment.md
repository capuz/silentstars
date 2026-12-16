---
repo: "Lh4cKg/geopayment"
name: "geopayment"
description: "Georgian Payment modules for Python"
readmeQualityOk: true
url: "https://github.com/Lh4cKg/geopayment"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["payment-gateway", "payment-module", "tbc", "tbcpay", "python", "bog", "ipay", "transaction", "money", "bank"]
stars: 9
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2017-10-01T08:23:02Z"
lastCommitAt: "2026-12-16T16:45:30Z"
lastReleaseAt: "2022-12-25T21:53:44Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 90
undervaluedScore: 42
maintainers: ["Lh4cKg"]
openGraphImageUrl: "https://opengraph.githubassets.com/4550941fd18d4518548114bdfb9fe39df63cef11e93b95d8058ae7dc59ebf7d8/Lh4cKg/geopayment"
---

# GeoPayment

Python SDK for Georgian payment providers: **TBC**, **Bank of Georgia (BOG)**,
**Credo** and **Flitt**. Small (two runtime dependencies), `Decimal` money,
typed exceptions, verified callbacks, no automatic retries of payment
creation.

> **0.7.0 is a breaking release.** The legacy provider classes were removed;
> see [docs/migration.md](https://github.com/Lh4cKg/geopayment/blob/HEAD/docs/migration.md).

## Install

```bash
pip install geopayment        # Python >= 3.10, requires: cryptography, requests
```

## What is implemented

| Provider | Client | API |
|---|---|---|
| TBC | `TBCPaymentsClient` | Checkout (REST, OAuth) |
| TBC | `TBCInstallmentsClient` | Online installments (REST, OAuth) |
| BOG | `BOGPaymentsClient` | Payment Manager `/payments/v1` (REST, OAuth) incl. installments/BNPL |
| Credo | `CredoInstallmentsClient` | Installment Open API (REST) |
| Credo | `CredoWidgetClient` | Widget API (server-to-server JSON; from a downstream integration, manual not seen) |
| Flitt | `FlittPaymentsClient` | Flitt API (REST, SHA-1 signature) incl. TBC installments |
