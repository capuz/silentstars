---
repo: "umbette/nozzle-guardian"
name: "nozzle-guardian"
description: "Helps idle inkjet printers avoid clogs: tiny automatic purge stripes over Wi-Fi, no PC or driver. Android app, desktop app, Home Assistant add-on. Epson, Canon, HP, Brother."
readmeQualityOk: true
url: "https://github.com/umbette/nozzle-guardian"
homepage: "https://umbette.github.io/nozzle-guardian/"
language: "Kotlin"
languages: ["Kotlin", "Python"]
languagePcts: [56, 39]
topics: ["driverless", "ecotank", "epson", "home-assistant", "inkjet", "ipp", "nozzle-check", "printhead", "python", "self-hosted"]
stars: 12
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-21T18:55:15Z"
lastCommitAt: "2026-12-09T17:10:00Z"
lastReleaseAt: "2026-11-24T06:37:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 69
undervaluedScore: 39
maintainers: ["umbette"]
openGraphImageUrl: "https://opengraph.githubassets.com/149370a68caf633ccbeabad05d31f7ea18176cc6296f5841b952869c247a6895/umbette/nozzle-guardian"
discussionCount: 0
---

*Proactive, 100% pure-Python driverless anti-clogging and targeted channel-decoupled purge daemon for Epson EcoTank, Canon MegaTank/PIXMA, HP Smart Tank/OfficeJet, Brother Inkvestment, and IPP Everywhere Inkjet printers (zero CUPS required).*

Reduces the risk of dried-ink nozzle clogs on tank and inkjet printers by monitoring Monochrome (K), Color (CMY), and total-page counters independently via IPP/IPPS (RFC 8011), Vendor EWS, and SNMPv1 Printer-MIB (RFC 3805). When a channel remains idle for too long, it compiles pure-Python PWG-Raster (`image/pwg-raster`), Apple Raster (`image/urf`), PDF, JPEG or PNG micro-stripes and dispatches them over IPP with optional Home Assistant mobile approvals.

---

## ⚖️ Why Nozzle Guardian? Surgical Purge vs. Factory Power Clean

A printer's own head cleaning pumps millilitres of ink into the waste pad to clear one dried nozzle. Nozzle Guardian instead keeps nozzles firing with tiny, channel-decoupled stripes printed only on the channels that have been idle:
