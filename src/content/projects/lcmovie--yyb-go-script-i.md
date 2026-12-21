---
repo: "lcmovie/YYB-GO-Script-i"
name: "YYB-GO-Script-i"
description: "Script subscription repository adapted for YYB-Go-Enhanced's Qinglong, DaiDai, and Arcadia panels"
originalDescription: "适配 YYB-Go-Enhanced 的青龙、呆呆和 Arcadia 面板脚本订阅仓库"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/lcmovie/YYB-GO-Script-i"
homepage: "https://github.com/lcmovie/YYB-GO-Script-i"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [74, 26]
stars: 344
forks: 85
openIssues: 7
closedIssues: 58
watchers: 6
contributors: 6
recentReleases: 0
createdAt: "2026-08-07T08:33:59Z"
lastCommitAt: "2026-12-21T14:43:50Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 28
maintainers: ["lcmovie", "yamin888", "lbbboy"]
openGraphImageUrl: "https://opengraph.githubassets.com/28329054d09919f840dcbd037fda8adfff47cd5a29cce5dbd7803c4d2f72f75a/lcmovie/YYB-GO-Script-i"
---

# YYB-GO-Script-i

Qinglong script subscription repository. Scripts are divided into two categories by how they run:

- `wx-script/`: WeChat mini-program scripts that integrate with [YYB-Go-Enhanced](https://github.com/525815266/YYB-Go-Enhanced).
- `idp-script/`: Standalone scripts.

## Qinglong Repo Pull Commands

### 1. Pull only WeChat mini-program scripts

```bash
ql repo "https://github.com/lcmovie/YYB-GO-Script-i.git" "^wx-script/.*\\.(js|py)$" "" "" "main" "js py"
```

### 2. Pull only standalone scripts

```bash
ql repo "https://github.com/lcmovie/YYB-GO-Script-i.git" "^idp-script/.*\\.(js|py)$" "" "" "main" "js py"
```

### 3. Pull all scripts

```bash
ql repo "https://github.com/lcmovie/YYB-GO-Script-i.git" "^(wx-script|idp-script)/.*\\.(js|py)$" "" "" "main" "js py"
```

Parameter order:

```text
Repository URL | Whitelist | Blacklist | Dependency file | Branch | File extensions
```

Parameters for `ql repo` may differ across Qinglong versions. If command-line filtering does not take effect, enter the same repository URL, branch, and whitelist in the "Subscription Management" section of the Qinglong panel.

## WeChat Mini-Program Scripts

Directory: `wx-script/`
