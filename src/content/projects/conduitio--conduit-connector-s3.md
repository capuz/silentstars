---
repo: "ConduitIO/conduit-connector-s3"
name: "conduit-connector-s3"
description: "Conduit connector for Amazon S3"
readmeQualityOk: true
url: "https://github.com/ConduitIO/conduit-connector-s3"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["s3", "go", "golang", "conduit"]
stars: 9
forks: 5
openIssues: 11
closedIssues: 17
watchers: 2
contributors: 13
recentReleases: 0
createdAt: "2022-02-17T14:40:01Z"
lastCommitAt: "2026-12-17T22:54:07Z"
lastReleaseAt: "2025-03-20T11:38:26Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 91
undervaluedScore: 74
maintainers: ["dependabot[bot]", "devarismeroxa", "devarispbrown"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c04247bbb04bdd7136dfbefa94bf9e2d6d5c0d986d5428cf8cd5725c60f7f3e/ConduitIO/conduit-connector-s3"
---

# Conduit Connector S3

## Compatible systems

A store is listed as compatible only when a CI job runs this connector's
integration suite against it. The jobs are in `.github/workflows/test.yml`, the
MinIO image is pinned by digest, and nothing here is claimed from a vendor's
documentation.

| System | Version tested | Result | Caveats |
| --- | --- | --- | --- |
| Amazon S3 | the service | Pass (`test` job, real AWS credentials, `S3_ALLOW_REAL_AWS=1`) | |
| MinIO | `pgsty/minio` RELEASE.2026-08-04T00-00-00Z | Pass: `minio` job (`TestS3MinIO*`, `TestSource_*`, `TestMinIO_*`, ambient credentials against a TLS MinIO) and `acceptance-v2` | Upstream MinIO stopped publishing images, so CI runs `pgsty/minio`, a community build of the same server. Path-style addressing is required (`aws.pathStyle`) unless `MINIO_DOMAIN` is set. SSE-S3 needs a KMS key configured on the server. |
| Ceph RGW | | Untested | Not run: Ceph has no single-container image light enough for a CI job. Not claimed. |
| Cloudflare R2, Backblaze B2, Wasabi | | Untested, needs account | Not claimed. They need a cloud account, which CI does not have. |
