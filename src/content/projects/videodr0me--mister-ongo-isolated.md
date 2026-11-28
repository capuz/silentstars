---
repo: "Videodr0me/MiSTer_Ongo_Isolated"
name: "MiSTer_Ongo_Isolated"
description: "Arcade-only Ongo database adapter for MiSTer: separate _Ongo folder, shared ROM folders, normal Update All."
readmeQualityOk: true
url: "https://github.com/Videodr0me/MiSTer_Ongo_Isolated"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-22T00:34:07Z"
lastCommitAt: "2026-11-28T12:06:53Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 59
undervaluedScore: 3
maintainers: ["Videodr0me"]
openGraphImageUrl: "https://opengraph.githubassets.com/843a9737a7eb924269473980dff7aca634714948d6da884ecc05c028913143b8/Videodr0me/MiSTer_Ongo_Isolated"
---

# Ongo arcade cores in a separate folder

An arcade-only adapter for [Ongo's MiSTer collection](https://github.com/OngoGablogian/MiSTer_Ongo).
It keeps Ongo's arcade cores and launchers in a separate `_Ongo` folder on the MiSTer's storage.
Start **Update All normally**. Its Downloader installs the adapted catalog with normal file tracking and cleanup.

## Install

Copy [downloader_ongo_isolated.ini](https://raw.githubusercontent.com/Videodr0me/MiSTer_Ongo_Isolated/db/downloader_ongo_isolated.ini)
to the root of the MiSTer SD card, alongside `downloader.ini`. Alternatively add:

```ini
[Videodr0me/MiSTer_Ongo_Isolated]
db_url = https://raw.githubusercontent.com/Videodr0me/MiSTer_Ongo_Isolated/db/db.json.zip
description = Ongo arcade cores in _Ongo
```

Keep the normal distributions and **Arcade ROMs Database** enabled. Enable this adapter instead of Ongo's original database;
using both would install a second set of Ongo launchers in the regular `_Arcade` folder.
If the original database was previously installed, review its tracked files before uninstalling it; this adapter does not migrate or delete that installation.
