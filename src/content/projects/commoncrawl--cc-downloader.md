---
repo: "commoncrawl/cc-downloader"
name: "cc-downloader"
description: "A polite and user-friendly downloader for Common Crawl data"
readmeQualityOk: true
url: "https://github.com/commoncrawl/cc-downloader"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["commoncrawl", "downloader", "rust"]
stars: 104
forks: 9
openIssues: 7
closedIssues: 17
watchers: 9
contributors: 6
recentReleases: 2
createdAt: "2024-06-10T15:40:01Z"
lastCommitAt: "2026-12-09T17:08:57Z"
lastReleaseAt: "2026-11-27T21:21:04Z"
status: "thriving"
tags: []
healthScore: 84
undervaluedScore: 43
maintainers: ["pjox", "dependabot[bot]", "lfoppiano"]
openGraphImageUrl: "https://opengraph.githubassets.com/8838b1a07508613206bae5304759de866e6e120212625e876fb21602aaaee43a/commoncrawl/cc-downloader"
---

# cc-downloader

A polite and user-friendly command-line tool for downloading [Common Crawl](https://commoncrawl.org) data, written in Rust.

Common Crawl has seen a significant increase in data downloads in recent months, which has made it difficult for some users to successfully retrieve data from the storage bucket. `cc-downloader` was built to address this: it implements a polite retry mechanism with exponential backoff and jitter to avoid overwhelming the infrastructure, while ensuring that every requested file is downloaded successfully.

Key features:

- **Polite retry with exponential backoff and jitter** -- prevents synchronized request patterns and gradually increases wait times between retries
- **Concurrent downloads** -- processes multiple files simultaneously (default: 10 threads)
- **Folder structure preservation** -- maintains the internal tree structure of Common Crawl data by default
- **Cross-platform** -- pre-compiled binaries for Linux, macOS, and Windows

This tool is intended for use outside of AWS. You can monitor Common Crawl infrastructure traffic on the [Infrastructure Status Webpage](https://status.commoncrawl.org).
