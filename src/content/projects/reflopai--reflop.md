---
repo: "reflopai/reflop"
name: "reflop"
description: "Lend your GPU as a calculator. Remote tensor math over TLS. No code execution, only raw compute."
readmeQualityOk: true
url: "https://github.com/reflopai/reflop"
homepage: "https://reflop.ai"
language: "Python"
languages: ["Python"]
languagePcts: [81]
topics: ["cuda", "flop", "remote-compute", "pytorch", "tls"]
stars: 20
forks: 1
openIssues: 7
closedIssues: 107
watchers: 3
contributors: 2
recentReleases: 10
createdAt: "2026-11-10T09:27:46Z"
lastCommitAt: "2026-12-18T09:57:56Z"
lastReleaseAt: "2026-11-12T03:52:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 53
maintainers: ["chaseungjoon"]
openGraphImageUrl: "https://opengraph.githubassets.com/b04c6387cd583107d8475fe86f5391eb391981642a2954571ba53fc0fc62c750/reflopai/reflop"
discussionCount: 0
---

# reFLOP

### Lend your GPU as a calculator.

Guests send tensor math. Never code execution, never shell access.

[Install](#install) · [Quick Start](#quick-start) · [How it works](#how-it-works) · [Security](#what-the-owner-is-protected-from) · [Benchmark](#benchmark) · [Docs Website](https://runtime.reflop.ai)

---

**Run existing PyTorch code** with a prefix:

```sh
reflop run python train.py    # code that uses device="cuda"
```

**Or use the `reflop` library** and run the script as usual:

```python
import torch, reflop

dev = reflop.device()         # the connected GPU
model = MyModel().to(dev)     # weights live on the server

for x, y in loader:
    loss = loss_fn(model(x.to(dev)), y.to(dev))
    loss.backward()
    opt.step(); opt.zero_grad()
    print(loss.item())        # only this number comes back
```

```sh
python3 train.py
```

> **Important**
>
> **The server never runs Guest code.** Requests can only use a closed set of
> 596 operators (571 PyTorch overloads, 25 reFLOP-native). Each request is
> validated, then run in a sandboxed worker. There is no request for
> "delete a file", "open a socket" or "start a process".
