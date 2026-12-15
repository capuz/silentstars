---
repo: "Generous-Corp/pulp"
name: "pulp"
description: "Cross-platform audio plugin and application framework (in alpha). MIT licensed."
readmeQualityOk: true
url: "https://github.com/Generous-Corp/pulp"
homepage: "https://www.generouscorp.com/pulp/"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [63, 25]
stars: 29
forks: 2
openIssues: 841
closedIssues: 3478
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-04-06T18:23:42Z"
lastCommitAt: "2026-12-15T22:20:49Z"
lastReleaseAt: "2026-04-18T03:53:16Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 96
undervaluedScore: 49
maintainers: ["danielraffel", "shipyard-local[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a05d1b53bb329f0efb228ec04e779e730dd107f69476f1110a48306be6a1027/Generous-Corp/pulp"
---

# Pulp

Pulp is a C++20 framework for audio plugins and audio apps. You write your DSP
once as a `Processor`. Pulp builds it as VST3, Audio Unit, CLAP and a
standalone app, plus LV2, AUv3, AAX and browser targets where supported.

One `pulp` CLI creates, builds, tests, validates and signs a project. Coding
agents reach the same operations through an MCP server (a protocol that lets
AI tools call Pulp) and skills, so most testing runs offline, without a person
or a DAW.

On Apple Silicon Macs, plugin editors use [Vellum](https://github.com/Generous-Corp/vellum),
our GPU UI framework built on Skia and Dawn. Other platforms use Pulp's in-tree
UI layer. Neither embeds a browser.

Pulp is MIT licensed:

- use it in closed-source and commercial products;
- no royalties, and no obligation to publish your code;
- include Pulp's license notice with copies of Pulp.

Third-party SDKs keep their own terms. The VST3 SDK is fetched at build time,
and AAX and ASIO are SDKs you supply yourself.
[Licensing](https://github.com/Generous-Corp/pulp/blob/HEAD/docs/reference/licensing.md) lists every dependency.
