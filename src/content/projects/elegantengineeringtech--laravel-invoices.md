---
repo: "ElegantEngineeringTech/laravel-invoices"
name: "laravel-invoices"
description: "📑 Store and generate beautiful PDF invoices in Laravel"
readmeQualityOk: true
url: "https://github.com/ElegantEngineeringTech/laravel-invoices"
homepage: "https://elegantly.dev/laravel-invoices"
language: "PHP"
languages: ["PHP"]
languagePcts: [88]
topics: ["invoice-generator", "invoices", "invoices-pdf", "laravel", "pdf", "php"]
stars: 238
forks: 25
openIssues: 0
closedIssues: 12
watchers: 3
contributors: 9
recentReleases: 0
createdAt: "2022-08-22T17:13:48Z"
lastCommitAt: "2026-12-10T18:42:11Z"
lastReleaseAt: "2023-10-13T12:16:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 42
maintainers: ["QuentinGab"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/527661364/f98e92f9-62a6-48a1-a7b1-1a587b92a430"
discussionCount: 2
---

# Everything You Need to Manage Invoices in Laravel

Create, store, calculate, and render invoices, quotes, proformas, and credit notes in Laravel. The package supports multiple item-level discounts and taxes, serial numbers, PDF generation, mail attachments, polymorphic relations, Stripe Checkout imports, and [GOBL](https://gobl.org/) export.

Amounts are **denormalized**: items and invoices hold their calculated amounts. Supply precomputed values from your application or payment provider, or call `denormalize()` to calculate missing amounts. Existing values are preserved unless you request recalculation.

There are two independent ways to use the package:

- **`PdfInvoice`**: build and render invoices without a database.
- **`Invoice`**: store invoices and their items with Eloquent, then optionally generate PDFs or export them.

## Interactive Demo

Try [the interactive demo](https://elegantly.dev/laravel-invoices) to explore the package.
