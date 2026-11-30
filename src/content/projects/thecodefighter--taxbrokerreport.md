---
repo: "TheCodeFighter/TaxBrokerReport"
name: "TaxBrokerReport"
description: "Automated Tax Reporting: From Broker Statements to Slovenian Tax Filings."
readmeQualityOk: true
url: "https://github.com/TheCodeFighter/TaxBrokerReport"
language: "C++"
languages: ["C++"]
languagePcts: [90]
stars: 31
forks: 3
openIssues: 8
closedIssues: 157
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2025-11-08T22:03:28Z"
lastCommitAt: "2026-11-30T12:41:24Z"
lastReleaseAt: "2026-02-20T21:22:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 58
maintainers: ["TheCodeFighter"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1092575132/e546b1f8-8c61-4aee-86f7-6ad0dcb35f83"
discussionCount: 2
---

# TaxBrokerReport

**From broker export to eDavki draft, privately, on your own computer.**

Free, open-source tool for Slovenian investors. It turns Trade Republic and Interactive Brokers
exports into the FURS XML files for Doh-KDVP, Doh-Div, Doh-DHO and Doh-Obr.

[Slovenian version](https://github.com/TheCodeFighter/TaxBrokerReport/blob/HEAD/README.sl.md) · [Download](#download) · [User guide](#user-guide) · [Developer documentation](#developer-documentation) · [Donate to Karitas](https://www.karitas.si/daruj/donacija/)

---

## What it does

For one tax year, the program reads your broker exports and writes the forms you import into
eDavki as drafts.

| Form | Content |
| --- | --- |
| **Doh-KDVP** | Capital gains from shares and ETFs: FIFO over all files and brokers, units past the holding period left out, the 30-day loss rule (*pravilo navidezne odsvojitve*) |
| **Doh-Div** | Dividends, with payer data, foreign tax and treaty relief |
| **Doh-DHO** | Interest on deposits, with the EUR 1,000 limit |
| **Doh-Obr** | Other interest: interest on cash at the broker, bond coupons |

**Supported brokers:** Trade Republic (CSV) and Interactive Brokers (Flex Query, XML).
