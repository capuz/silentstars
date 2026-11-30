---
repo: "io-target/ioutgt"
name: "ioutgt"
description: "io-uring based storage target"
readmeQualityOk: true
url: "https://github.com/io-target/ioutgt"
language: "Rust"
languages: ["Rust", "Shell"]
languagePcts: [78, 22]
topics: ["io-uring", "nvme", "rdma", "storage", "target", "tcp", "async", "rust", "network-programming", "networking"]
stars: 5
forks: 2
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-06-12T17:42:39Z"
lastCommitAt: "2026-11-30T14:13:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 84
undervaluedScore: 24
maintainers: ["ming1", "hreinecke"]
openGraphImageUrl: "https://opengraph.githubassets.com/13a5089b375ec3fba397d163a7b17273deb79bc9fbfe5eb76b9f6bd6e3510ec1/io-target/ioutgt"
discussionCount: 0
---

# ioutgt

A high-performance userspace storage target framework built on io_uring,
written in Rust. It speaks **NVMe/TCP** and **NVMe/RDMA** today; the
architecture is transport-independent and designed to grow NBD & iSCSI,
..., behind the same core.

## io_uring keeps going

I/O Batch Processing

Continuous performance optimization

New features are constantly emerging (multishot, net recv zero copy,
iopoll, io-uring slots in future, dmabuf read/write in future, ...)

## Rust

Memory safe modern programming language

Async/.await with Tokio & io_uring reactor

## userspace (compared with kernel nvme target)

Easy to develop and maintain

Crash in isolation

## Performance

Pass xfstests(./check -g quick) on nvme-tcp & nvme-rdma backed by
ioutgt target.

One process, one queue thread per NVMe queue, no locks in the data path,
single fio JOB with queue depth 128.
