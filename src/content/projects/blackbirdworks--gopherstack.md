---
repo: "BlackbirdWorks/gopherstack"
name: "gopherstack"
description: "Localstack alternative written in Go."
readmeQualityOk: true
url: "https://github.com/BlackbirdWorks/gopherstack"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["aws", "localstack", "terraform"]
stars: 19
forks: 4
openIssues: 2
closedIssues: 916
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-02-14T04:05:51Z"
lastCommitAt: "2026-12-29T00:15:35Z"
lastReleaseAt: "2026-12-28T16:55:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 66
maintainers: ["agbishop", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3443d8d3f05af07c7d1f9a88b0178dbf1d9cbdbbedee26c36d362391aa2392a5/BlackbirdWorks/gopherstack"
discussionCount: 0
---

Gopherstack is an in-memory emulator for AWS, Azure, GCP and Oracle Cloud (OCI) APIs. Point an SDK, the AWS CLI, Terraform or CDK at `http://localhost:8000`. No cloud account is needed.

## Quick start

```bash
docker run --rm -p 8000:8000 ghcr.io/blackbirdworks/gopherstack:latest
export AWS_ACCESS_KEY_ID=test AWS_SECRET_ACCESS_KEY=test AWS_DEFAULT_REGION=us-east-1
aws --endpoint-url http://localhost:8000 s3 mb s3://my-bucket
aws --endpoint-url http://localhost:8000 dynamodb list-tables
```

The dashboard is at <http://localhost:8000/dashboard>. Health check: `/_gopherstack/health`.

> **Important**
>
> This project is vibe coded.

## Install

**Docker**

```bash
docker run -p 8000:8000 ghcr.io/blackbirdworks/gopherstack:latest
```

**Release archive**: download `gopherstack_<version>_<OS>_<arch>` from [Releases](https://github.com/blackbirdworks/gopherstack/releases). It is a `.tar.gz`, or a `.zip` on Windows. Builds exist for linux, darwin and windows on amd64 and arm64, except windows/arm64.

**Go** (Go 1.27+)

```bash
go install github.com/blackbirdworks/gopherstack@latest
```

**Helm**

```bash
helm install gopherstack ./charts/gopherstack
```

**Source**
