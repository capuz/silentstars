---
repo: "stechstudio/laravel-zipstream"
name: "laravel-zipstream"
description: "Easily create Zip files on-the-fly and provide a streaming download"
readmeQualityOk: true
url: "https://github.com/stechstudio/laravel-zipstream"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["zip", "laravel", "streaming", "streaming-zip"]
stars: 464
forks: 63
openIssues: 0
closedIssues: 92
watchers: 7
contributors: 19
recentReleases: 0
createdAt: "2019-04-11T21:20:16Z"
lastCommitAt: "2026-12-13T19:22:08Z"
lastReleaseAt: "2024-07-09T15:18:03Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 86
undervaluedScore: 26
maintainers: ["jszobody", "bakerkretzmar"]
openGraphImageUrl: "https://opengraph.githubassets.com/3949e06a8f9bfb05e246c618e2ae9d7c021dc3d20dd6b6d1bd3a00a7a6c5292d/stechstudio/laravel-zipstream"
---

# Streaming Zips with Laravel

A fast and simple streaming zip file downloader for Laravel. 

- Builds zip files from local or S3 file sources, or any other PSR7 stream.
- Provides a direct download stream to your user. The zip download begins immediately even though the zip is still being created. No need to save the zip to disk first.
- Calculates the zip filesize up front for the `Content-Length` header. The user gets an accurate download time estimate in their browser.

## Four ways to build the zip

Your code stays the same. Leave it as is, and PHP builds the zip in the request. Add `handoff()`, and the package passes the file list to a faster builder, which streams the zip to the customer instead:

```php
return Zip::create('photos.zip', $files)->handoff();
```
