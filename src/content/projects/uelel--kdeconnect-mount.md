---
repo: "uelel/kdeconnect-mount"
name: "kdeconnect-mount"
description: "This script mounts Android filesystem using KDE Connect"
readmeQualityOk: true
url: "https://github.com/uelel/kdeconnect-mount"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-02-16T10:54:55Z"
lastCommitAt: "2026-12-18T09:57:01Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 35
maintainers: ["uelel", "digitrust-cz", "AdamWHY2K"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b8787e4ef59c45c567cc4f93288a1f81c8c6545fa7c56b6ef5fef168eb5238c/uelel/kdeconnect-mount"
---

# kdeconnect-mount

Are you having trouble with Pixel (or other Android) phones not being able to mount files via USB?

This bash script mounts the Android filesystem by using the [KDE Connect](https://kdeconnect.kde.org/) utility and some CLI tools.

Tested on Arch Linux and Omarchy.

## 🛠️ Pre-requisites

Before using this script, ensure you have the following installed:  

✅ **KDE Connect** with `kdeconnect-cli`  
✅ **SSHFS** for mounting remote file systems  
✅ **FUSE** with `fusermount3` (FUSE 3) or `fusermount` (FUSE 2) for unmounting  
✅ **D-Bus client** – any of `busctl` (systemd), `gdbus`, `dbus-send`, `qdbus6` or `qdbus`  

## ⚡ Usage

```bash
./kdeconnect-mount.sh (-d <device_id> | -n <device_name>) <mount_path>
```

Example:

```bash
./kdeconnect-mount.sh -n "Pixel 8" /mnt/android
```

To unmount, use:

```bash
./kdeconnect-mount.sh --unmount <mount_path>
```
