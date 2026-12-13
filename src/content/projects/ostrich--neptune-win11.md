---
repo: "ostrich/neptune-win11"
name: "neptune-win11"
description: "Automated Windows 11 VM installation with experimental Neptune GPU acceleration"
readmeQualityOk: true
url: "https://github.com/ostrich/neptune-win11"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [63, 20]
topics: ["gpu-acceleration", "kvm", "podman", "qemu", "unattended-installation", "virglrenderer", "virtualization", "vulkan", "windows-11"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-25T19:10:21Z"
lastCommitAt: "2026-12-13T18:17:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 59
undervaluedScore: 16
maintainers: ["ostrich"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e5d806c13e602f4e3de5a1eaf2a102b66e5e40cc1b53d2e84fc353760826992/ostrich/neptune-win11"
---

# neptune-win11

`neptune-win11` creates a GPU-accelerated Windows 11 virtual machine on Linux
without PCI GPU passthrough.

> **Note**
>
> **Current status · v0.2 · Experimental**
>
> - **Clean installs** set up Windows 11 Pro and its graphics drivers unattended from a Windows 11 x64 ISO.
> - **Direct3D 11, Direct3D 12, Vulkan and OpenGL 4.6** passed [x64 graphics checks](#guest-graphics) on the first accelerated boot of Windows 11 Pro 25H2 on NVIDIA. No per-app setup was needed.
> - **Desktop access** works on AMD and NVIDIA hosts under Wayland. The full clean-install graphics checks are still pending on AMD and Windows 11 26H2.
>
> [Install and run](#install-and-run) · [Upgrading from v0.1](#existing-vms) requires a guest driver update.

The VM runs in a rootless Podman container. Its disk and settings persist
in `~/.local/share/neptune-win11` by default. The build tools stay in the
container build environment, and the guest drivers install inside Windows.
