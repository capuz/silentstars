---
repo: "aacanadaa/packet-tracer-pkt-format"
name: "packet-tracer-pkt-format"
description: "Read, write, generate, and auto grade Cisco Packet Tracer labs .pkt/.pka files offline. Activity Wizard decryption, Python API and CLI, without needing Packet Tracer at all."
readmeQualityOk: true
url: "https://github.com/aacanadaa/packet-tracer-pkt-format"
homepage: "https://aacanadaa.github.io/packet-tracer-pkt-format/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["cisco", "file-format", "packet-tracer", "python", "reverse-engineering", "twofish", "lab-generator", "networking", "pka", "pkt"]
stars: 43
forks: 9
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 4
recentReleases: 10
createdAt: "2026-10-07T14:22:08Z"
lastCommitAt: "2026-12-15T23:39:45Z"
lastReleaseAt: "2026-11-22T04:11:17Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 42
maintainers: ["aacanadaa", "iwwuwu", "Rydenb"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6dd38cb0bf3e82c56bb7c900ed40b183a956c6a613977e8d2e826fa8129dbc3/aacanadaa/packet-tracer-pkt-format"
discussionCount: 0
---

# packet-tracer-pkt-format

Read, edit, generate, and grade Cisco Packet Tracer `.pkt` labs and `.pka` activities offline without Packet Tracer installed. Documents both the legacy (PT 4.1–5.3.2) and modern (PT 5.3.3–9.0.1) file formats and round-trips unchanged files byte for byte.

> Independent, unofficial project. Not affiliated with or endorsed by Cisco Systems.
> "Cisco" and "Packet Tracer" are trademarks of Cisco Systems, Inc.

*Generated from code and opened in Packet Tracer 9.0.1 (IRUMA-AB: 392 devices, Y-AMLT: 386 devices).*

**Languages:** English | [简体中文](https://github.com/aacanadaa/packet-tracer-pkt-format/blob/HEAD/README.zh-CN.md) | [日本語](https://github.com/aacanadaa/packet-tracer-pkt-format/blob/HEAD/README_ja.md)

## Install

```console
$ pip install git+https://github.com/aacanadaa/packet-tracer-pkt-format.git

# Or install prebuilt wheels + optional Rust accelerator from the GitHub Pages PEP 503 index:
$ pip install "pydantic>=2.0.0"
$ pip install --no-deps --index-url https://aacanadaa.github.io/packet-tracer-pkt-format/simple/ packet-tracer-pkt-format pkt-core-native
# --index-url + --no-deps avoids falling back to PyPI for these packages.
```
