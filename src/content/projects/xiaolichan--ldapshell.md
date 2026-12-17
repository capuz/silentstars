---
repo: "XiaoliChan/LDAPShell"
name: "LDAPShell"
description: "A wrapper of ldap_shell.py module which in ntlmrelayx"
readmeQualityOk: true
url: "https://github.com/XiaoliChan/LDAPShell"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 61
forks: 6
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2022-09-22T16:03:13Z"
lastCommitAt: "2026-12-17T10:24:09Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 25
maintainers: ["T1erno", "XiaoliChan"]
openGraphImageUrl: "https://opengraph.githubassets.com/21cbbde8394b53f3c936a46f142032093d27a5888393dbfccf71c3872cc4c1fd/XiaoliChan/LDAPShell"
---

# LDAPShell
A wrapper of ldap_shell.py module which in ntlmrelayx.

## Table of content
* [Overview](#Overview)
* [Installation](#Installation)
* [Menu](#Menu)
* [Screenshots](#Screenshots)
* [References](#References)

### Overview
LDAP cli from ntlmrelayx, use to break active directory remotely.

### Installation
Using `uv` (recommended):
```bash
uv tool install git+https://github.com/XiaoliChan/LDAPShell
```

Using `pipx`:
```bash
pipx install git+https://github.com/XiaoliChan/LDAPShell
```

### Menu
- add_computer
- rename_computer
- add_user
- add_user_to_group
- change_password
- clear_rbcd
- disable_account
- enable_account
- dump
- search
- get_user_groups
- get_group_users
- get_laps_password
- grant_control
- set_dontreqpreauth
- set_rbcd
- start_tls
- write_gpo_dacl

### Screenshots
- Login into ldap  

- Switch to TLS  

- Add computer account and check if it exists  

### References
- [impacket](https://github.com/SecureAuthCorp/impacket)
