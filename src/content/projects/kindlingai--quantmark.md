---
repo: "kindlingai/quantmark"
name: "quantmark"
description: "QuantMark: Open, deterministic token-level quantization fidelity benchmark"
readmeQualityOk: true
url: "https://github.com/kindlingai/quantmark"
homepage: "https://kindlingai.github.io/quantmark/"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [73, 27]
stars: 8
forks: 15
openIssues: 9
closedIssues: 1
watchers: 0
contributors: 17
recentReleases: 0
createdAt: "2026-12-18T18:07:30Z"
lastCommitAt: "2026-12-29T13:37:47Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 82
undervaluedScore: 57
maintainers: ["adapt-ai-systems", "chuck-ads", "pmichalas"]
openGraphImageUrl: "https://opengraph.githubassets.com/5af7cf3ec358f9c54238a71dcbbfa520a9c849f65944e957e5cd55cebd05d403/kindlingai/quantmark"
---

# QuantMark

**QuantMark** is an open, reproducible, token-level quantization benchmark measuring exact full-vocabulary KL divergence against unmodified native base-model teachers (BF16, or native FP8/FP4 checkpoint with BF16 compute where the official base release uses FP8/FP4, such as DeepSeek-V4.1-Flash).

- **Live Leaderboard:** https://kindlingai.github.io/quantmark/
- **Public Teacher Packs:** https://huggingface.co/datasets/kindlingai/quantmark-teacher-packs
- **Methodology & Specification:** [SPEC.md](https://github.com/kindlingai/quantmark/blob/HEAD/SPEC.md)
- **Submit a Quant:** [CONTRIBUTING.md](https://github.com/kindlingai/quantmark/blob/HEAD/CONTRIBUTING.md)

## Why QuantMark?

Perplexity on WikiText-2 hides tail failures, structured-output breakage, long-context drift, and calibration overfitting. QuantMark scores every quantization across:
