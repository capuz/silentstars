---
repo: "yo-han/cloudflare-images-worker"
name: "cloudflare-images-worker"
description: "A Cloudflare Worker for proxying and caching images, with optional rate limiting and a convenient setup process."
readmeQualityOk: true
url: "https://github.com/yo-han/cloudflare-images-worker"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [76, 20]
topics: ["cloudflare", "cloudflare-images", "cloudflare-r2", "cloudflare-workers"]
stars: 23
forks: 5
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2024-09-09T14:45:01Z"
lastCommitAt: "2026-12-01T12:02:05Z"
lastReleaseAt: "2024-09-17T12:08:35Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 86
undervaluedScore: 54
maintainers: ["yo-han", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ea36e00d7d3ebae9f02c77ad2b33c8148651d8415b8e3b6a984352f2ab6b9bb/yo-han/cloudflare-images-worker"
fundingLinks: ["GITHUB:https://github.com/yo-han"]
---

# Cloudflare Image Proxy Worker

To prevent exorbitant Cloudflare bills, I developed this worker after several unsuccessful attempts with other repositories. The major advantage of this solution is that you can use Cloudflare image resizing without incurring excessive costs.

### How it works

- For each request, the worker checks if the image is available in your Cloudflare R2 bucket in the requested variation.
- If not found, it requests the original from your Cloudflare Images account, resizes it, and stores it in the R2 bucket. This eliminates the need for future resizing of the same image.
- If the original is missing from the Images account, the worker attempts to upload it using a live source URL that matches the requested image.

This approach significantly reduces the number of image transformations performed by Cloudflare, thereby minimizing costs while still leveraging Cloudflare's powerful image resizing capabilities. 

### Disclaimer

While this worker is designed to help manage costs, bugs can happen and unforeseen issues may arise. Always monitor your usage and costs when implementing any new solution.
