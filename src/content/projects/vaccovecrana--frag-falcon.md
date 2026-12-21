---
repo: "vaccovecrana/frag-falcon"
name: "frag-falcon"
description: "Libkrun VM management. Run Docker images as micro VMs"
readmeQualityOk: true
url: "https://github.com/vaccovecrana/frag-falcon"
homepage: "https://vaccovecrana.github.io/frag-falcon/"
language: "Java"
languages: ["Java", "C"]
languagePcts: [40, 29]
topics: ["docker", "firecracker", "selfhosted", "virtualization", "webapp", "hypervisor"]
stars: 102
forks: 5
openIssues: 27
closedIssues: 26
watchers: 2
contributors: 1
recentReleases: 6
createdAt: "2024-07-13T06:22:11Z"
lastCommitAt: "2026-12-21T19:29:08Z"
lastReleaseAt: "2026-12-21T19:46:12Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine", "under_pressure"]
healthScore: 79
undervaluedScore: 42
maintainers: ["jjzazuet"]
openGraphImageUrl: "https://opengraph.githubassets.com/e99c03c00cabfacf9423313d077ed535eb10b53db4cf3aa4fde949342ea320e2/vaccovecrana/frag-falcon"
fundingLinks: ["GITHUB:https://github.com/vaccovecrana"]
---

# frag-falcon

A libkrun-based microVM hypervisor. It pulls OCI/Docker images and runs them as
microVMs whose root filesystem is a host directory shared over virtiofs, so
containers can be given host directories as volumes without raw disk images.

- **Frameworks**: `murmux` (HTTP), `ronove` (REST + TS codegen), `shax` (logging).
- **VM backplane**: libkrun 2.0 (with a bounded-log launcher and kernel-confined
  OCI layer extraction).
- **Packaging**: a single GraalVM native executable plus the native launcher and
  libkrun shared objects, shipped as a flat `tar.gz`.

## Build

Toolchain: **Java 25** (with GraalVM native-image) and **Gradle** on `PATH`.

```bash
gradle build                 # compile + tests
gradle :flc:distNativeTar    # build the release distribution
```

The distribution lands in `ff-app/build/distributions/frag-falcon-<version>.tar.gz`
and unpacks to a flat directory:

```
frag-falcon-<version>/
  flc                 # the hypervisor (GraalVM native executable)
  fg_vmm              # per-VM native launcher
  fg_jni.so           # host primitives (JNI)
  libkrun.so.2
  libkrun_init.so.0
  libkrunfw.so.6
```
