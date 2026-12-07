---
repo: "sino87/ProcessLasso-NoNag"
name: "ProcessLasso-NoNag"
description: "Remove Process Lasso purchase reminders/splash screen"
readmeQualityOk: true
url: "https://github.com/sino87/ProcessLasso-NoNag"
language: "PowerShell"
languages: ["PowerShell", "Python", "C++"]
languagePcts: [44, 32, 21]
topics: ["processlasso", "windows", "windows-10", "windows-11"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-09-19T12:24:22Z"
lastCommitAt: "2026-12-07T10:30:56Z"
lastReleaseAt: "2026-11-03T08:32:14Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 44
maintainers: ["sino87", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/24d93cc6befa1433682d32a4c53b92d2e540b333b668622ddd09dc57ac161932/sino87/ProcessLasso-NoNag"
discussionCount: 0
---

# Process Lasso NoNag

Remove Process Lasso purchase reminders.

Requires x64 Process Lasso and Windows PowerShell 5.1.

| Check | Last checked version |
|---|---|
| Automated Compatibility Check | Process Lasso 19.1.0.46 x64 |
| Manual Check | Process Lasso 19.2.0.40 x64 |

## Usage

1. Extract the [Release ZIP](https://github.com/sino87/ProcessLasso-NoNag/releases) and double-click `Start.cmd`.
2. Check the installation folder, then select **Enable** or **Disable**.
3. Confirm the operation and accept the administrator prompt.
4. Press Enter in the result window to return to the menu.

Enable installs `version.dll`; Disable removes it. If the GUI was running, the tool closes and restarts it. Save pending changes first.

## Notes

- Patches from v0.1.1 and earlier are restored automatically using the matching `ProcessLasso-Original.exe`. Keep this backup until migration finishes.
- Unknown DLLs, modified executables and unrecognized backups are refused.
- Do not update Process Lasso during an operation.

Independent of Bitsum.

See [Technical details](https://github.com/sino87/ProcessLasso-NoNag/blob/HEAD/docs/TECHNICAL.md) for behavior and compatibility checks.
