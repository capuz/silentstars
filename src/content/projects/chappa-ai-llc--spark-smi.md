---
repo: "chappa-ai-llc/spark-smi"
name: "spark-smi"
description: "Terminal system monitor (TUI) that builds its layout from the hardware it actually finds — hybrid CPU clusters, GPUs, RDMA/RoCE NICs, PCIe link state, thermals — plus whole-cluster and fabric-validation views. Born on the NVIDIA DGX Spark (GB10), not limited to it."
readmeQualityOk: true
url: "https://github.com/chappa-ai-llc/spark-smi"
homepage: "https://pypi.org/project/spark-smi/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["cluster-monitoring", "curses", "dgx-spark", "gb10", "gpu", "grace-blackwell", "hwmon", "infiniband", "nvidia", "pcie"]
stars: 17
forks: 1
openIssues: 0
closedIssues: 33
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-01-01T02:37:18Z"
lastCommitAt: "2026-12-26T20:44:27Z"
lastReleaseAt: "2026-11-24T09:59:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 74
maintainers: ["EvilTCell"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9a3ffd5e68a17cfa11b3fa881ae059d590d4aed288401451012424626f44437/chappa-ai-llc/spark-smi"
---

# SPARK-SMI

> A terminal-based system monitor (TUI) built for **NVIDIA Grace Blackwell (GB10)** and hybrid ARM architectures — because `nvidia-smi` alone doesn't tell the full story.

**Install on a DGX Spark** (or any Ubuntu/Debian), no pip needed:

```bash
curl -LO https://github.com/chappa-ai-llc/spark-smi/releases/download/v5.17.0/spark-smi_5.17.0_all.deb
sudo apt install ./spark-smi_5.17.0_all.deb
spark-smi -l
```

Other ways (pipx, venv, from source) are under [Install](#install).

---

## Demo

Live mode on a DGX Spark with an RTX 3090 attached: the overview, three of
the color themes (one `c` keypress each), then the two-node cluster view,
with an iperf3 run on the first ConnectX-7 port. Everything on screen is
real hardware telemetry; nothing in this project is mocked or simulated. The
node names are set with `--node-name` (see [Display names](#display-names)).

---
