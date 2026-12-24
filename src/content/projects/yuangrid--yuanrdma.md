---
repo: "YuanGrid/YuanRDMA"
name: "YuanRDMA"
description: "Open-source FPGA SmartNIC with RDMA engine: full RTL, firmware, driver and userspace for a single-port 400G RoCEv2 card on Agilex 7 FPGA. Congestion control, retransmission and PFC stay in source, so anyone can inspect, tune and verify the data path instead of working around a black box. 351.9 Gb/s, 2.2 us write latency. Apache-2.0."
readmeQualityOk: true
url: "https://github.com/YuanGrid/YuanRDMA"
homepage: "http://www.yuangrid.com"
language: "Verilog"
topics: ["altera", "fpga", "rdma", "roce", "rocev2", "400g", "800g", "agilex", "gpudirect", "gpudirect-rdma"]
stars: 21
forks: 7
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-22T03:12:59Z"
lastCommitAt: "2026-12-24T12:17:47Z"
lastReleaseAt: "2026-12-16T14:43:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 51
maintainers: ["YuanGrid"]
openGraphImageUrl: "https://opengraph.githubassets.com/3347c93d019dd6437c80111d552795554916ede5c05daa89b28294becd1a673f/YuanGrid/YuanRDMA"
discussionCount: 0
---

# YuanGrid / YuanRDMA

English | [简体中文](https://github.com/YuanGrid/YuanRDMA/blob/HEAD/README.zh.md)

YuanRDMA is the FPGA-based 400G RoCEv2 RDMA SmartNIC from [YuanGrid](http://www.yuangrid.com), shipped as the **YuanNIC** product line. The RDMA transport engine is native to the FPGA, and the card presents itself to the host as a standard Ethernet NIC plus a standard RDMA device: ordinary Ethernet on the wire, standard `libibverbs` / `rdma-core` provider on the RDMA side, unmodified upstream perftest, and bidirectional interoperability with NVIDIA ConnectX-7 NICs on the same network.

**In one line:** one QP transmits at 353 Gb/s (88.3% of 400GbE line rate) and RDMA write latency is 2.67–2.70 µs, measured against a ConnectX-7 on a direct 400GbE link. Firmware `R26.12.06-B0171`, upstream perftest, MTU 1024 — the conditions and the full table are in [section 6](#6-performance). Nothing here needs a patch to perftest, rdma-core or NCCL.
