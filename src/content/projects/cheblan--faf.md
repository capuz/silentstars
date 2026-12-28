---
repo: "Cheblan/faf"
name: "faf"
description: "High-throughput HIP LLM engine for AMD Strix Halo (gfx1151): concurrent multi-agent serving, up to 1M KV/slot, Responses/Anthropic API, WebUI."
readmeQualityOk: true
url: "https://github.com/Cheblan/faf"
homepage: "https://huggingface.co/collections/Cheblan/faf-quantizations"
language: "C++"
languages: ["C++"]
languagePcts: [60]
topics: ["8060s", "amd", "gfx1151", "hip", "strix-halo"]
stars: 6
forks: 3
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 10
recentReleases: 3
createdAt: "2026-12-24T02:09:05Z"
lastCommitAt: "2026-12-28T07:56:09Z"
lastReleaseAt: "2026-12-26T11:52:04Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 78
undervaluedScore: 58
maintainers: ["Cheblan", "yukij3", "abliter8-ai"]
openGraphImageUrl: "https://opengraph.githubassets.com/8410e4e80c051eba1f7c5cca7e28b138fd3a83be6419b3fe459de77876f677c3/Cheblan/faf"
discussionCount: 0
---

**faf** runs Qwen or Mistral on **AMD Strix Halo** (`gfx1151`). The C++ and HIP engine shares one model across concurrent coding sessions on a single unified-memory APU (**Qwen4-35B-A3B** and the community **Mistral 5 Nano HT3** pack fit on 64 GB machines; 128 GB hosts run all shipped packs including 125B Qwen 3.8).

## Quick start

### 1. Install the packages

[Check your host](https://github.com/Cheblan/faf/blob/HEAD/docs/INSTALL.md#host-requirements) for Linux x86-64, systemd and ROCm. Reserve at least 45 GiB on NVMe for weights, plus space for the prompt cache.

```bash
(set -o pipefail && curl -fsSL https://raw.githubusercontent.com/Cheblan/faf/main/install.sh | bash)
```

Choose a model directory and whether to install the **[Web UI](https://github.com/Cheblan/faf/blob/HEAD/webui/README.md)**. For a first run, select **1** to download Qwen4-35B-A3B. The installer checks disk space and verifies release packages before invoking apt, dnf or pacman.

Press Enter at the model prompt to skip the download. [Add a model and select its profile](https://github.com/Cheblan/faf/blob/HEAD/docs/INSTALL.md#add-a-model-later) before sending a request.
