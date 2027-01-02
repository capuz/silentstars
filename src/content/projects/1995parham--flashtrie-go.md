---
repo: "1995parham/FlashTrie.go"
name: "FlashTrie.go"
description: "Flash Trie: Beyond 100-Gb/s IP Route Lookup Using Hash-Based Prefix-Compressed Trie"
readmeQualityOk: true
url: "https://github.com/1995parham/FlashTrie.go"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["prefix-tree", "route-lookup", "trie", "flash-trie"]
stars: 18
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2017-11-09T19:59:08Z"
lastCommitAt: "2027-01-02T10:40:14Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 65
undervaluedScore: 30
maintainers: ["1995parham", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/11b780ad4597ed09f2b39d7dded3bb5874e90ac6d1131757600a523630370110/1995parham/FlashTrie.go"
---

# FlashTrie.go

A router has many routes, and for each packet it needs the most specific one that fits. This is called longest-prefix matching. FlashTrie.go does it in Go with [FlashTrie](https://doi.org/10.1109/TNET.2012.2188643), an algorithm made for hardware that routes more than 100 Gb/s.

- 🎯 **Any kind of key.** IPv4, IPv6 and geohash are ready. Another kind needs two small methods.
- 🧬 **Real types.** The table is generic, so a lookup gives you your own type back.
- 📦 **Small steps.** The longest part of a key is checked with hash maps, not bit by bit.
- ✅ **Tested against a plain search.** Random tables must give the same answer as a check of every route.

## Quick start

```bash
go get github.com/1995parham/FlashTrie.go@latest
```

Add the routes, build the table once, then look up as often as you like:
