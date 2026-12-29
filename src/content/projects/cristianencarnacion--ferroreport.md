---
repo: "cristianEncarnacion/ferroreport"
name: "ferroreport"
description: "Report engine in Rust: templates and data to PDF, Excel, Word, ODS and HTML in milliseconds, from any language. Reads JasperReports JRXML; visual designer in the browser."
readmeQualityOk: true
url: "https://github.com/cristianEncarnacion/ferroreport"
homepage: "https://cristianencarnacion.github.io/ferroreport/"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
topics: ["invoice", "jasperreports", "jrxml", "pdf", "python", "qrcode", "report-generator", "reporting", "rust", "webassembly"]
stars: 10
forks: 16
openIssues: 72
closedIssues: 133
watchers: 0
contributors: 15
recentReleases: 10
createdAt: "2026-11-21T02:47:29Z"
lastCommitAt: "2026-12-29T18:02:08Z"
lastReleaseAt: "2026-11-22T19:50:02Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine", "fork_magnet"]
healthScore: 93
undervaluedScore: 71
maintainers: ["cristianEncarnacion", "stan270", "p-jirayusakul"]
openGraphImageUrl: "https://opengraph.githubassets.com/e158ba3d901a9523e51f9a123d4229ec81edec722f479a9a2bb3fd8989f79884/cristianEncarnacion/ferroreport"
discussionCount: 0
---

# ferroreport

**Reports in milliseconds, from any language.** ferroreport is a report engine: give it a
template and your data and it writes the PDF, the Excel workbook, the Word document, the
PowerPoint presentation, the OpenDocument spreadsheet or text, the CSV or a web preview. An invoice takes
**3 ms**; a **million rows** take 18 seconds and **19 MB of memory**, because rows are read as
they are needed and pages are written as they are finished. It is one small binary with no
runtime to install, and templates **cannot run code** on your server.

It reads the JasperReports templates (`.jrxml`) you already have and gives the same output,
**pixel for pixel**, so you can design in Jaspersoft Studio and switch engines without touching
a report. Or write templates in [its own format](#templates-jrxml-or-ferro), half the size of
JRXML and accessible by default. Against JasperReports itself it is about **200× faster from a cold start** and
**3 to 5× faster than a JVM that is already warm** ([the numbers](#performance)).
