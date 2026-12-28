---
repo: "skjolber/json-log-filter"
name: "json-log-filter"
description: "Mask, redact or remove sensitive fields in JSON before handing it on to other systems, such as logging: high-performance single-pass JSON filter for Java"
readmeQualityOk: true
url: "https://github.com/skjolber/json-log-filter"
homepage: "https://skjolber.github.io/json-log-filter/"
language: "Java"
languages: ["Java"]
languagePcts: [94]
topics: ["json", "json-filter", "logging", "gdpr", "high-performance", "jmh", "java", "cost-optimization", "anonymization", "masking"]
stars: 10
forks: 0
openIssues: 19
closedIssues: 8
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2020-04-14T20:17:43Z"
lastCommitAt: "2026-12-28T13:34:17Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 81
undervaluedScore: 65
maintainers: ["skjolber"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9d9d481b9865a3a034be20173c872a0f2c5fd2d7e95aa63cfec6cdd38fd7e60/skjolber/json-log-filter"
---

# json-log-filter
Mask, redact or remove sensitive fields (passwords, tokens, personal data) in JSON, and limit its size, before it is handed on to other systems, such as logging. A Java library which reads, filters and writes JSON in a single pass, without an object model: about 4 to 8 times the throughput of the same filtering with Jackson (see [Performance](#performance)).

At a glance:

 * **Operations:** anonymize (mask) values, prune (remove) subtrees, truncate long strings and limit the document size
 * **Targets:** field names at any depth, or a subset of JSONPath
 * **Input and output:** `String`, `char[]` or `byte[]` (UTF-8)
 * **Requirements:** Java 17 or later; the `core` module has no third-party dependencies
 * **Thread-safety:** filters are thread-safe; create once and reuse
 * **Two implementations with one API:** `core` for JSON which is known to be valid, `jackson` for JSON from untrusted parties (validates the document)
 * **License:** Apache 2.0, on Maven Central
 * **Recipes:** [Logback, Logbook, Spring request/response logging, and logs read by an AI agent (MCP server)](https://github.com/skjolber/json-log-filter/blob/HEAD/LOGGING.md#recipes)
