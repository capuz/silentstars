---
repo: "robrichards/xmlseclibs"
name: "xmlseclibs"
description: "A PHP library for XML Security"
readmeQualityOk: true
url: "https://github.com/robrichards/xmlseclibs"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 413
forks: 193
openIssues: 36
closedIssues: 136
watchers: 25
contributors: 30
recentReleases: 0
createdAt: "2015-03-31T18:20:11Z"
lastCommitAt: "2026-11-30T14:16:09Z"
lastReleaseAt: "2024-11-20T13:17:33Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 88
undervaluedScore: 38
maintainers: ["robrichards", "cmcfadden", "danitalika"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d063f9816416b84ff8ab3b16ef44e4f28eccbe62cebf3feb4da94918fb42c07/robrichards/xmlseclibs"
---

#xmlseclibs 

xmlseclibs is a library written in PHP for working with XML Encryption and Signatures.

The author of xmlseclibs is Rob Richards.

# Branches
* master: 5.0.x (unreleased, planned December 2026); requires PHP version 8.3+
* 4.0: unsupported; requires PHP 8.0+
* 3.1: Added AES-GCM support requiring 7.1+
* 3.0: Removes mcrypt usage requiring 5.4+ (5.6.24+ recommended for security reasons)
* 2.0: Contains namespace support requiring 5.3+
* 1.4: Contains auto-loader support while also maintaining backwards compatiblity with the older 1.3 version using the xmlseclibs.php file. Supports PHP 5.2+

See [SECURITY.md](https://github.com/robrichards/xmlseclibs/blob/HEAD/SECURITY.md) for supported versions and reporting instructions.

# Requirements

xmlseclibs requires PHP version 8.3 or greater and phpseclib 3.0.58 or later. OpenSSL is optional (phpseclib is used for crypto).
