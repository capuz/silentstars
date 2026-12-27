---
repo: "artabramov/hidden-s3"
name: "hidden-s3"
description: "Encrypted self-hosted S3-compatible object storage."
readmeQualityOk: true
url: "https://github.com/artabramov/hidden-s3"
homepage: "https://artabramov.github.io/hidden-s3/"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["self-hosted", "s3", "security"]
stars: 63
forks: 4
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 4
recentReleases: 3
createdAt: "2026-06-07T05:35:30Z"
lastCommitAt: "2026-12-27T07:40:24Z"
lastReleaseAt: "2026-10-31T08:53:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 40
maintainers: ["artabramov", "notdepot", "chatsypatsy"]
openGraphImageUrl: "https://opengraph.githubassets.com/92d262574969212ba6966b9af55af99e309632c575da842c7287ab5869253c58/artabramov/hidden-s3"
postedAt: "2026-10-29T05:58:03.283Z"
---

# Hidden S3 — encrypted self-hosted S3 storage

This is S3-compatible object storage for sensitive data on privately
managed infrastructure. It provides filesystem-level encryption
independently of the S3 layer while maintaining full S3 compatibility.

Built on `gocryptfs` and `VersityGW`, the system combines encrypted
storage with an S3-compatible gateway. `VersityGW` provides the S3 API,
IAM, and S3 WebGUI, while `FastAPI` manages the storage lifecycle
through a Service GUI and a REST API. All external interfaces are
available exclusively over HTTPS.

It runs as a `Docker` container with persistent state stored in three
volumes: `cipherdir` for encrypted data, `tls` for TLS credentials,
and a bind-mounted `secrets` volume for internal secrets. The `secrets`
volume can reside on removable media or a separate remote host.

The `cipherdir` is mounted through `gocryptfs` using an encrypted
passphrase stored in `secrets` and unlocked with a `master password`.
When unmounted, the data remains encrypted and inaccessible.
