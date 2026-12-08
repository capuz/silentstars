---
repo: "StirlingMarketingGroup/go-zpl"
name: "go-zpl"
description: "Go library for generating, parsing, and rendering ZPL (Zebra Programming Language) labels locally - no external services required. Supports barcodes, text, graphics, and image output."
readmeQualityOk: true
url: "https://github.com/StirlingMarketingGroup/go-zpl"
homepage: "https://stirlingmarketinggroup.github.io/go-zpl/"
language: "Go"
languages: ["Go"]
languagePcts: [82]
topics: ["cli", "go", "golang", "zpl"]
stars: 8
forks: 2
openIssues: 41
closedIssues: 31
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-01-28T14:33:37Z"
lastCommitAt: "2026-12-08T13:41:56Z"
lastReleaseAt: "2026-10-14T11:37:55Z"
status: "thriving"
tags: ["hidden_gem", "under_pressure"]
healthScore: 80
undervaluedScore: 61
maintainers: ["BrianLeishman", "dependabot[bot]", "smg-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/940e0cc781dd98a68547f251f40cbb1ce08e3d855063f220051c26e050d070f6/StirlingMarketingGroup/go-zpl"
discussionCount: 0
---

# go-zpl

A native Go library for generating, parsing, and rendering ZPL (Zebra Programming Language) commands for thermal label printers.

## Privacy

Everything runs locally - there are no servers or external API calls. The library runs in your application, the CLI processes files on your machine, and the [web demo](https://stirlingmarketinggroup.github.io/go-zpl/) uses WebAssembly to render entirely in-browser.

## Features

- Native ZPL generation without external dependencies
- No reliance on web services (Labelary, etc.)
- Builder pattern for constructing labels
- Implements standard Go interfaces (`fmt.Stringer`, `io.WriterTo`, `encoding.TextMarshaler`)
- Support for common ZPL elements:
  - Text fields with fonts and positioning
  - Barcodes (Code 128, Code 39, QR codes, DataMatrix, PDF417, Aztec, MaxiCode, EAN-13, UPC-A, etc.)
  - Graphics (boxes, circles, ellipses, diagonal lines)
  - Field blocks and text formatting
- **ZPL parsing** - Parse existing ZPL strings into Label objects
- **Multi-page labels** - Parse and render ZPL with multiple labels (e.g., USPS APO continuation sheets)
- **Local rendering** - Render labels to PNG or JPEG images without external services.
