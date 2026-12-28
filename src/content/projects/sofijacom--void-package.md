---
repo: "sofijacom/void-package"
name: "void-package"
description: "Void Linux Software Repository"
readmeQualityOk: true
url: "https://github.com/sofijacom/void-package"
language: "Shell"
languages: ["Shell"]
languagePcts: [98]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-08-13T16:33:38Z"
lastCommitAt: "2026-12-28T13:45:02Z"
lastReleaseAt: "2026-12-23T11:32:25Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["sofijacom", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9757aa9780e035a8f948334e28aa4a1e44cd21ab86fabbcfa2f18e91b72730a3/sofijacom/void-package"
discussionCount: 1
---

##### ⮞⮞【 `Unofficial package repository` 】⮜⮜

> **Note**
>
>>  _How to use_
>>> _type in the terminal_

### Make sure xbps.d directory exists:

```
sudo mkdir -p /etc/xbps.d
```

### Create config file and add repository:

```bash
printf '%s\n' \
  'repository=https://github.com/sofijacom/void-package/releases/latest/download' \
  | sudo tee /etc/xbps.d/sofijacom-void-repository.conf
```

> **Important**
>
> 
> _Synchronize the repository and accept the fingerprint (Y):_

```shell
sudo xbps-install -S
```
