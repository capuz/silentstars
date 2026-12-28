---
repo: "bhouston/webgpu-bench"
name: "webgpu-bench"
description: "WebGPU Benchmarking Library"
readmeQualityOk: true
url: "https://github.com/bhouston/webgpu-bench"
homepage: "https://web3dsurvey.com/benchmark"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["benchmark", "benchmarking", "vgpu", "webgpu"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 45
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-04T12:43:35Z"
lastCommitAt: "2026-12-28T13:32:33Z"
lastReleaseAt: "2026-09-29T01:10:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 43
maintainers: ["bhouston"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5c303f47d880ebfb411392dcf32826b745356d686a0e8faef57cfabb1c3bb88/bhouston/webgpu-bench"
---

# webgpu-bench

> Microbenchmarks for WebGPU: measure what your GPU can really do.

- 📊 Memory Bandwidth Probes
- 🧮 fp32, fp16 and int8 FLOPS
- 🔬 Shader Technique Comparisons
- 💻 CLI Without a Browser
- 🌐 Browser Benchmark Library
- 🌡️ Thermal Throttle Detection

A microbenchmark suite for WebGPU: it isolates and benchmarks a device's raw ceilings (memory
**bandwidth** (read/write) and **FLOPS** (fp32, fp16, int8; scalar/vec4/mat4/matvec)) one operation at a
time in the browser, plus fixed-work comparisons of shader techniques such as layouts, workgroup sizes,
reductions, and atomic aggregation. It is not a full app or game benchmark.

This is a **micro-benchmark**, not a game or app benchmark: it tells you the raw cost of specific
operations (a memory read, an fp32 FMA, an int8 dot product, a divergent branch) on _your_ GPU, so you can
make better-informed decisions when writing shaders, and understand how those costs differ across
devices. Use it as a CLI or as a library embedded in your own tools.

Try it live on the [Web3D Survey: GPU Benchmark page](https://web3dsurvey.com/benchmark). Read the
[announcement post](https://ben3d.ca/blog/introducing-webgpu-bench).
