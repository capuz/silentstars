---
repo: "samoylenkodmitry/cranos"
name: "cranos"
description: "Bare-metal x86_64 Rust OS booting through UEFI into Cranpose UI and a multi-core AVX2/AVX-VNNI Qwen3/4 LLM engine"
readmeQualityOk: true
url: "https://github.com/samoylenkodmitry/cranos"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 7
forks: 0
openIssues: 9
closedIssues: 6
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-26T10:47:31Z"
lastCommitAt: "2026-12-29T05:35:36Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 43
maintainers: ["samoylenkodmitry"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e63013427d335436064d0c49863324215c7284a3b339a29106720d515c29051/samoylenkodmitry/cranos"
---

# CranOS

CranOS is a bare-metal x86_64 operating system written in Rust and assembly. The goal for the post-ASI era is personal software that runs directly on the hardware. Native apps come first. Legacy Linux and Windows apps fill gaps until a native app exists.

The UEFI image (`dist/cranos.efi`) starts the [Cranpose](https://github.com/samoylenkodmitry/Cranpose) desktop. CranOS runs the offline model itself. One driver serves the model and accelerated windows on the [same GPU](https://github.com/samoylenkodmitry/cranos/blob/HEAD/docs/architecture.md#shared-gpu). Either can start first. A pause must keep the display and the conversation alive.

## The container model

CranOS adapts Android's Zygote approach to whole guest systems. **An app launch must never boot Linux or Windows.** This rule includes the first click after a cold power-on and the first launch of a new app.
