---
repo: "OpenIPC/qemu-bench"
name: "qemu-bench"
description: "QEMU models of IP-camera, DVR/NVR and STB SoCs — HiSilicon, Goke, Xiongmai, Anyka, SigmaStar, Novatek; boots unmodified OpenIPC and vendor firmware"
readmeQualityOk: true
url: "https://github.com/OpenIPC/qemu-bench"
homepage: "https://github.com/OpenIPC/firmware"
language: "C"
languages: ["C"]
languagePcts: [72]
topics: ["arm", "emulation", "hisilicon", "ip-camera", "ipcam", "openipc", "qemu", "anyka", "goke", "novatek"]
stars: 27
forks: 11
openIssues: 12
closedIssues: 42
watchers: 1
contributors: 10
recentReleases: 0
createdAt: "2026-03-28T18:19:41Z"
lastCommitAt: "2026-12-13T18:15:38Z"
lastReleaseAt: "2026-04-25T13:08:05Z"
status: "thriving"
tags: ["funded"]
healthScore: 95
undervaluedScore: 54
maintainers: ["dimerr", "openipc-ai", "andrein"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6102b28a2255fedd86fa4c973a744cba84e5dc9d6973919ba2869f45b3dfaef/OpenIPC/qemu-bench"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/openipc"]
---

# qemu-bench — QEMU models of IP-camera, DVR/NVR and STB SoCs

QEMU machine and device models for the SoCs inside surveillance cameras,
recorders and set-top boxes, targeting QEMU v10.2.0. Boots unmodified
[OpenIPC](https://openipc.org/) firmware and vendor SDK kernels to a full Linux
userspace, so firmware can be developed and tested without the hardware on the
desk. Vendor families covered:

- **HiSilicon** V1–V5 IPC, DVR/NVR and STB SoCs, plus their Goke/XMedia
  rebrands (GK7205, GK7206, …) — the table-driven core
- **Xiongmai** XM510 / XM530 / XM550, and XM530V200 / XM533 / XM535
- **Goke** GK7101 / GK7102 and the GK710xS die
- **Anyka** AK39xx
- **SigmaStar / MStar** infinity2m (SSD201, SSD202D, SSR621Q), Ifado (SSC375), infinity3 (MSC313E, MSC316) and the infinity6 family (SSC325, SSC33x, SSC30Kx, SSC338Q, SSC37x, SSC378x)
- **Novatek** NT9856x, NT9852x, NT98532/NT98533, NT9832x, NT98332 and NT98633
- **Allwinner** V831 / V833
- **Fullhan** FH8852 / FH8856 (V100 and V200), FH8858V200, FH865x,
  FH8626V100, FH8626V200, FH8852V201, FH8632
- **Grain Media** GM8126, GM8135S, GM8136, GM8136S, GM8138S
- **Ambarella** S3L
- **Ingenic** T10, T20, T21, T23, T30, T31 (XBurst1) and…
