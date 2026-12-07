---
repo: "piuma/sigillum"
name: "sigillum"
description: "desktop application for digitally signing, timestamping, encrypting, and verifying documents"
readmeQualityOk: true
url: "https://github.com/piuma/sigillum"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 15
forks: 1
openIssues: 1
closedIssues: 5
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-05-25T07:34:05Z"
lastCommitAt: "2026-12-07T14:00:50Z"
lastReleaseAt: "2026-11-27T10:21:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 29
maintainers: ["piuma"]
openGraphImageUrl: "https://opengraph.githubassets.com/9885afb25b518f842eb8f1c1cbf92149b49858949f8948dacd820e9918a4e9f3/piuma/sigillum"
---

# Sigillum

Sigillum is a desktop application for digitally signing, timestamping, encrypting, and verifying documents in the following formats:

- **PAdES** (signed PDFs)
- **CAdES** (.p7m enveloping)
- **XAdES** (enveloped XML)
- **TSR / TSD** (standalone timestamp — RFC 3161 / ETSI TS 119 422)
- **Symmetric (`.enc`) and asymmetric (CMS EnvelopedData `.p7e`) encryption

It supports credentials from files (PKCS#12) and hardware tokens via PKCS#11 (YubiKey, Bit4id Digital-DNA Key, smartcards via OpenSC), RFC 3161 timestamping (level T for signatures, standalone timestamp for files), even on qualified TSAs with HTTP Basic Auth, and chain validation against the imported AgID Trust List. locally.
