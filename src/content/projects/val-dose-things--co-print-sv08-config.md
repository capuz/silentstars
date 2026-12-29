---
repo: "Val-dose-things/Co-Print-SV08-Config"
name: "Co-Print-SV08-Config"
description: "Co-Print SV08 Config pack"
readmeQualityOk: true
url: "https://github.com/Val-dose-things/Co-Print-SV08-Config"
language: "G-code"
languages: ["G-code"]
languagePcts: [100]
stars: 21
forks: 0
openIssues: 3
closedIssues: 6
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2024-12-19T22:40:11Z"
lastCommitAt: "2026-12-29T00:16:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 58
undervaluedScore: 31
maintainers: ["Val-dose-things"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ddc727825a84913aa58ef63794d5895200ee957b406af2389acca290b76b576/Val-dose-things/Co-Print-SV08-Config"
discussionCount: 5
---

# Co-Print-SV08-Config
Co-Print SV08 Config pack

# this will get you to a working starting point. anything else you will need to work on. please use the issues tab to let me know of any fixes that should be made. good luck. sorry for the sub-par how to. 

# !!!you must redo your PA test!!!

# replacement all your files with these. I have fix a few additional things. I suggest downloading all your files before hand. 

if you have issue with homing lower this setting 

```driver_sgthrs: 65```

use the offical wiki for more help:
https://wiki.coprint3d.com/orcaslicer
https://github.com/coprint

for going mainline:
https://github.com/Rappetor/Sovol-SV08-Mainline

if you have more then 4 you need the ecm_1.cfg from here

https://github.com/Val-dose-things/configs

#here are some modles i made to help fix issues with the stock options.

https://www.printables.com/model/1108791-sv08-coprint-mount-light

https://www.printables.com/model/1099879-coprint-sv08-bracket-upgrade

---------------------------

you should update the devices to
use /dev/serial/by-id/

Unplug the KCM usb and then run this in the ssh shell.

```ls -la /dev/serial/by-id/```
This will show the host mcu
