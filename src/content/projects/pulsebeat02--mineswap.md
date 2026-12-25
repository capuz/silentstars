---
repo: "PulseBeat02/mineswap"
name: "mineswap"
description: "Creating swap memory within Minecraft"
readmeQualityOk: true
url: "https://github.com/PulseBeat02/mineswap"
homepage: "https://youtu.be/vGSjC7RcWkg"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["memory", "minecraft", "papermc", "plugin", "ram", "swap"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-02-01T03:54:42Z"
lastCommitAt: "2026-12-25T10:56:12Z"
lastReleaseAt: "2026-12-25T11:00:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 54
maintainers: ["PulseBeat02"]
openGraphImageUrl: "https://opengraph.githubassets.com/a7b956ecd034e30216716f889df4fd5b2b231e0807605f0ea43f6972c62b0b03/PulseBeat02/mineswap"
---

# Memory in Minecraft
why not
## Building

The build needs a JDK 25 for its toolchain, and `./gradlew runServer` needs a JetBrains Runtime 25. Gradle downloads
both through the Foojay toolchain resolver when they are missing, so the first build needs network access. The plugin
itself is compiled for Java 21, which is what Paper 1.21.11 runs on.

## Server

- The HTTP server listens on `127.0.0.1:8080` only, and has no authentication. Clients on other machines cannot reach
  it.
- Pages are stored in map ids starting at `1 << 30`, above the ids that vanilla hands out to player maps. Pages
  written by an earlier version in map ids 0 and up are not read any more.
- Every stored page stays in server memory until the server restarts. The number of pages is limited to half of the
  maximum heap divided by the page size (98,304 bytes). Set `-Dmineswap.maxPages=<n>` to change the limit. Requests
  for a page id at or above the limit are rejected with `400`.
