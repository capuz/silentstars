---
repo: "fnpanic/tether"
name: "tether"
description: "Open-source, self-hosted remote desktop and remote support for Windows and macOS. A TeamViewer/AnyDesk alternative on your own server, built on the RustDesk core."
readmeQualityOk: true
url: "https://github.com/fnpanic/tether"
homepage: "https://fnpanic.github.io/tether/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [59, 20]
topics: ["anydesk-alternative", "end-to-end-encryption", "helpdesk", "it-support", "macos", "open-source", "remote-access", "remote-control", "remote-desktop", "remote-support"]
stars: 21
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 9
createdAt: "2026-11-03T09:01:36Z"
lastCommitAt: "2026-12-27T15:41:27Z"
lastReleaseAt: "2026-12-27T14:26:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 48
maintainers: ["fnpanic"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1444043578/f69d47ac-2c1d-4204-9d6c-2efd084ce1ce"
discussionCount: 0
---

A free alternative to TeamViewer and AnyDesk that runs on your own server, built on the RustDesk core.</p>

## Why Tether

Tether is for IT teams and support technicians who want remote access without a vendor's cloud
in the middle. You run the relay; the apps talk only to it.

- **Private.** Sessions are end-to-end encrypted between the two devices, and Tether refuses
  unencrypted sessions. The relay forwards ciphertext. What is protected and what is not:
  [SECURITY.md](https://github.com/fnpanic/tether/blob/HEAD/SECURITY.md), [docs/encryption.md](https://github.com/fnpanic/tether/blob/HEAD/docs/encryption.md).
- **Fast.** 24–30 ms glass-to-glass at 2560×1440 and 57 fps on a GPU host, with hardware
  encoding and decoding (host and viewer on one PC; a network adds its own delay). Method, numbers and a comparison with AnyDesk:
  [docs/benchmarks.md](https://github.com/fnpanic/tether/blob/HEAD/docs/benchmarks.md).
- **Works in corporate networks.** Only outgoing TCP 443 (port 80 as an optional fallback), through system
  proxies and TLS inspection.
