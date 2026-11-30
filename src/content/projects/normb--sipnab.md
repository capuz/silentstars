---
repo: "NormB/sipnab"
name: "sipnab"
description: "SIP & RTP capture, analysis, and security tool. One binary, one dependency (libpcap), built in Rust."
readmeQualityOk: true
url: "https://github.com/NormB/sipnab"
homepage: "https://sipnab.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["packet-analysis", "pcap", "rtp", "rust", "sip", "sngrep", "voip", "sip-analysis", "hep", "libpcap"]
stars: 41
forks: 5
openIssues: 0
closedIssues: 20
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-13T13:31:07Z"
lastCommitAt: "2026-11-30T18:30:17Z"
lastReleaseAt: "2026-06-24T03:31:29Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 100
undervaluedScore: 42
maintainers: ["NormB", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e8982226dcf0fa19f04cac57feb3df42fb40504c2978d129607d7b3d531d355c/NormB/sipnab"
fundingLinks: ["GITHUB:https://github.com/NormB", "PATREON:https://patreon.com/NormB975"]
discussionCount: 0
---

# sipnab

**Read a SIP call and see why it failed.** SIP is the signaling protocol that
sets up and tears down voice calls.

- sipnab reads that signaling from one of these sources:
  - a live network interface,
  - a pcap (packet capture) file,
  - a HEP feed that your SIP proxies send. HEP copies each SIP message to a
    collector over the network.
- From an interface or a file, it also reads the RTP audio packets underneath.
  It grades their quality.
- It shows you:
  - the call flow,
  - the audio quality,
  - the security signals around each call.

sipnab is one binary with no database and no web UI to run.

- You can point it at one box's traffic.
- Or you can have every proxy in a cluster send it HEP. Then one listener sees
  calls across many nodes, without anything installed on the production hosts.
- It keeps what it sees in memory.
- It answers through its terminal view, a command line, a REST API, and an MCP
  server.

You can try it without installing anything.
[sipnab.com/analyze](https://sipnab.com/analyze/) reads a pcap in your browser
without uploading it.
