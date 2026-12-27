---
repo: "rustfs/s3chaos"
name: "s3chaos"
description: "S3chaos: fault injection and recovery verification for s3-compatible object storage."
readmeQualityOk: true
url: "https://github.com/rustfs/s3chaos"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [70, 28]
stars: 8
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-06-28T09:14:52Z"
lastCommitAt: "2026-12-27T12:47:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 58
maintainers: ["GatewayJ", "loverustfs", "overtrue"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e1520c4bf1330bbb51527dd77ef0e16e7ee4a542f95995f8621bf03e187fa43/rustfs/s3chaos"
---

# s3chaos

S3Chaos is a testing framework for RustFS, the S3-compatible object store.
It provides two complementary harnesses that run against RustFS deployments
on Kubernetes:

- **Fault injection** (`src/fault/`): injects real failures into a RustFS
  cluster — disk I/O errors, network partitions, pod kills, resource stress,
  quorum loss — drives mixed S3 workloads through the failure window, then
  verifies recovery and data integrity.
- **S3 protocol compatibility** (`src/protocol/`): exercises RustFS's S3 API
  surface with native test cases across authorization, IAM, STS, OIDC,
  bucket policy, and a bounded compatibility supplement alongside Mint.

## Distributed and SDK qualification

From a checkout with the [SDK dependencies](#sdk-checks-for-s3-tables-iceberg-and-s3-vectors):

```bash
python -m protocol.qualification list
python -m protocol.qualification plan --profile regression
python -m protocol.qualification doctor --case s3-conditional
```
