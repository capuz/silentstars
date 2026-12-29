---
repo: "dstroy0/ProtoCore"
name: "ProtoCore"
description: "Fully deterministic protocol core, self-contained highly-optimized ecosystem."
readmeQualityOk: true
url: "https://github.com/dstroy0/ProtoCore"
homepage: "https://dstroy0.github.io/ProtoCore/"
language: "C"
languages: ["C"]
languagePcts: [79]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-19T19:25:34Z"
lastCommitAt: "2026-12-29T15:44:49Z"
lastReleaseAt: "2026-06-26T23:25:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 50
maintainers: ["github-actions[bot]", "dstroy0"]
openGraphImageUrl: "https://opengraph.githubassets.com/8405f53354bc4f0895ae94d3f9e887a5c8e934a71da958d77b1de577fc42e86c/dstroy0/ProtoCore"
discussionCount: 2
---

# ProtoCore (\@dstroy0)

A network server for a microcontroller, with many protocols and a fully deterministic memory footprint. It has RFC 7230 compliant request parsing, and an architecture in the layers of the OSI model. It serves HTTP/1.1/2/and 3 over QUIC, HTTPS/TLS/DTLS, SSH (full OpenSSH interoperability), Telnet, SNMP, and post quantum crypto.

**Supported today:** ESP32, each of its 13 variant profiles. The core is neutral C, with no code for one vendor. Arm and TI C2000 are in progress, and [`docs/ROADMAP.md`](https://github.com/dstroy0/ProtoCore/blob/HEAD/docs/ROADMAP.md) records the work.

## Active development

> **Warning**
>
>
> 1. **Expect breaking changes.**
> 2. **We fix things the right way and put security and correctness first.**
> 3. **We do not write a shim for backwards compatibility.**
> 4. **We only support the latest version of the library, of each toolchain and of each platform.**
> 5. **Each release has a version tag.**
