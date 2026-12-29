---
repo: "netinvent/el_scripts"
name: "el_scripts"
description: "Linux Security hardening & tuning Scripts for Enterprise Linux Redhat (RHEL) / Clones (AlmaLinux, RockyLinux) / Debian"
readmeQualityOk: true
url: "https://github.com/netinvent/el_scripts"
language: "Shell"
languages: ["Shell"]
languagePcts: [95]
topics: ["hardening", "kickstart", "scap", "security", "almalinux", "debian", "rhel", "rockylinux", "openscap"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-03-05T13:25:43Z"
lastCommitAt: "2026-12-29T17:05:28Z"
lastReleaseAt: "2026-07-07T13:31:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 70
maintainers: ["deajan", "vitorfulgencio"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8b3a79510d50271e3b32b5f821e61c60db7666291603b46e9953ad227c3bdfe/netinvent/el_scripts"
---

## Enterprise Linux configuration collection

This script collection is designed to work on:
- Redhat / AlmaLinux / RockyLinux / CentOS and other EL8, EL9 or EL10 clones
- Debian 12 & 13
- Minimal ubuntu support

### Enterprise Linux configurator script

The script allows to configure an existing Enterprise Linux in order to be compliant with OpenSCAP security profiles like ANSSI BP-028, configure various security enhancements and optional improved settings.  
The script is already included in the kickstart file for Redhat systems.  On Debian, it must be run manually.

To configure an existing setup, you can download the main script with
```
curl -OL https://raw.githubusercontent.com/netinvent/el_scripts/main/el_configurator.sh
```
You should review the configuration directives in the script, or override them, than launch the script with `bash el_configurator.sh`

As a quick one liner, you can also run with
>**Warning**
>
>Danger Will Robinson - This one liner executes code you should download and review first unless you trust this repo, your dns and any intermediate proxy
```sh
curl -sSfL https://raw.githubusercontent.com/netinvent/el_scripts/main/el_configurator.sh | bash -
```
