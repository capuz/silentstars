---
repo: "DanSheps/netbox-zabbix"
name: "netbox-zabbix"
description: "Netbox Zabbix Sync Plugin"
readmeQualityOk: true
url: "https://github.com/DanSheps/netbox-zabbix"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["netbox-plugin"]
stars: 22
forks: 1
openIssues: 3
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2022-10-19T16:03:09Z"
lastCommitAt: "2026-12-14T19:54:06Z"
lastReleaseAt: "2025-01-08T06:23:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 38
maintainers: ["DanSheps"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e6c17acfd0d5a37996ab37cfcdc115ea81f21d40b590b116833ccf4a3d9db2c/DanSheps/netbox-zabbix"
fundingLinks: ["GITHUB:https://github.com/DanSheps", "PATREON:https://patreon.com/dansheps", "CUSTOM:https://paypal.me/dansheps84?country.x=CA&locale.x=en_US"]
---

# Netbox Zabbix

A NetBox plugin providing two-way synchronization between NetBox and Zabbix.

# Requirements

* Zabbix 7.0 or later (proxy groups, `monitored_by` and SNMP `max_repetitions` are used)
* A Zabbix API token with permission to read proxies, proxy groups, templates and host groups, and to manage hosts

# Installation

1. Install the plugin within your environment (`pip install netbox-zabbix`).
2. Add `netbox_zabbix` to `PLUGINS` and run `manage.py migrate`.
3. Create a **Zabbix Server** in NetBox with the API URL and API token.
4. Optionally run `manage.py testapi` to verify NetBox can reach the API of every configured Zabbix server.

# Settings

```python
PLUGINS_CONFIG = {
    'netbox_zabbix': {
        'sync_interval': 1440,  # Minutes between scheduled two-way synchronizations
    },
}
```
