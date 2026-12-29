---
repo: "VladDBA/Asus-Router-Config-Decoder"
name: "Asus-Router-Config-Decoder"
description: "PowerShell script that decodes the .cfg configuration backup files from Asus routers"
readmeQualityOk: true
url: "https://github.com/VladDBA/Asus-Router-Config-Decoder"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [100]
stars: 40
forks: 5
openIssues: 1
closedIssues: 5
watchers: 5
contributors: 1
recentReleases: 0
createdAt: "2024-05-19T16:42:53Z"
lastCommitAt: "2026-12-29T17:40:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 32
maintainers: ["VladDBA"]
openGraphImageUrl: "https://opengraph.githubassets.com/1803e34fc44b7ffdb1d367a66dc99e65cdd69e1857dffc597a6dd984c88db3a0/VladDBA/Asus-Router-Config-Decoder"
---

# Asus Router Config Decoder

PowerShell script that decodes the .cfg file resulted from backing up the configuration of an Asus router.\
It saves the entire decoded content of the .cfg file as `[FileName]_Decoded.txt`.\
Admin, PPPOE, and WiFi credentials as `[FileName]_Credentials.txt`.\
If the config file contains a DHCP client list, it will be formatted as pipe-delimited text and saved as `[FileName]_DHCP.txt`.\
It also displays the following information if found in the config file:

- Admin username
- Admin password
- SSIDs (Wi-Fi names)
- WPA PSKs (Wi-Fi passwords)
- PPPOE credentials

Based on the [this Bash script](https://github.com/billchaison/asus-router-decoder)

Works with PowerShell version 5.1 and above.

[Related blog post](https://vladdba.com/2024/05/19/powershell-decode-asus-router-configuration-backup-file/)

## Usage examples

```powershell
.\Decode-AsusRouterConfig.ps1 '.\Settings_RT-XXXXX.CFG'
```

```powershell
.\Decode-AsusRouterConfig.ps1 'C:\Path\To\File\Settings_RT-XXXXX.CFG'
```

```powershell
.\Decode-AsusRouterConfig.ps1 '.\Settings_RT-AX86U Pro.CFG' -OutputDirectory 'C:\Decoded'
```
