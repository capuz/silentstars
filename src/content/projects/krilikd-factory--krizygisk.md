---
repo: "krilikd-factory/KriZygisk"
name: "KriZygisk"
description: "🧬 Lightweight Zygisk for any root manager: Zygisk API v5 + Zygisk Next API v4, ptrace or KRILIKD exec gate, quiet when idle. Boot-loop guard, per-module crash protection, YukiPLT · ByteHook · LSPlt hooks, Android 16/17, 16 KB pages, multilingual WebUI."
readmeQualityOk: true
url: "https://github.com/krilikd-factory/KriZygisk"
homepage: "https://t.me/KRILIKD"
language: "C++"
languages: ["C++", "C"]
languagePcts: [52, 22]
topics: ["16kb-pages", "android-16", "android-17-magisk", "android-root", "cpp", "inline-hook", "krilikd", "native-hook", "oneplus", "plt-hook"]
stars: 12
forks: 1
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-06T00:49:10Z"
lastCommitAt: "2026-12-22T12:54:43Z"
lastReleaseAt: "2026-12-08T16:04:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 93
undervaluedScore: 55
maintainers: ["krilikd"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1485255739/a3066dfe-9d9d-4b27-a201-a3514b672429"
fundingLinks: ["CUSTOM:https://paypal.me/lugaru46", "CUSTOM:https://revolut.me/dmytroa6f7", "CUSTOM:https://github.com/krilikd-factory/KriZygisk#-support-the-project"]
---

## ⚡ What is KriZygisk?

KriZygisk injects into Zygote with `ptrace`. It loads **Magisk Zygisk API** modules (such as LSPosed) and **Zygisk Next API** modules (`zn_modules.txt`) from one implementation. It can also replace Magisk's built-in Zygisk.

What sets it apart:

> 🛟 **Keeps your phone booting.** If a module crashes Zygote or system_server, KriZygisk turns off only that module until reboot; the rest keep working. If boots still fail twice in a row, the next one starts without Zygisk.
>
> 🚪 **Works with the KRILIKD kernel.** With the kernel's exec gate, Zygote is caught right as it starts, without tracing init all boot. With SUSFS, unmounting is left to the kernel and not done twice.
>
> 🎯 **You choose where modules run.** Any module can run in all apps, only in chosen ones or in all but chosen ones, without a reboot. New modules can get a trial run first, and a module file changed without an update is held until you allow it.
>
> 🔎 **Transparent.** The WebUI shows whether every module loaded, why one is off and what it costs per app. The Action button prints one result and a short summary, a 10-second check gives one verdict, and a crash report takes one tap.
