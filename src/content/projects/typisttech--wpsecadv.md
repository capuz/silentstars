---
repo: "typisttech/wpsecadv"
name: "wpsecadv"
description: "Composer repository for WordPress security advisories."
readmeQualityOk: true
url: "https://github.com/typisttech/wpsecadv"
homepage: "https://repo-wpsecadv.typist.tech"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["composer", "wordpress", "vulnerability", "wordpress-security", "wordfence", "supply-chain-security", "composer-repository"]
stars: 31
forks: 1
openIssues: 7
closedIssues: 11
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-10-28T03:35:20Z"
lastCommitAt: "2026-12-29T22:52:34Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 92
undervaluedScore: 58
maintainers: ["tastendruck[bot]", "tangrufus", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef5aa5e91cb5cb6f32b9e008edf3eae5060e38e4f6a17ec7c30cd5436109c166/typisttech/wpsecadv"
fundingLinks: ["GITHUB:https://github.com/tangrufus", "CUSTOM:https://typist.tech/donation/"]
---

# WP Sec Adv

  Built with ♥ by <a href="https://typist.tech/">Typist Tech</a>

---

> **Tip**
>
> **Hire Tang Rufus!**
>
> I am looking for my next role, freelance or full-time.
> If you find this tool useful, I can build you more weird stuff like this.
> Let's talk if you are hiring PHP / Ruby / Go developers.
>
> Contact me at https://typist.tech/contact/

---

## Quick Start

```sh
composer repo --append add wpsecadv composer https://repo-wpsecadv.typist.tech
composer audit
```

It generates audit report like this:

```
Found 2 security vulnerability advisories affecting 1 package:
+-------------------+--------------------------------------------------------------+
| Package           | roots/wordpress-no-content                                   |
| Severity          | medium                                                       |
| Advisory ID       | WPSECADV/WF/112ed4f2-fe91-4d83-a3f7-eaf889870af4/wordpress   |
| CVE               | CVE-2022-3590                                                |
// ...
```

The `composer repo` subcommand is added since Composer v2.9.0.
If you are using an older Composer version, manually **append** it to your `composer.json`:
