---
repo: "KDE/kwallet"
name: "kwallet"
description: "KWallet: Credential Storage"
readmeQualityOk: true
url: "https://github.com/KDE/kwallet"
homepage: "https://invent.kde.org/frameworks/kwallet"
language: "C++"
languages: ["C++"]
languagePcts: [92]
stars: 45
forks: 13
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 94
recentReleases: 0
createdAt: "2015-09-18T15:31:59Z"
lastCommitAt: "2026-12-14T16:23:23Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 79
undervaluedScore: 55
maintainers: ["nicolasfella", "Montel", "kossebau"]
openGraphImageUrl: "https://opengraph.githubassets.com/cdc4ee69f10eff26a1115abb21830fd730b08d8ae1a997fa9432310a067eaf47/KDE/kwallet"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# KWallet Framework

Safe desktop-wide storage for passwords

## Introduction

This framework contains 3 main components:
* Interface to KWallet, the safe desktop-wide storage for passwords on KDE work 
spaces.
* kwalletd exposes the KWallet API and proxies it to Secret Service, it can use ksecretd or any other Secret Service provider
* ksecretd exposes the Secret Service DBus API and is used to safely store the passwords on KDE work spaces.

The library can be built alone, without ksecretd, by setting the
`BUILD_KSECRETD` option to `OFF` and `BUILD_KWALLETD` option to `OFF`.

## Migrating to another Secret Service provider
ksecretd is the codebase that used to be kwalletd, but now exposes only the Secret Service API and it can be replaced with any other Secret Service provider.

kwalletd will use ksecretd by default but can be configured to not depend on it but instead use any other system-provided Secret Service provider, with the following config in kwalletrc

```
[KSecretD]
Enabled=false
```

To export existing wallet entries to another Secret Service provider, the following additional configuration is needed:

```
[Migration]
MigrateTo3rdParty=true
```
