---
repo: "Kurokesu/ar0234-jetson-driver"
name: "ar0234-jetson-driver"
description: "MIPI CSI-2 kernel driver for onsemi AR0234 2.3 MP global shutter sensor on NVIDIA Jetson Orin NX / Nano (JetPack)"
readmeQualityOk: true
url: "https://github.com/Kurokesu/ar0234-jetson-driver"
homepage: "https://www.kurokesu.com/item/234C-CSI"
language: "C"
languages: ["C", "Shell"]
languagePcts: [60, 32]
topics: ["ar0234", "camera-driver", "dkms", "global-shutter", "jetson-orin-nano", "jetson-orin-nx", "kurokesu", "nvidia-jetson", "v4l2", "kernel-driver"]
stars: 17
forks: 8
openIssues: 0
closedIssues: 8
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-01-12T14:01:26Z"
lastCommitAt: "2026-12-02T09:25:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 63
maintainers: ["DaniusKalv"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1132826267/cfa6d98b-c15b-40f4-b13a-9f70a8325b63"
---

# AR0234 kernel driver for NVIDIA Jetson

NVIDIA Jetson kernel driver for Onsemi AR0234, a 2.3 MP global shutter 1/2.6" CMOS sensor.

- 1920×1200 up to 120 fps
- 960×600 up to 236 fps (2×2 binning)
- 10-bit RAW output
- 2-lane and 4-lane MIPI CSI-2, single or dual camera

*AR0234 camera modules are available at [kurokesu.com](https://www.kurokesu.com/item/234C-CSI)*

## Install

Install required tools:

```bash
sudo apt install -y --no-install-recommends dkms
```

Clone this repository:

```bash
cd ~
git clone https://github.com/Kurokesu/ar0234-jetson-driver.git
cd ar0234-jetson-driver/
```

Run install script:

```bash
sudo ./install.sh
```

Install script:

- Fetches NVIDIA device tree headers required for build
- Builds and installs kernel module via [DKMS](https://github.com/dell/dkms)
- Pins DKMS module over stock NVIDIA `nv_ar0234` in `/etc/depmod.d/`
- Builds and copies device tree overlay (`.dtbo`) to `/boot`
- Installs ISP tuning to `/var/nvidia/nvcam/settings/`
- Installs udev rule keeping camera RTCPU awake

Use Jetson-IO to configure CSI connector:

```bash
sudo /opt/nvidia/jetson-io/jetson-io.py
```

Navigate menu:
