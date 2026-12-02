---
repo: "shokado/shokado"
name: "shokado"
description: "Shader compiler infrastructure for building shaders and shader tools"
readmeQualityOk: true
url: "https://github.com/shokado/shokado"
language: "C"
languages: ["C"]
languagePcts: [86]
stars: 316
forks: 9
openIssues: 33
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-11-17T20:21:55Z"
lastCommitAt: "2026-12-01T23:58:17Z"
lastReleaseAt: "2026-11-30T23:06:44Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 61
undervaluedScore: 14
maintainers: ["graphitemaster"]
openGraphImageUrl: "https://opengraph.githubassets.com/79bedb94286b8fa8ab6925860656816075e822740986633db2009312d83940b4/shokado/shokado"
---

# Shokado

GPU compiler infrastructure. Shokado does for GPU languages what LLVM does for CPU ones: an IR, a verifier, a linker, an optimizer, code generators, and a VM. It's one C library without dependencies, small enough to vendor, and [safe to run on untrusted input](https://shokado.org/bounty.html).

The documentation is on the website, [shokado.org](https://shokado.org). This is an alpha release. Its status is on the [roadmap](https://shokado.org/roadmap.html).

## Bento

Bento is the GPU language built on Shokado. Barriers, subgroups, uniformity, and uber shaders are concepts it understands rather than thinly typed intrinsics and macros bolted onto C. Take the [language tour](https://shokado.org/language.html) for more.

```
import std;

struct Pixel {
	[[location(0)]] uv: f32x2,
}

struct Color {
	[[color(0)]] rgba: f32x4,
}

[[stage(.Fragment)]]
fn main(px: Pixel) -> Color {
	let corner = px.uv.x * px.uv.y;
	let glow = std::smoothstep(0.0, 1.0, corner);
	return { f32x4 { px.uv, glow, 1.0 } };
}
```

## Targets

Shokado generates code with no other compiler in between:
