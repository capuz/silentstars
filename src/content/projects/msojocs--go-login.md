---
repo: "msojocs/Go-Login"
name: "Go-Login"
description: "[WordPress plugin] QQ, Weibo, Baidu, GitHub, WeChat login plugin"
originalDescription: "[Wordpress插件]QQ微博百度GitHub微信登录插件"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/msojocs/Go-Login"
homepage: "https://www.jysafe.cn"
language: "PHP"
languages: ["PHP"]
languagePcts: [96]
topics: ["wordpress"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2020-02-11T15:37:38Z"
lastCommitAt: "2026-12-29T14:34:39Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 44
maintainers: ["msojocs"]
openGraphImageUrl: "https://opengraph.githubassets.com/5edc37f86041e1e27199a54c3d6acd218f6c1eef3418fd1996e9ad5f828bdcfd/msojocs/Go-Login"
---

# GoLogin
 third-party login plugin for Wordpress

# TODO
1. Nothing yet??

# Updates
1.0.4 Fixed callback not taking effect under fpm
1.0.3 Fixed unclosed login form tag when WeChat is absent
1.0.2 Fixed a minor error in the backend binding link
1.0.1 Renamed class names to prevent conflicts
1.0.0 Official release, improved login redirect mechanism
1.0.0 Alpha2 Rewrote backend interface
1.0.0 Alpha1 Renamed the project, modified a large amount of internal code

# Usage

1. Upload the plugin to the WordPress plugins directory

2. Activate

3. Configure and it is ready to use

# Callback URLs
 | Type   | Callback URL structure                  |
 |--------|-------------------------------|
 | qq     | domain/Gologin/callback/qq    |
 | Sina   | domain/Gologin/callback/sina  |
 | Baidu  | domain/Gologin/callback/baidu |
 | Github | domain/Gologin/callback/github|
| WeChat | No inbound callback, requires configuring GoAuth v2           |
