---
repo: "adamdecaf/trustprune"
name: "trustprune"
description: "Audit and trim CA trust stores on your system and apps: list, backup, whitelist, restore."
readmeQualityOk: true
url: "https://github.com/adamdecaf/trustprune"
homepage: "https://trustprune.com"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["x509", "certificate-authority", "certificate-store", "certificates", "nss", "security", "tls", "trust-store", "whitelist", "cacerts"]
stars: 34
forks: 6
openIssues: 19
closedIssues: 226
watchers: 2
contributors: 3
recentReleases: 3
createdAt: "2016-09-07T20:57:06Z"
lastCommitAt: "2026-12-15T23:34:31Z"
lastReleaseAt: "2026-12-05T00:14:39Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 67
maintainers: ["adamdecaf-bot", "adamdecaf", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0d62fab79bf5dab74d92e13dfe6b3e375129e1134ae99bbee261664c4f13cfd/adamdecaf/trustprune"
---

# trustprune

**Your machine trusts hundreds of Certificate Authorities by default. Most of them you have never heard of. One bad CA is enough to break HTTPS for everyone who trusts it.**

In October 2026, the private keys of eight [eMudhra](https://emudhra.com/en/post/certificate-security-incident) intermediate CAs were compromised. Six of them could issue TLS certificates for any website. [Apple blocked](https://support.apple.com/en-us/149555) those certificates in Safari and system frameworks starting 19 October 2026, and later blocked the emSign ECC Root CA - G3. Command-line tools that still read `/etc/ssl/cert.pem` (git, curl, python3, and others) kept trusting the compromised chains until users removed the roots by hand — and a subsequent macOS update can restore Apple's copy of that file. The pattern is old: DigiNotar, Symantec, WoSign, and many others. The CA system still ships with more trust than most people need, and removing it is still harder than it should be.
