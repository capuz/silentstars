---
repo: "theurw101/erb-to-epp"
name: "erb-to-epp"
description: "An ERB (embedded Ruby) to EPP (embedded Puppet) converter written in Rust"
readmeQualityOk: true
url: "https://github.com/theurw101/erb-to-epp"
homepage: "https://erbtoepp.de"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [75, 21]
topics: ["epp", "erb", "puppet", "rust"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2025-07-28T11:04:09Z"
lastCommitAt: "2026-12-13T19:20:36Z"
lastReleaseAt: "2026-12-11T21:30:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 70
maintainers: ["theurw101"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f45f44fdfe8e751c0921cab1914bbb2c258ad77ab3cd130fc51ab91aadf640d/theurw101/erb-to-epp"
---

# ERB to EPP Converter

A CLI/web tool written in rust that converts embedded ruby (.erb) templates into embedded puppet (.epp) compatible syntax by:
 - Replacing @ with $ inside template tags
 - Converting if, unless, elsif, else, and end into proper .epp blocks with curly brackets
 - Converting simple .each loops into proper .epp
 - Converting complex .each loops that iterate through possibly empty hashes or arrays (with || {}) by adding an if
 - Converting if, unless, elsif, else, end and .each statements inside tags that span multiple lines
 - Preserving optional whitespace trimmers (<%- and -%>)
 - Leaving @ outside tags (like in email addresses) unchanged
 - Converting versioncmp fn into proper .epp
 - Converting `not expr` into `!(expr)`
 - Converting `.is_a?(Hash)` type checks (Hash, Array, String, Integer, Float, Numeric) into `=~ Hash`
 - Add missing $ to variables inside tags
 - Add missing $ to loop/block variables (like |key, value|) wherever they are used inside tags, e.g. in conditions or block bodies
 - Add parameter tags like <%- | Hash $hash | -%> to beginning of new epp file
