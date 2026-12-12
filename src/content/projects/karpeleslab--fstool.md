---
repo: "KarpelesLab/fstool"
name: "fstool"
description: "Build, inspect, convert, and repack disk images, filesystems, and archives across many formats — including partition tables and raw/qcow2/dmg containers. Rust CLI and library."
readmeQualityOk: true
url: "https://github.com/KarpelesLab/fstool"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["cli", "disk-image", "ext2", "ext3", "ext4", "fat32", "filesystem", "genext2fs", "gpt", "mbr"]
stars: 16
forks: 3
openIssues: 0
closedIssues: 21
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-05-18T21:30:52Z"
lastCommitAt: "2026-12-12T21:27:14Z"
lastReleaseAt: "2026-05-22T12:11:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 51
maintainers: ["MagicalTux"]
openGraphImageUrl: "https://opengraph.githubassets.com/13390bb91a00689a4686224b347b7bafaf6ce1ae9b3de2a85137086ddd6e2206/KarpelesLab/fstool"
---

# fstool

**Try it in your browser (no install): <https://karpeleslab.github.io/fstool/>**

Build, inspect, modify, and repack disk images and filesystem images.
In the spirit of `genext2fs`, but covering whole disks, multiple filesystems,
and round-tripping between formats — all from a TOML spec or directly from
the command line.

fstool ships as a Rust library (`fstool`) plus a thin CLI binary (`fstool`).
Public API is **unstable** until v0.5.

```sh
cargo install fstool
fstool create -t ext4 ./src -o out.img           # build an ext4 image from a dir
fstool create -t squashfs ./src -o out.sqsh \
       -O compression=zstd,block_size=128KiB     # FS-specific knobs via -O
fstool info out.img                              # what's inside
fstool ls   out.img /                            # walk it
fstool repack out.img out.tar                    # convert ext4 → tar (and back)
fstool repack base.tar patch.tar flat.tar        # OCI-style layer merge with .wh.* whiteouts
```

## Web UI (runs in your browser)

**▶ Live demo: <https://karpeleslab.github.io/fstool/>**
