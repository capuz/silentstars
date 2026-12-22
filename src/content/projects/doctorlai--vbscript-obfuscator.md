---
repo: "DoctorLai/VBScript_Obfuscator"
name: "VBScript_Obfuscator"
description: "The VBScript Obfuscator written in VBScript"
readmeQualityOk: true
url: "https://github.com/DoctorLai/VBScript_Obfuscator"
homepage: "https://doctorlai.github.io/VBScript_Obfuscator/"
language: "VBScript"
languages: ["VBScript", "JavaScript", "PowerShell"]
languagePcts: [51, 28, 21]
topics: ["encryption", "encryption-tool", "obfuscate", "obfuscate-code", "obfuscated-code", "obfuscation", "obfuscation-script", "obfuscation-tool", "obfuscator", "obfuscators"]
stars: 117
forks: 34
openIssues: 0
closedIssues: 2
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2017-12-04T15:31:34Z"
lastCommitAt: "2026-12-22T20:21:47Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 100
undervaluedScore: 39
maintainers: ["doctorlai-msrc", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2abd545fbc9a24f8ae8cfd21df1ab52e407fa3f10edf02e6ca86565ccf0f13b3/DoctorLai/VBScript_Obfuscator"
fundingLinks: ["GITHUB:https://github.com/DoctorLai", "PATREON:https://patreon.com/doctorlai", "BUY_ME_A_COFFEE:https://buymeacoffee.com/y0BtG5R", "CUSTOM:https://www.buymeacoffee.com/y0BtG5R", "CUSTOM:https://paypal.me/doctorlai/5"]
discussionCount: 1
---

# VBScript Obfuscator

Windows command-line scripts that wrap VBScript in a reversible format. Obfuscation does not encrypt the source. Node.js is only needed for development and the documentation build.

[Documentation site](https://doctorlai.github.io/VBScript_Obfuscator/) · [Download source ZIP](https://github.com/DoctorLai/VBScript_Obfuscator/archive/refs/heads/main.zip) · [Online obfuscator](https://isvbscriptdead.com/vbs-obfuscator/) · [Ask DeepWiki](https://deepwiki.com/DoctorLai/VBScript_Obfuscator)

## Quick start

Extract the source ZIP and open Windows Command Prompt (`cmd.exe`) in that folder. Windows Script Host and the VBScript component must be available. Save `WScript.Echo "Hello from VBScript"` as `sample.vbs`, then run:

```bat
cscript.exe //nologo vbs_obfuscator.vbs sample.vbs > sample.wrapped.vbs
cscript.exe //nologo vbs_defuscator.vbs sample.wrapped.vbs > sample.recovered.txt
```

Open `sample.recovered.txt` in a text editor to inspect the recovered source. The classic wrapper and decoder may add trailing line breaks. Always redirect to a different file from the input; Command Prompt truncates the output file before the command reads the input.
