---
repo: "Hey-sayiwanna/Surge-Modules"
name: "Surge-Modules"
description: "An ad-blocking module for four platforms, including Tencent Video/HD, Weibo/Weibo Lite, JD/JD Waimai, Taobao Flash Sale, and more. Thanks for your support, updates are irregular."
originalDescription: "适配四端的去广告模块，含腾讯视频/HD、微博/微博轻享版、京东/京东外卖、淘宝闪购等，感谢喜欢，不定时更新"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Hey-sayiwanna/Surge-Modules"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
stars: 159
forks: 10
openIssues: 4
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-24T11:37:20Z"
lastCommitAt: "2026-12-08T17:59:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 74
undervaluedScore: 23
maintainers: ["Hey-sayiwanna"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8b4ac2595a6ffc954ad8465828dc9528b40e1f7485948caaffe5b570c06f948/Hey-sayiwanna/Surge-Modules"
---

# Surge-Modules

Thanks to **Gemini4 Carbon & Clauded Opus5.5** for finally clearing out the annoying Tencent Video ads. This also adds ad-blocking and trimming modules for other apps, such as Weibo/Weibo Lite, JD/JD Waimai, Pinduoduo, and more. The changelog has the details~~~

Surge ad-blocking module for Tencent Video iPhone / iPad HD (the underlying protocol parsing logic is referenced from @ZenmoFeiShi and deeply refactored for both platforms). Do not install the iOS and iPad modules together, as the two use different logic.

> **Important**
>
> When enabling this module for the first time, please **uninstall and reinstall the Tencent Video / Tencent Video HD, JD, and Taobao Flash Sale apps** to make sure the locally cached ad videos are cleared.
> After that, install and trust the Surge MITM certificate, enable HTTPS decryption, and enable blocking QUIC.
