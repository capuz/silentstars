---
repo: "zhurui360-dot/jd-ck-module"
name: "jd-ck-module"
description: "FlClash module: capture JD full parameters, upload to Daidai panel, notify via Telegram"
originalDescription: "FlClash module: capture JD full parameters, upload to Daidai panel, notify via Telegram"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zhurui360-dot/jd-ck-module"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-23T06:57:25Z"
lastCommitAt: "2026-12-25T10:59:26Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 54
maintainers: ["zhurui360-dot"]
openGraphImageUrl: "https://opengraph.githubassets.com/43241a3c1f9b2098785fb176fb74288f9c28229db7570ba48089c87101e7cf54/zhurui360-dot/jd-ck-module"
---

# JD CK Upload Module

When the JD App is opened, it automatically captures the full parameters (pt_key / pt_pin / User-Agent / uuid / x-api-eid-token / wg-sdk-token / d_brand / d_model / osVersion / build / clientVersion / area / lng / lat) and uploads them to the `JD_COOKIE` environment variable on the panel. It is intended for script libraries that need full parameters, such as [JDOOOK](https://github.com/addasx233/JDOOOK). Only JD App requests whose UA starts with jdapp are saved to JD_COOKIE. CKs from the WeChat mini program (MicroMessenger UA) are filtered out and do not overwrite the App CK.

JD courier unionId: open the JD courier lottery page in WeChat and tap check-in. The script captures the unionId from the request body of the /jingxiaoge/lottery/signIn or join request to qiwei-front.jdl.com (shareUnionId is not captured), caches it first, and sends a notification. Within 30 minutes, opening the JD App automatically writes it to KDXG_UNIONID (pt_pin=unionId; multiple accounts are merged into one entry).

Features:
