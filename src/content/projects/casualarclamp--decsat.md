---
repo: "CasualArclamp/DecSAT"
name: "DecSAT"
description: "DVB-S2/S2X receiver in Rust: ACM, GSE/IP de-encapsulation to PCAP, MPEG-TS, and a modulator - for HackRF One or recorded IQ"
readmeQualityOk: true
url: "https://github.com/CasualArclamp/DecSAT"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 91
forks: 16
openIssues: 1
closedIssues: 22
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-10-08T08:05:50Z"
lastCommitAt: "2026-12-29T11:59:42Z"
lastReleaseAt: "2026-10-11T01:41:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 39
maintainers: ["CasualArclamp", "devttys0", "Paulo-D2000"]
openGraphImageUrl: "https://opengraph.githubassets.com/0eada8126841dadb06a1433b6acee44f2b4742124c7f8f470b96a864d3ed0fc5/CasualArclamp/DecSAT"
fundingLinks: ["CUSTOM:https://www.paypal.me/Arclamp"]
---

# DecSAT

If DecSAT is useful to you, you can [donate with PayPal](https://www.paypal.me/Arclamp).

DecSAT is a **satellite receiver** written in Rust. It uses a
software-defined radio or an IQ recording. The window shows a waterfall of
the full span, as SDR++ does. You put VFOs on the waterfall, and each VFO
runs one decoder. The **Identify** decoder measures an unknown carrier and
tells you its signal type.

The name of the project was **DecDVB** until October 2026.

*A test scene (`decsat scene`) with five carriers. DecSAT found and
identified each carrier without help.*

> DecSAT is in early development. [`docs/DESIGN.md`](https://github.com/CasualArclamp/DecSAT/blob/HEAD/docs/DESIGN.md) gives
> the scope and the plan. [`docs/STATUS.md`](https://github.com/CasualArclamp/DecSAT/blob/HEAD/docs/STATUS.md) gives the work
> that is complete.
