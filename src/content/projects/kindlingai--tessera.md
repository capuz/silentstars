---
repo: "kindlingai/tessera"
name: "tessera"
description: "A multi-platform inference engine (Metal, ROCm, CUDA, CPU) in Rust"
readmeQualityOk: true
url: "https://github.com/kindlingai/tessera"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
stars: 110
forks: 17
openIssues: 23
closedIssues: 15
watchers: 2
contributors: 18
recentReleases: 10
createdAt: "2026-11-09T13:45:02Z"
lastCommitAt: "2026-12-15T23:32:43Z"
lastReleaseAt: "2026-11-29T20:19:30Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 88
undervaluedScore: 32
maintainers: ["coffee-the-dev", "mmastrac", "bertholomus"]
openGraphImageUrl: "https://opengraph.githubassets.com/5507433f43e25fcabba4c46d65cfff30d2205660ee25ba1b64daa7bd56f80b21/kindlingai/tessera"
discussionCount: 1
---

# Kindling AI's Tessera

Tessera is an incredibly fast engine that runs every kind of AI model on every kind of hardware.

Generate text, images, embeddings, video (* soon), read documents, transcribe audio, and much more.

Join us on discord to learn more: https://discord.gg/8EAvYPV2rE

## Getting Started

Tessera is easiest to run via npx.

It has a full CLI (run `--help` to see every option) but it also ships with a built-in model that understands
everything it can do:

```
npx @kindlingai/tessera "start a qwen 0.6b model for me"
```

or without node.js:

```
curl -LsSf https://tessera.kindlingai.dev/install | sh
tessera "start a qwen 0.6b model for me"
```

### Multi-node

Multi-node launches are slightly more work: add `rank` and `peers`, and `--moe tp|ep|tp2`. Use
`--sums p2p` for single-node, multi-gpu setups and `--sums arx` with `--verbs <dev>` or
`--ring <prev>,.../<next>,...`.

Example:

```
PEERS="10.0.0.1:29500,10.0.0.2:29500,10.0.0.3:29500,10.0.0.4:29500"
# On each host (set RANK=0, 1, 2, 3 per host; use --moe tp or --moe ep):
tessera --model hf:<owner>/<name> serve \
  --rank "$RANK" --peers "$PEERS" \
  --moe tp \
  --sums arx --verbs mlx5_0
```
