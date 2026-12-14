---
repo: "mthorngaard/InstallScout-releases"
name: "InstallScout-releases"
description: "Find silent install switches for a Windows EXE or MSI without running the installer. Try the command in Windows Sandbox, then build a PSADT .intunewin and upload the Win32 app to Intune."
readmeQualityOk: true
url: "https://github.com/mthorngaard/InstallScout-releases"
homepage: "https://mthorngaard.github.io/InstallScout-releases/"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [53, 40]
topics: ["app-packaging", "endpoint-management", "intune", "intunewin", "microsoft-intune", "msi", "powershell", "psadt", "silent-install", "win32"]
stars: 41
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-29T09:09:23Z"
lastCommitAt: "2026-12-14T09:35:03Z"
lastReleaseAt: "2026-10-16T09:18:16Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 89
undervaluedScore: 47
maintainers: ["mthorngaard", "cursoragent", "cursor[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/66221415de3b0214c36dc1860695fae1dbe0be13ea156b831d6e7b8b3db47429/mthorngaard/InstallScout-releases"
---

# InstallScout

Public page: [mthorngaard.github.io/InstallScout-releases](https://mthorngaard.github.io/InstallScout-releases/)

Find silent install switches for a Windows app without running the installer. InstallScout reads an EXE, MSI, COM, or MSIX, names the engine, and writes the silent command. It can then build a PSAppDeployToolkit (PSADT) `.intunewin` package and upload the Win32 app to Microsoft Intune.

**What's new in 1.10.2.** The new layout opens by default, including when an older choice was the classic window. Switch back from the gear. A choice made there afterwards is remembered. When WinGet and Chocolatey have no usable switch, or the local guess is weak, InstallScout reads a Silent Install HQ article and can use that switch when it matches the installer family. Only the product name is sent. The file is not uploaded. Adobe Acrobat Reader is detected under the name Windows shows, with a three-part version. The bundled 7-Zip console is 26.06.
