---
repo: "Bedrock-Phanatics/protocol-zig"
name: "protocol-zig"
description: "High-performance Minecraft: Bedrock Edition protocol library for Zig, built for fast, low-allocation packet encoding and decoding."
readmeQualityOk: true
url: "https://github.com/Bedrock-Phanatics/protocol-zig"
language: "Zig"
languages: ["Zig", "Go"]
languagePcts: [53, 47]
topics: ["mcpe", "minecraft", "minecraft-clientside", "minecraft-serverside", "protocol", "zig", "zig-package"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-31T16:21:26Z"
lastCommitAt: "2026-12-12T21:30:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 45
maintainers: ["TrixNEW", "vapebw", "nexxii04"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd054092d3e20ec6ba19c7de1c576d410618dfcaaeff90a55cfcaa0b24916260/Bedrock-Phanatics/protocol-zig"
---

# protocol-zig

Minecraft: Bedrock Edition packet codecs for Zig: every packet of protocol
**2259** (Minecraft **1.26.70**), decoded into typed fields and encoded back
byte for byte.

protocol-zig supports **one stable protocol at a time**. When a new stable
protocol ships, the library moves to it and the old one is dropped; there is
no multi-version support.

- **Complete:** all 244 packets have generated codecs; none are opaque payloads.
- **Zero-copy:** decoding never allocates. Strings, byte arrays, NBT and lists
  borrow the input buffer.
- **Strict:** canonical varints and booleans only, schema bounds enforced,
  every length checked against `DecodeLimits` before use, trailing bytes rejected.
- **Exact:** anything that decodes re-encodes to identical bytes.
- **Checked against an independent implementation:** the generated codecs are
  compared byte for byte with [gophertunnel](https://github.com/Sandertv/gophertunnel)
  on every CI run.

This library only handles packet data. Sockets, RakNet/NetherNet, batching,
compression, encryption and login live in
[Bedwire](https://github.com/Bedrock-Phanatics/bedwire), which builds on it.

Requires **Zig 0.17.0**.
