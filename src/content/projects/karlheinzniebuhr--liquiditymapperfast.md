---
repo: "Karlheinzniebuhr/LiquidityMapperFast"
name: "LiquidityMapperFast"
description: "Free, open-source live liquidity heatmap, order book and footprint for Bitcoin and ~150 coins across 11 spot and perpetual markets. Runs in your browser, no sign-up."
readmeQualityOk: true
url: "https://github.com/Karlheinzniebuhr/LiquidityMapperFast"
homepage: "https://liquiditymapper.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["binance", "bitcoin", "bybit", "crypto", "cvd", "footprint-chart", "heatmap", "hyperliquid", "liquidations", "liquidity-heatmap"]
stars: 204
forks: 98
openIssues: 1
closedIssues: 5
watchers: 4
contributors: 6
recentReleases: 0
createdAt: "2026-10-05T19:26:42Z"
lastCommitAt: "2026-12-29T13:24:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 33
maintainers: ["liquiditymapperfast"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d1d64455e40080a88e6c3180b0d2d25f85eae3cb36911f5799f619067023219/Karlheinzniebuhr/LiquidityMapperFast"
---

---

## Design Philosophy

Most crypto order-flow tools force a compromise between **speed**, **analytical depth**, and **openness**: hosted terminals keep their engines and data models closed behind subscriptions, while quick browser demos drop multi-venue accuracy or stall under full order books. LiquidityMapperFast refuses that tradeoff:

- **Zero-config start, zero browser runtime dependencies** — Open the page and it connects directly to public exchange feeds from a Web Worker. No UI framework, no login wall, and no required backend.
- **Fast on real books** — Hot inner loops (heatmap rasterisation, level spreading, distance merging) run in pure Rust/WebAssembly (`crates/hlm-kernels/`) behind a WebGL2 shader renderer with an automatic 2D-canvas fallback and frame-paced multi-pane drawing.
- **Audited venues — quality over inflated exchange counts** — Most aggregators compete on headline venue counts without asking whether every exchange improves the map.
