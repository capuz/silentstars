---
repo: "supercorp-ai/superci"
name: "superci"
description: "The open-source CI router for GitHub Actions and GitLab CI. Run jobs on your own machines, use free runner minutes, and send overflow to the cloud."
readmeQualityOk: true
url: "https://github.com/supercorp-ai/superci"
homepage: "https://superci.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["aws", "ci", "cloudflare", "github-actions", "gitlab-ci", "modal", "rust", "self-hosted-runners", "cost-optimization", "ec2-spot"]
stars: 53
forks: 14
openIssues: 3
closedIssues: 13
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-10-06T14:49:36Z"
lastCommitAt: "2026-12-28T13:31:38Z"
lastReleaseAt: "2026-10-12T17:24:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 45
maintainers: ["Nedomas"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1407471288/4934bd43-edfc-409f-a324-4971b1959ec6"
---

# SuperCI

**OpenRouter for CI.** List the places where your GitHub Actions and GitLab CI jobs may run: your own Mac, AWS spot, Cloudflare, Blacksmith, GitHub's runners and 40 more. Each job goes to the first one that has room.

You change one line in a workflow:

```diff
 jobs:
   test:
-    runs-on: ubuntu-latest
+    runs-on: superci
```

To send jobs to GitHub's runners, Blacksmith and others too, add a [route job](#route-jobs).

- **7× cheaper on AWS spot.** 10,000 minutes cost $17 in your own AWS account and $120 on GitHub's runners.
- **$0 on your own Mac.** It runs macOS, iOS and Linux jobs, each in a fresh VM.
- **26,500 free minutes a month**, from ten services that ask for no card. When one runs out, jobs go to the next.
- **CI before you push.** You or your coding agent run a workflow on the files as they are.
- **In your own accounts.** No servers or Kubernetes to look after, no SuperCI account, nothing added to the price.

## Start

```sh
npx @superci/cli dashboard
```

This opens your dashboard, on your own computer. There you:
