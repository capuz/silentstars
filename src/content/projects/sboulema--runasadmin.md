---
repo: "sboulema/RunAsAdmin"
name: "RunAsAdmin"
description: "Visual Studio extension to run Visual Studio as administrator"
readmeQualityOk: true
url: "https://github.com/sboulema/RunAsAdmin"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["admin", "visual-studio", "administrator", "vsix", "vsix-extensions"]
stars: 12
forks: 9
openIssues: 1
closedIssues: 5
watchers: 2
contributors: 1
recentReleases: 1
createdAt: "2016-04-18T14:03:06Z"
lastCommitAt: "2026-12-14T19:55:46Z"
lastReleaseAt: "2026-12-14T19:55:25Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 87
undervaluedScore: 49
maintainers: ["sboulema"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fff0092a3b3c6d7e188c5fbfde67911ab89f9b4e3dca8a10c02e587922723ea/sboulema/RunAsAdmin"
fundingLinks: ["GITHUB:https://github.com/sboulema", "CUSTOM:https://www.paypal.me/sboulema"]
discussionCount: 0
---

# RunAsAdmin
Visual Studio extension to run Visual Studio as administrator

## Installing
[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=SamirBoulema.RunAsAdmin) 

[Github Releases](https://github.com/sboulema/RunAsAdmin/releases)

[Open VSIX Gallery](http://vsixgallery.com/extension/dda2a29d-8fd9-4131-adc5-afcf6ef36b25/)

## Run Visual Studio as administrator
1. Install the [RunAsAdmin](https://marketplace.visualstudio.com/items?itemName=SamirBoulema.RunAsAdmin) extension
2. Go to Tools -> Options -> RunAsAdmin
3. Set Enabled to true
4. Restart Visual Studio

## Run Visual Studio as normal user
1. Go to Tools -> Options -> RunAsAdmin
2. Set Enabled to false
3. Restart Visual Studio

## Uninstalling the extension
When uninstalling the extension the current elevation mode will be preserved.
If you have the extension Enabled in the options and uninstall it,
Visual Studio will remain running as administrator.
You have to use the RunAsAdmin options setting to enable or disable.
