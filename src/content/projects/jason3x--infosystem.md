---
repo: "Jason3x/InfoSystem"
name: "InfoSystem"
description: "This script is used to :      Know the panel of your console,     The total, used and free memory,     The total, used and free size of each inserted sd     The version of the installed arkos"
readmeQualityOk: true
url: "https://github.com/Jason3x/InfoSystem"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 39
forks: 2
openIssues: 0
closedIssues: 1
watchers: 3
contributors: 2
recentReleases: 1
createdAt: "2025-08-26T10:36:52Z"
lastCommitAt: "2026-12-22T20:11:23Z"
lastReleaseAt: "2026-12-22T20:13:08Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 32
maintainers: ["Jason3x"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8fb75f70a01315959c14424ef171074086b5c2e06d57856ebe4731e914e7873/Jason3x/InfoSystem"
---

#!/bin/bash
#--------------------------------------------------#
# InfoSystem v3.0 - R36S / clones - ArkOS, dArkOS  #
# by Jason & lcdyk                                 #
#                                                  #
# InfoSystem.sh          : on-screen info          #
# InfoSystem.sh --panel  : panel info in SSH       #
# InfoSystem.sh --report : full panel report (SSH) #
#--------------------------------------------------#

APP_NAME="R36S System Info v3.0 by Jason & lcdyk"
CURR_TTY="/dev/tty1"
DT="${DT_BASE:-/sys/firmware/devicetree/base}"
[ -d "$DT" ] || DT="/proc/device-tree"
FDT="${FDT_FILE:-/sys/firmware/fdt}"
SELF_DIR="$(cd "$(dirname "$0")" && pwd)"
REPORT_FILE="$SELF_DIR/InfoSystem_panel_report.txt"
