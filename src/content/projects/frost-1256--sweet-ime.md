---
repo: "frost-1256/sweet-ime"
name: "sweet-ime"
description: "Japanese input method for Windows/ macOS / Linux / Android"
readmeQualityOk: true
url: "https://github.com/frost-1256/sweet-ime"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
stars: 41
forks: 3
openIssues: 2
closedIssues: 59
watchers: 3
contributors: 3
recentReleases: 10
createdAt: "2026-11-21T08:39:39Z"
lastCommitAt: "2026-12-01T09:07:56Z"
lastReleaseAt: "2026-11-22T05:02:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 44
maintainers: ["frost-1256"]
openGraphImageUrl: "https://opengraph.githubassets.com/523b2cb634ff5beef81dcd46b567d2f102860e0f750330b0f3ccbd4bc3959baf/frost-1256/sweet-ime"
---

A fast, private Japanese input method written from scratch in Rust<br>
  for <b>Windows</b>, <b>Linux (fcitx5)</b>, <b>macOS</b>, and <b>Android</b>.

---

## Highlights

- **Sub-millisecond dictionary engine.** Lattice Viterbi & N-best search over the Mozc OSS dictionary + SudachiDict vocabulary, converting in **~0.1 ms**.
- **Ultra-fast on-device AI conversion (optional).** Native Rust [zenz](https://huggingface.co/Miwa-Keita/zenz-v3.1-xsmall) (GPT-2) inference with per-column **INT8 (Q8) quantized matmul**, AVX2+FMA / NEON kernels, prompt prefix KV caching, and a **reading-guarded neural generation hybrid** reranks candidates and recovers rare/proper nouns in **~3.4 ms** (`xsmall`) or **~12.4 ms** (`small`) on a background thread—typing never waits.
- **Comfortable everyday typing.** Live conversion (with optional debounce), mid-sentence predictive suggestions, romaji typo correction (including long inputs and punctuation), mixed Japanese-English conversion (`korehabestdesu` → `これはベストです`, `pcha` → `PCは`), kana numbers (`さんぜんえん` → `三千円` / `3000円`), date/time & calculator candidates (excluded from learning history), bunsetsu resizing, and F6–F10 transliteration.
