---
repo: "sprytnyk/mscoder"
name: "mscoder"
description: "Edit the VIN in BMW MS41, MS42 and MS43 DME files. Copy the ISN, apply an IMMO bypass and correct checksums on supported MS42 and MS43 firmware."
readmeQualityOk: true
url: "https://github.com/sprytnyk/mscoder"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["bmw", "ms41", "ms43", "siemens", "ms42", "checksum", "ecu", "immobilizer", "dme", "firmware"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-01-10T21:41:13Z"
lastCommitAt: "2026-12-29T11:25:07Z"
lastReleaseAt: "2026-12-01T17:08:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 64
maintainers: ["sprytnyk"]
openGraphImageUrl: "https://opengraph.githubassets.com/3bbfae7a5e148a5243ad01d5ec821f2eee59eeb22e8a48d0c4e72db706663fb5/sprytnyk/mscoder"
---

Edit the VIN in BMW MS41, MS42 and MS43 DME files. On MS42 and MS43, you can also
copy the ISN between files of the same DME type. Handy for swapping a used DME
into your E46, E39 or E36.

> **⚠️ DISCLAIMER:** Modifying firmware carries risks, including the potential to brick your DME. **Always create a backup of your original firmware before making any modifications.** Use this tool at your own risk. I am not responsible for any damage.

Supported languages: 🇬🇧 English, 🇺🇦 Українська\
Supported platforms: Linux, macOS, Windows

MSCoder can convert a VIN to hex bytes and back. On supported MS42 and MS43
firmware versions, it can also apply an IMMO bypass patch and correct checksums.

## Features

- **VIN Replacer** (`Alt+1`): Replace VIN in MS41, MS42, and MS43 binary DME files
- **VIN Converter** (`Alt+2`): Convert between VIN string and hex bytes
- **ISN Copier** (`Alt+3`) copies the ISN (Immobilizer Sequence Number) between files
  of the same DME type, MS42 or MS43. It can also apply the IMMO bypass.
- **Checksum Corrector** (`Alt+4`): Check and correct checksums in supported files
- **About** (`Alt+5`): Application information and credits
