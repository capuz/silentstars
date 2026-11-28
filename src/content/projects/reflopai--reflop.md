---
repo: "reflopai/reflop"
name: "reflop"
description: "Lend your GPU as a calculator. Remote PyTorch over TLS. No code execution, only raw compute."
readmeQualityOk: true
url: "https://github.com/reflopai/reflop"
homepage: "https://reflop.ai"
language: "Python"
languages: ["Python", "Go"]
languagePcts: [64, 23]
topics: ["cuda", "flop", "remote-compute", "pytorch", "tls"]
stars: 6
forks: 1
openIssues: 4
closedIssues: 19
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-11-10T09:27:46Z"
lastCommitAt: "2026-11-28T12:07:50Z"
lastReleaseAt: "2026-11-12T03:52:20Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 64
maintainers: ["chaseungjoon"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fabc59a8dacf40c666cf1136b097c189ea42bb86e19eebecd80abb4cb6c9ed7/reflopai/reflop"
discussionCount: 0
---

# reFLOP

### Lend your GPU as a calculator.

Guests send tensor math. Never code execution, never shell access.

[Install](#install) · [Quick Start](#quick-start) · [How it works](#how-it-works) · [Security](#what-the-owner-is-protected-from) · [Docs](#more-information)

---

| | **Owner** | **Guest** |
|---|---|---|
| **Has** | the GPU workstation (Linux) | a laptop (macOS or Linux, no CUDA needed) |
| **Runs** | `reflopd` | their own PyTorch code, unchanged except for the device |
| **Gets** | a GPU that stays busy, and a machine that stays theirs | the GPU's FLOPs, and nothing else |

Run your PyTorch code with a simple prefix.

```sh
reflop run python train.py    # device="cuda"
```

Or embed `reflop` in your code, and simply run `python3 train.py`.

```python
import torch, reflop

dev = reflop.device()          # the GPU on the Owner's workstation
model = MyModel().to(dev)      # weights live on the server

for x, y in loader:
    loss = loss_fn(model(x.to(dev)), y.to(dev))
    loss.backward()
    opt.step(); opt.zero_grad()
    print(loss.item())         # only this number comes back
```
