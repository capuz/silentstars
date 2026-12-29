---
repo: "NielsRogge/harbor-hf-jobs"
name: "harbor-hf-jobs"
description: "Run Harbor entirely on HF Jobs, with traces exports to the hub"
readmeQualityOk: true
url: "https://github.com/NielsRogge/harbor-hf-jobs"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 58
forks: 8
openIssues: 4
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-17T16:17:28Z"
lastCommitAt: "2026-12-29T08:05:25Z"
status: "thriving"
tags: []
healthScore: 84
undervaluedScore: 28
maintainers: ["NielsRogge", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/908bd7264e4c88ee0473ac9d1bec8e6d5c2146d2736702a4380684b58b6e343a/NielsRogge/harbor-hf-jobs"
---

# harbor-hf-jobs

Run [Harbor](https://github.com/laude-institute/harbor) benchmarks entirely on Hugging Face:
task sandboxes on [HF Jobs](https://huggingface.co/docs/hub/jobs-overview), models through
[Inference Providers](https://huggingface.co/docs/inference-providers), and the Harbor
orchestrator itself in a CPU Job. Each benchmark is a small profile
(`harbor_hf/benchmarks/<name>.yaml`) run by one runner: [Physical-Engineering's Last Exam](https://huggingface.co/datasets/google/physical-engineerings-last-exam)
(`ple`), [Long-Horizon Terminal-Bench 2.0](https://huggingface.co/datasets/IntelligenceLab/Long-Horizon-Terminal-Bench)
(`lhtb`, see `docs/LHTB.md`) and [Terminal-Bench](https://huggingface.co/datasets/harborframework/terminal-bench)
(`terminal-bench`, see [Terminal-Bench](#terminal-bench)), [Terminal-Bench-Science](https://huggingface.co/datasets/harborframework/terminal-bench-science)
(`terminal-bench-science`, see [Terminal-Bench-Science](#terminal-bench-science)) and [DeepSWE](https://huggingface.co/datasets/datacurve/deep-swe)
(`deep-swe`, see [DeepSWE and GGUF quants](#deepswe-and-gguf-quants)).
