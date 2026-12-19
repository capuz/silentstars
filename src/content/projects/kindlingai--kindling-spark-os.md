---
repo: "kindlingai/kindling-spark-os"
name: "kindling-spark-os"
description: "Minimal read-only OS image for GB10 (DGX Spark / ASUS GX10) boxes"
readmeQualityOk: true
url: "https://github.com/kindlingai/kindling-spark-os"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [53, 42]
stars: 107
forks: 10
openIssues: 1
closedIssues: 2
watchers: 3
contributors: 8
recentReleases: 0
createdAt: "2026-10-01T17:56:25Z"
lastCommitAt: "2026-12-19T16:44:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 29
maintainers: ["mmastrac", "adapt-ai-systems", "coffee-the-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3182a4939e301591a135851f6d063fd098db8bef218fa3fbd4e9a4bbdd62fa5/kindlingai/kindling-spark-os"
---

# kindling-spark-os

*Kindling Spark OS is in beta. Visit the discord for support https://discord.gg/M7XTrRJW3*

A minimal, read-only OS image for NVIDIA GB10 boxes (DGX Spark, ASUS Ascent GX10), installed beside
the box's DGX OS and booted from GRUB.

`kindling-spark-os` gives models about 4 GB more memory than DGX OS: about 2 GiB from a kernel with
64 KiB pages, and the 2 GiB display carveout, which the GPU driver leaves unused (see
[dispram](#dispram)).

The image is an erofs file on the DGX OS disk, and every boot starts from the same image. At boot:

- the initramfs mounts the image read-only under a RAM overlay
- the initramfs copies in the box's identity: hostname, machine-id, ssh host keys, network
  config and `/etc/spark`. `sparkos-netsave` writes network config edits made while running
  (nmcli, nmtui, `netplan set`) back to the DGX OS disk, so they stay at reboot.
- systemd binds `/home`, `/srv`, `/var/log`, `/var/lib/docker`, `/var/lib/containerd`,
  `/var/lib/kindling`, `/var/lib/spark-watchdog` and `/var/lib/nfs` from the DGX OS disk. `--mounts` adds more.
- `sparkos-users` copies in DGX OS's login users (uid 1000 and up) and `/etc/sudoers.d`
