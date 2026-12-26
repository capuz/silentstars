---
repo: "solinode/homecloud"
name: "homecloud"
description: "Your own AWS, on your hardware. One binary runs 30 AWS-style services on Docker; the AWS CLI, SDKs and Terraform work unchanged."
readmeQualityOk: true
url: "https://github.com/solinode/homecloud"
homepage: "https://homecloud.drk1rd.com"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [48, 33]
topics: ["aws", "cloud", "homelab", "infrastructure-as-code", "private-cloud", "self-hosted", "aws-compatible", "docker", "dynamodb", "golang"]
stars: 11
forks: 3
openIssues: 6
closedIssues: 40
watchers: 1
contributors: 1
recentReleases: 9
createdAt: "2025-01-05T05:48:36Z"
lastCommitAt: "2026-12-26T11:59:06Z"
lastReleaseAt: "2026-12-26T06:04:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 84
maintainers: ["drk1rd"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9be81c557a64014a4e13a8dafd562d6794f98a66ad11a5ad74fd75ec447e95d/solinode/homecloud"
discussionCount: 0
---

# HomeCloud

**A self-hosted, AWS-compatible cloud in one binary: point your real Terraform, AWS CLI and SDK code at it, and it runs on real containers and VMs on your machine.**

Run it as your own cloud for a [homelab](https://homecloud.drk1rd.com/homelab-cloud/), [research lab](https://homecloud.drk1rd.com/research-lab-cloud/) or [campus](https://homecloud.drk1rd.com/campus-private-cloud/), or build and test against it without an AWS account.

- **Your AWS code, unchanged.** HomeCloud speaks the AWS wire protocols (SigV4, awsJson, awsQuery, REST). Set `AWS_ENDPOINT_URL` and the AWS CLI, boto3 and the Terraform AWS provider work against it, with IAM policies enforced as on AWS.
- **Real compute, not mocks.** Lambda runs on AWS's official runtime images, RDS is a real PostgreSQL/MySQL/MariaDB, S3 is MinIO, EC2 instances are containers you can shell into or full VMs under QEMU/KVM, load balancers are nginx, security groups are iptables rules. Your integration tests hit the same kind of thing production does.
