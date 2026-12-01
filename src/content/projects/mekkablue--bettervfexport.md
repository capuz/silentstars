---
repo: "mekkablue/BetterVFExport"
name: "BetterVFExport"
description: "Exports VFs from Glyphs 3 with better control for STAT and fvar tables"
readmeQualityOk: true
url: "https://github.com/mekkablue/BetterVFExport"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 7
forks: 2
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-07-31T23:49:00Z"
lastCommitAt: "2026-12-01T11:57:56Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 83
undervaluedScore: 52
maintainers: ["mekkablue", "claude", "schriftgestalt"]
openGraphImageUrl: "https://opengraph.githubassets.com/19e915a97730944524eb1deed6a545b5380c184a7025cbaef9276c462e1dd0c5/mekkablue/BetterVFExport"
---

# Better VF Export

Plug-in for Glyphs 3 and 4. Changes the variable font export so that you have better control over `STAT` and `fvar` table entries.

## Define Axis Values in a VF Setting

The plug-in expects a VF Setting with (optional) Axis Values in your exports.

1. In *Font Info > Exports,* add a *Variable Font Setting* through the plus menu at the bottom. (Or create a setting with the mekkablue script *OTVAR Maker.*)
2. Select the *Variable Font Setting* and add custom parameters called `Axis Values` for each axis you want in the `STAT` table. Usually you want all the axes defined in *Font Info > Font* plus the Italic axis.
3. The value of each *Axis Values* parameter starts with the axis tag, e.g., `opsz`, `wdth`, `wght`, `ital` followed by a semicolon.
4. For each axis, add all discrete axis values in a comma-separated list of `value=name` entries, for example: `opsz; 6=Caption, 12=Text, 48=Display`.
5. After an elidable entry, add an asterisk `*`. For example: `wdth; 75=Condensed, 100=Normal*, 125=Expanded`.
6. Connect style-linked values with `>`. For example: `ital; 0>1=Roman*`. If you have style-linked values, you do not need to repeat the respective discrete values.
