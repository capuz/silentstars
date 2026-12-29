---
repo: "Bubblyx86/MHXX-events-on-MHGU-Recomp"
name: "MHXX-events-on-MHGU-Recomp"
description: "MHXX events & collabs fully restored from MHXX datas to MHGU, all DUMMY are renammed and the textures & 3d models also present."
readmeQualityOk: true
url: "https://github.com/Bubblyx86/MHXX-events-on-MHGU-Recomp"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-15T19:42:13Z"
lastCommitAt: "2026-12-29T14:35:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 56
undervaluedScore: 5
maintainers: ["Bubblyx86"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1459176527/36371b5e-b154-4ac3-9a2d-9a270ccdc70f"
---

## MHXX Event Restoration

Restores 15 MHXX-exclusive event quests and their associated equipment in
MHGURecomp. **2.0.0-rc.1 uses normal mod-folder installation.**

For platform-specific steps, see [Installation](https://github.com/Bubblyx86/MHXX-events-on-MHGU-Recomp/blob/HEAD/docs/INSTALLATION.md).
For release validation, see [Testing](https://github.com/Bubblyx86/MHXX-events-on-MHGU-Recomp/blob/HEAD/docs/TESTING.md).

### Installation

1. Close MHGURecomp.
2. Extract the release ZIP into the folder containing `mhgurecomp.exe`.
3. Check that the files are under `mods/mhxx-usj-restoration/romfs/nativeNX/`.
4. Enable **MHXX Event Restoration** in **F1 > Mods**, save and restart if needed.

No installer, save selection or manual quest injection is required. Existing
1.x mod files use the same folder, so replace those files when extracting.
Remove separately renamed copies to avoid loading two versions. GitHub's
**Source code** ZIP wraps the repository in a folder: copy its `mods` folder
into the game directory instead of copying that wrapper folder.
