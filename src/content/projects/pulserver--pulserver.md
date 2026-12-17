---
repo: "pulserver/pulserver"
name: "pulserver"
description: "A PyPulseq-based client/server MR sequence design toolbox."
readmeQualityOk: true
url: "https://github.com/pulserver/pulserver"
homepage: "https://pulserver.github.io/pulserver/"
language: "Python"
languages: ["Python"]
languagePcts: [80]
topics: ["mri", "mri-sequences", "pulse-sequences", "pulseq", "sequence-design", "gadgetron", "ismrmrd", "mr-recon"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 20
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-06-27T14:05:22Z"
lastCommitAt: "2026-12-17T10:21:29Z"
lastReleaseAt: "2024-10-31T13:47:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 80
maintainers: ["claude", "mcencini"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/820953882/e2fd23a5-9cd0-4c71-8016-7ec22f81dedd"
discussionCount: 1
---

A built-in virtual scanner runs the same plugins in simulation, without hardware.

- **Documentation:** <https://pulserver.github.io/pulserver/stable/>
- **Source code:** <a href="https://github.com/pulserver/pulserver"><img src="https://cdn.simpleicons.org/github/808080" alt="" height="14"> pulserver/pulserver</a>
- **Bug reports:** <a href="https://github.com/pulserver/pulserver/issues"><img src="https://cdn.simpleicons.org/github/808080" alt="" height="14"> pulserver/pulserver#issues</a>
- **Try it out:** [Course, lesson 1](https://pulserver.github.io/pulserver/stable/generated/gallery/01-course/01_protocol_to_image.html)

## Main features

- **Sequence plugins.** A Python function returning a [pypulseqpp](https://pulserver.github.io/pypulseqpp/stable/) sequence; its arguments become UI parameters.
- **Reconstruction plugins.** A class that receives readouts sorted into k-space and returns images.
- **Live protocol feedback.** TE, TR, scan time and refusals on every edit.
- **Pre-playout checks.** Timing, gradient and slew limits, nerve stimulation, mechanical resonance, acoustic noise.
- **Virtual scanner.** The same plugins run on a phantom without hardware.
