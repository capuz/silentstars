---
repo: "takehaya/bpf-ninja"
name: "bpf-ninja"
description: "bpf-ninja🥷 is a tool that can capture packets before they are processed by XDP/TC/cgroup-skb/netfilter/lwt..etc, while minimizing the impact on existing XDP programs."
readmeQualityOk: true
url: "https://github.com/takehaya/bpf-ninja"
homepage: "https://profile.takemio.net/bpf-ninja/"
language: "Go"
languages: ["Go"]
languagePcts: [83]
stars: 21
forks: 0
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-24T03:33:57Z"
lastCommitAt: "2026-12-29T09:29:42Z"
lastReleaseAt: "2026-06-11T05:31:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 56
maintainers: ["takehaya", "takehaya-release-please-use-app[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd19652608d4fa56bd8704a417c104524182db1817093dc5657c664d348093a1/takehaya/bpf-ninja"
---

# bpf-ninja

bpf-ninja captures packets at 11 BPF network hook kinds (15 `ebpf.ProgramType`s): `xdp`, `tc` (`sched_cls`/`sched_act`), `cgroup-skb`, `netfilter`, `lwt` (`lwt_in`/`lwt_out`/`lwt_xmit`/`lwt_seg6local`), `flow-dissector`, `sk-reuseport`, `socket-filter`, `sock-ops`, `sk-skb`, and `sk-msg`.
tcpdump cannot show what an XDP or tc program did to a packet, and cBPF filters cannot read the inner headers of VXLAN, GTP, MPLS or SRv6.
When saving every packet is too much or you only need numbers, `--stat` counts matching calls and bytes in the kernel with the same filter.
