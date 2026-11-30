---
repo: "arpitpatel25/ReadAnyDoc"
name: "ReadAnyDoc"
description: "Open-source document parsing for LLMs, a Reducto alternative: parse PDFs, scans and forms into Markdown, tables and typed data with a citation for every value. Claude Haiku or any model. Python library, MCP server, Reducto-compatible API."
readmeQualityOk: true
url: "https://github.com/arpitpatel25/ReadAnyDoc"
homepage: "https://readanydoc.com"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["claude", "document-parsing", "extraction", "llm", "ocr", "pdf", "reducto", "citations", "data-extraction", "document-ai"]
stars: 11
forks: 4
openIssues: 6
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-14T16:48:58Z"
lastCommitAt: "2026-11-30T19:27:57Z"
lastReleaseAt: "2026-11-18T03:21:21Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 81
undervaluedScore: 53
maintainers: ["arpitpatel25", "awais-ur-rehman"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1457962512/c8a9df79-4a63-4cf0-8015-2e94da338c5b"
discussionCount: 1
---

# ReadAnyDoc

**Reducto, but open source.** ReadAnyDoc is open-source document parsing for LLMs, a Reducto alternative:
parse and extract documents with vision models, on your own machine and your own model account.
Reducto-compatible, built by Unmute. Website: https://readanydoc.com/

ReadAnyDoc reads every page of a PDF, scan, photo or Office file with a vision model (Claude Haiku 5.5 by default)
and returns typed blocks, tables, Markdown, or the fields of your schema, each with the place on the page it came
from. Around the model sits an engine that adds what a model alone does not give you: block types and positions,
form fields, headers and footers, table checks, word-level citations. It runs as a Python library or as a server
that speaks [Reducto](https://reducto.ai)'s HTTP API, so existing Reducto integrations work by changing one URL.

```python
import readanydoc

result = readanydoc.parse("invoice.pdf")
print(result.markdown)
```
