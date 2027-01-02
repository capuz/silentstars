---
repo: "janeblower/tsr"
name: "tsr"
description: "Streams video from torrents over HTTP: a light TorrServer-compatible server in Rust"
originalDescription: "Streams video from torrents over HTTP: a light TorrServer-compatible server in Rust"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/janeblower/tsr"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [70, 25]
topics: ["bittorrent", "docker", "lampa", "rust", "self-hosted", "solidjs", "streaming", "synology", "torrent", "torrserver"]
stars: 18
forks: 8
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-12-29T07:52:36Z"
lastCommitAt: "2027-01-02T10:20:27Z"
lastReleaseAt: "2027-01-02T09:36:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 51
maintainers: ["janeblower"]
openGraphImageUrl: "https://opengraph.githubassets.com/04df7a9b4328666bddb517057d9441666bdb795c7e086cb56d23a2b37a5791f4/janeblower/tsr"
---

# TSR

A torrent server for watching: add a torrent and watch right away, on a TV, phone, or in a browser.
No need to wait for it to finish downloading.

TSR understands the [TorrServer](https://github.com/YouROK/TorrServer) API, so it works with Lampa, TorrServe, VLC and
PotPlayer. Internally it is rewritten from scratch in Rust.

- **Lightweight.** A single file with no dependencies, compressed image about 4 MB. When watching at 8 MiB/s it uses nearly 7 times less CPU than TorrServer, and takes 72 MiB of memory versus 251: [benchmarks](https://github.com/janeblower/tsr/blob/HEAD/docs/performance.md).
- **Enough for a router.** A 40 Mbit/s movie takes one fifth of one Cortex-A53 core.
- **Finds torrents and posters.** Through Jackett, Prowlarr and TMDB, right in the web interface. There is also [statistics](https://github.com/janeblower/tsr/blob/HEAD/docs/clients.md#статистика) with charts, and Prometheus takes its numbers from it too.
- **Saves disk space.** Video goes through RAM. If you like it, download the torrent to a folder or to S3 and watch without waiting for the end.
- **Remembers where you left off.** Start in Lampa on the TV, continue in the browser.
