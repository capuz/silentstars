---
repo: "aws/efs-utils"
name: "efs-utils"
description: "Utilities for Amazon Elastic File System (EFS)"
readmeQualityOk: true
url: "https://github.com/aws/efs-utils"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [55, 39]
stars: 363
forks: 241
openIssues: 8
closedIssues: 217
watchers: 22
contributors: 59
recentReleases: 6
createdAt: "2017-12-14T00:31:52Z"
lastCommitAt: "2026-12-22T20:13:45Z"
lastReleaseAt: "2026-12-08T18:28:11Z"
status: "thriving"
tags: ["legacy_hero", "release_machine", "fork_magnet"]
healthScore: 95
undervaluedScore: 42
maintainers: ["DavidXU12345", "YangjinanHu", "samuhale"]
openGraphImageUrl: "https://opengraph.githubassets.com/dac6a62a2f2f007c149cfc4f4165917a64193dbd96ef6b3eea54d160d1f67a07/aws/efs-utils"
---

# Amazon efs-utils

Amazon utilities for Amazon Elastic File System (EFS) and Amazon S3 Files. 
`efs-utils` is an open-source toolkit for mounting and managing Amazon EFS and S3 file systems (S3 support added in version 3.0.0). The package includes mount helpers that simplify mounting file systems and enable Amazon CloudWatch monitoring your mount status.

Amazon Elastic File System (EFS) is designed to provide serverless, fully elastic file storage that lets you share file data without provisioning or managing storage capacity and performance. To learn more, see [Amazon EFS](https://aws.amazon.com/efs/).

Amazon S3 Files is a shared file system that connects any AWS compute directly with your data in Amazon S3. It provides fast, direct access to all of your S3 data as files with full file system semantics and low-latency performance, without your data ever leaving S3. File-based applications, agents, and teams can access and work with S3 data as a file system using the tools they already depend on. To learn more, see [S3 Files](https://aws.amazon.com/s3/features/files/).

Efs-utils for EFS and S3 file systems are supported on the following Linux distributions:
