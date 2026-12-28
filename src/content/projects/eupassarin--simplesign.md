---
repo: "eupassarin/simplesign"
name: "simplesign"
description: "Enterprise digital signatures for .NET — PAdES · CAdES · XAdES. Zero external crypto deps. Native AOT. MIT."
readmeQualityOk: true
url: "https://github.com/eupassarin/simplesign"
language: "C#"
languages: ["C#"]
languagePcts: [93]
topics: ["digital-signature", "etsi", "icp-brasil", "pades", "cades", "dotnet", "xades", "xml-signature", "eidas", "iofe"]
stars: 23
forks: 3
openIssues: 1
closedIssues: 10
watchers: 1
contributors: 3
recentReleases: 4
createdAt: "2026-05-14T19:39:49Z"
lastCommitAt: "2026-12-01T03:24:33Z"
lastReleaseAt: "2026-12-01T03:43:42Z"
status: "quiet"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 86
undervaluedScore: 54
maintainers: ["eupassarin", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f52fe6d924842b6bccebb22ba5d212ce6361fbd12267d17e9d0399a4859e7d3/eupassarin/simplesign"
fundingLinks: ["GITHUB:https://github.com/eupassarin"]
---

PAdES · CAdES · XAdES — sign, validate, inspect.

SimpleSign creates and validates **PAdES** (ETSI EN 319 142), **CAdES** (ETSI EN 319 122) and
**XAdES** (ETSI EN 319 132) signatures.

- All cryptography uses `System.Security.Cryptography`: no BouncyCastle, no third-party crypto.
- Native AOT compatible; .NET 8 and .NET 10 on Windows, macOS and Linux.
- MIT licensed.

## Installation

```bash
dotnet add package SimpleSign                  # PAdES + CAdES + XAdES
dotnet add package SimpleSign.Brazil.IcpBrasil # ICP-Brasil, Lei 14.063
dotnet add package SimpleSign.Brazil.GovBr     # Gov.br
dotnet add package SimpleSign.Brazil.Fiscal    # NF-e, CT-e, MDF-e, NFS-e, eSocial, EFD-Reinf (XML-DSig)
dotnet add package SimpleSign.Peru.Iofe        # IOFE (Peru), INDECOPI policies
dotnet add package SimpleSign.Europe.Eidas     # eIDAS (EU), qualification from the EU LOTL
dotnet add package SimpleSign.Adobe.Aatl       # the Adobe Approved Trust List: what Acrobat trusts
dotnet add package SimpleSign.Signers.Pkcs11   # A3 tokens, smartcards, HSMs
dotnet add package SimpleSign.Signers.Cloud    # cloud certificates (PSC, CSC v2)
dotnet tool install -g SimpleSign.Cli          # command line
```
