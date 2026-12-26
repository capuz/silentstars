---
repo: "pirateface/pirateface_cli"
name: "pirateface_cli"
description: "Your BitTorrent swiss army knife for AI model P2P sharing"
readmeQualityOk: true
url: "https://github.com/pirateface/pirateface_cli"
homepage: "https://pirateface.co"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["bittorrent", "cli", "huggingface", "libtorrent", "llm", "machine-learning", "model-distribution", "p2p", "python", "transformers"]
stars: 227
forks: 34
openIssues: 0
closedIssues: 94
watchers: 3
contributors: 25
recentReleases: 10
createdAt: "2026-10-11T15:10:20Z"
lastCommitAt: "2026-12-26T23:47:02Z"
lastReleaseAt: "2026-11-15T18:31:56Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 100
undervaluedScore: 35
maintainers: ["pirateface", "pnaaberi", "geekmaster64"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1414466549/6daf9d2a-46c7-48f3-9348-f645a75b48cf"
---

# Pirate Face CLI

Downloads HF models over BitTorrent from [Pirate Face](https://pirateface.co) seeders.

## Community Contributors

## Install

```sh
uv tool install pirateface && pf status
```

On Windows, `libtorrent` needs the [Microsoft Visual C++ Redistributable (x64)](https://aka.ms/vs/17/release/vc_redist.x64.exe).

For the Hugging Face hook (transformers, diffusers, `hf download` pulling from the swarm), install into the environment where you run those tools:

```sh
uv add pirateface        # or: uv pip install pirateface
```

Or without installing: `uv run -p 3.13 --with pirateface python your_script.py`. Needs Python 3.12 or 3.13. With `uvx`, pass `-p 3.13`.

Anything that downloads through HF (transformers, diffusers, `hf download`) now pulls from the swarm. Files are checked against Hugging Face's SHA-256 before they are trusted; offline, with the cached index, the same bytes are checked against the torrent's own piece hashes. If a model isn't on Pirate Face or a peer stalls, that file comes from Hugging Face as usual. Set `PF_HF_FIRST=1` to reverse the order: Hugging Face first, swarm only when it fails.
