---
repo: "rawstor/librawstor"
name: "librawstor"
description: "Distributed block storage: chunked thin objects, client-side mirroring with quorum and online resync, CoW versions, raw/file/LVM/ZFS backends, vhost-user and VDUSE frontends"
readmeQualityOk: true
url: "https://github.com/rawstor/librawstor"
language: "C++"
languages: ["C++"]
languagePcts: [84]
topics: ["block-storage", "copy-on-write", "distributed-storage", "io-uring", "lvm", "mirroring", "qemu", "replication", "software-defined-storage", "storage"]
stars: 6
forks: 0
openIssues: 21
closedIssues: 45
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2025-01-03T11:06:57Z"
lastCommitAt: "2026-12-22T19:13:04Z"
lastReleaseAt: "2026-08-04T15:33:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 71
maintainers: ["VasilyStepanov", "gmelikov", "code-coverage-agent[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ebfe3d747d46fe08b5449ac612149abfd0cd8f5ee1905a0119c3c3213f32064/rawstor/librawstor"
---

# Rawstor library and tools

Rawstor is a raw object storage system: a network-addressable object,
identified by a UUID, that you read and write like a raw block device. It is
a client library plus a small family of servers and backends.

The main use is a virtual machine's disk. `rawstor-vhost` (or `rawstor-vduse`)
exposes an object to a guest as a `virtio-blk` disk, so the disk is just an
object stored on the network.

## Key ideas

- **The client does the work.** Redundancy and data preparation live in the
  client library, not in the servers. A write goes to every mirror from the
  client, and a stale or missing copy is resynced by the client too.
- **You choose the layout.** An object is a single chunk on one server, or
  many chunks spread across a cluster, with a chunk size, stripe width and
  failure domain of your choosing. Rawstor sits between local storage and a
  fully distributed one.
- **Simple addressing.** A *Location* (`ost://host`, `file:///path`) names a
  backend store, and a *Target* adds an object UUID. Comma-separated lists
  mean mirroring or data locality. See [Concepts](https://github.com/rawstor/librawstor/blob/HEAD/docs/concepts.md).
