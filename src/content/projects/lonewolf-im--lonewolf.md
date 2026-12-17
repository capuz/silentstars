---
repo: "lonewolf-im/lonewolf"
name: "lonewolf"
description: "XMPP with teeth 🐺"
readmeQualityOk: true
url: "https://github.com/lonewolf-im/lonewolf"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["async-rust", "chat-server", "instant-messaging", "rust", "self-hosted", "xmpp", "xmpp-protocol", "xmpp-server", "chat", "rust-lang"]
stars: 132
forks: 3
openIssues: 8
closedIssues: 445
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-09-17T07:19:03Z"
lastCommitAt: "2026-12-17T11:13:28Z"
lastReleaseAt: "2026-12-03T12:38:51Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 35
maintainers: ["ortuman", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d20946190762a655baf83ba4abd6001b111e4104f2386e27a53dd8f1a317b702/lonewolf-im/lonewolf"
---

alt="lonewolf"
       width="25%">

Lonewolf is a self-hosted [XMPP](https://xmpp.org/) server written in Rust. It's
meant to be easy to set up, cheap to run, and able to grow into a cluster when you
need one.

> **Note**
>
> Lonewolf is early, pre-1.0 software. It hosts chat on your domains and
> federates with other XMPP servers through certificate-authenticated TLS.
> Clustering comes later.
>
> Most of Lonewolf's code, tests and docs are written with AI coding agents. The
> maintainer sets the design and scope and reviews the changes.

## Why Lonewolf?

- **Easy to run.** One binary with embedded storage. There's no database server
  to install, and a local test server needs two lines of config.
- **Light on resources.** It's native Rust and frugal with memory and CPU.
- **Standards first.** It follows the core XMPP RFCs closely, so standard
  clients behave the way you'd expect.
- **Limits you can see.** Connections, stanzas, rates and resources all have
  configurable limits, so one misbehaving client can't take your server down.
