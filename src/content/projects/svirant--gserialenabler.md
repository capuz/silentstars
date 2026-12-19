---
repo: "svirant/gSerialEnabler"
name: "gSerialEnabler"
description: "\"plug-n-play\" gcomp/gscart EXT adapter that enables auto-profiles for the RetroTink 4K"
readmeQualityOk: true
url: "https://github.com/svirant/gSerialEnabler"
language: "HTML"
languages: ["HTML"]
languagePcts: [97]
stars: 9
forks: 0
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-03-05T07:11:07Z"
lastCommitAt: "2026-12-19T16:48:17Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 41
maintainers: ["svirant"]
openGraphImageUrl: "https://opengraph.githubassets.com/196528594193ce85260a027945dd8edfda863afe7957bf326c698b9e410ad7a3/svirant/gSerialEnabler"
fundingLinks: ["KO_FI:https://ko-fi.com/donutswdad"]
---

# gSerial Enabler
**"plug-n-play" gcomp/gscart EXT adapter that enables auto-profiles for the RetroTink 4K**

 - A powered-on console on port 1-8 will load SVS profiles S201_ - S208_ on the RT4K Pro/CE
 - Compatible with the SVS
 - Connect multiple gSerial Enablers, Donut Holes, Donut Dongles simultaneously via a headphone jack splitter.
   - Must reflash "firmware" with offset variable set so SVS profile numbers don't overlap.
   - Ex: offset = 8, adds 8 to the default of 201. So ports 1 - 8 would now be S209_ - S216_
   - Up to 5 have been connected together simultaneously. More may be supported, but this is the max number I've been able to test.
 - Full instructions listed below for building your own!
 - If DIY is not your thing, I also have a handful assembled and available for purchase on [Ko-fi](https://ko-fi.com/donutswdad/shop)

> **Caution**
>
> - Currently **does NOT work** on gscartsw_lite v1.5 or gcompsw v1.1 (if any of you DIY'ers have a solution, pls let me know!)
> - It was recently discovered that only Inputs 1 - 7 can be detected on a gscartsw v3.x The v0.5 gSE firmware now accounts for this with an optional setting. Input 8 does not send a profile.
