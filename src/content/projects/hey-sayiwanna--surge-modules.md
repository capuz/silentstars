---
repo: "Hey-sayiwanna/Surge-Modules"
name: "Surge-Modules"
description: "An ad-blocking module for four platforms, including Tencent Video/HD, Weibo/Weibo Lite, JD/JD Waimai, Taobao Flash Sale, and more. Thanks for your support, updates are released irregularly."
originalDescription: "适配四端的去广告模块，含腾讯视频/HD、微博/微博轻享版、京东/京东外卖、淘宝闪购等，感谢喜欢，不定时更新"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Hey-sayiwanna/Surge-Modules"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
stars: 220
forks: 15
openIssues: 7
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-06-24T11:37:20Z"
lastCommitAt: "2026-12-15T15:08:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 72
undervaluedScore: 21
maintainers: ["Hey-sayiwanna"]
openGraphImageUrl: "https://opengraph.githubassets.com/3507684e5bafc1faf0fd177c589b0ca6fce7ad3fd262d762fc45c78fcfbed50e/Hey-sayiwanna/Surge-Modules"
---

# Surge-Modules

Thanks to **Gemini4 Carbon & Clauded Opus5.5**, the annoying Tencent Video ads are finally cleared. This also adds ad-blocking and trimming modules for other apps, such as Weibo/Weibo Lite, JD/JD Waimai, Pinduoduo, and more. The changelog will explain the details~~~

Surge ad-blocking module for Tencent Video iPhone / iPad HD (the underlying protocol parsing logic is referenced from @ZenmoFeiShi and has been deeply refactored and adapted for both platforms). Do not install the iOS and iPad modules together, as their logic is different.

> **Important**
>
> When enabling this module for the first time, please **uninstall and reinstall the Tencent Video / Tencent Video HD, JD, and Taobao Flash Sale apps** first, to ensure that locally cached ad videos are cleared.
> After that, install and trust the Surge MITM certificate, enable HTTPS decryption, and enable blocking QUIC.
