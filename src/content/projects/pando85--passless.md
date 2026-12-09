---
repo: "pando85/passless"
name: "passless"
description: "Policy-controlled WebAuthn credential broker for humans and autonomous agents, with keys remaining under a local daemon/backend boundary"
readmeQualityOk: true
url: "https://github.com/pando85/passless"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
stars: 135
forks: 9
openIssues: 6
closedIssues: 56
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2025-11-10T09:28:42Z"
lastCommitAt: "2026-12-09T17:10:30Z"
lastReleaseAt: "2025-11-23T03:16:53Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 43
maintainers: ["renovate[bot]", "pando85", "forkline-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fde891fe19a24a58bc2f12af6905d8b3b8b3dfb0b7440a056df4658b4bf65679/pando85/passless"
discussionCount: 6
---

passless

Passless is a software FIDO2 authenticator that emulates hardware security keys. Built with
[soft-fido2](https://github.com/pando85/soft-fido2), it runs as a virtual UHID device on Linux.

It also includes client capabilities for interacting with any FIDO2 authenticator. Experimental
agent mode can broker policy-controlled WebAuthn for explicitly configured local automation without
exposing credential private keys to the agent.

> **Important**
>
>
> **Client compatibility:** Sandboxed environments (Flatpak, Snap) and some Electron applications
> may not be able to communicate with the authenticator out of the box. The
> [Credentials for Linux](https://github.com/linux-credentials/credentialsd) project is developing
> a system credential service and browser integrations that may provide a portal-style path for
> confined applications. Current integrations are experimental and do not automatically enable
> arbitrary Electron, Flatpak, or Snap applications. See
> [docs/CLIENT_COMPATIBILITY.md](https://github.com/pando85/passless/blob/HEAD/docs/CLIENT_COMPATIBILITY.md) for details on compatibility
> boundaries, troubleshooting, and credentialsd integration.
