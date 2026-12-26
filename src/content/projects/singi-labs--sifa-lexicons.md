---
repo: "singi-labs/sifa-lexicons"
name: "sifa-lexicons"
description: "AT Protocol lexicon schemas for Sifa professional profiles (id.sifa.*)"
readmeQualityOk: true
url: "https://github.com/singi-labs/sifa-lexicons"
homepage: "https://sifa.id"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["sifa"]
stars: 7
forks: 3
openIssues: 6
closedIssues: 22
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-08T11:01:49Z"
lastCommitAt: "2026-12-26T20:46:25Z"
lastReleaseAt: "2026-05-04T19:50:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 55
maintainers: ["gxjansen", "jasonbutt"]
openGraphImageUrl: "https://opengraph.githubassets.com/9586d5845091e67c4c50831f1c4e1b79d97fdeb83464f8a9a8859c63720a9604/singi-labs/sifa-lexicons"
---

# Sifa Lexicons

**AT Protocol lexicon schemas and TypeScript types for the `id.sifa.*` namespace.**

---

## Overview

[Lexicons](https://atproto.com/specs/lexicon) are the schema language of the AT Protocol. They define how data is structured, validated, and exchanged across the decentralized network. Every record stored on a user's PDS (Personal Data Server) must conform to a lexicon schema.

This package defines the `id.sifa.*` namespace -- the data contract between a user's PDS and the Sifa AppView. Because the schemas live on the protocol layer, all professional profile data (positions, education, skills, endorsements) is portable: users own their data and can move between services without loss.

### Verified authority

Every schema in this repo is published as a `com.atproto.lexicon.schema` record on the namespace authority DID's PDS, with the DNS proof `_lexicon.sifa.id TXT did=did:plc:2f2ahswozqy4v5lvu676375y` in place. Third-party tools that resolve `id.sifa.*` lexicons at runtime get the canonical schema directly from the protocol -- no dependency on this repo being reachable.
