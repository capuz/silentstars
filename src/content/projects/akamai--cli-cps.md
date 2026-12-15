---
repo: "akamai/cli-cps"
name: "cli-cps"
description: "Provides a way to interact with the Akamai Certificate Provisioning System (CPS) via Open APIs. Provides various functionality such as viewing certificate details, generating audits, checking change statuses, and creating/modifying certificates."
readmeQualityOk: true
url: "https://github.com/akamai/cli-cps"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["cps", "certificate", "akamai-cli", "devexp-cli", "devexp", "cli"]
stars: 12
forks: 16
openIssues: 6
closedIssues: 28
watchers: 24
contributors: 25
recentReleases: 0
createdAt: "2018-04-23T17:54:52Z"
lastCommitAt: "2026-12-15T09:56:41Z"
lastReleaseAt: "2018-11-27T20:36:23Z"
status: "watched"
tags: ["hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 70
undervaluedScore: 47
maintainers: ["SVcheburator", "jbilskiAkam", "mgwoj"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e6db06087d5ee1c4f876206844c6c01923124b6f4434cef96d6d5c1b9819b11/akamai/cli-cps"
---

# cli-cps
Provides a way to interact with the Akamai Certificate Provisioning System (CPS) via Open APIs. Provides various functionality such as viewing certificate details, generating audits, checking/acknowledging change statuses, creating/modifying certificates, and working with third party certificates.

## Local Install
* Python 3.11+
* pip install edgegrid-python

### Credentials
In order to use this module, you need to:
* Set up your credential files as described in the [authorization](https://developer.akamai.com/introduction/Prov_Creds.html) and [credentials](https://developer.akamai.com/introduction/Conf_Client.html) sections of the getting started guide on developer.akamai.com.  
* When working through this process you need to give your API credential the "CPS" and "Contracts-API_Contracts" Grant.
* By default it uses "default" section from .edgerc file.
* To use different section from your .edgerc file pass `--section <name>`. E.g. for `cps` section pass `--section cps`.

```
[cps]
client_secret = [CLIENT_SECRET]
host = [HOST]
access_token = [ACCESS_TOKEN_HERE]
client_token = [CLIENT_TOKEN_HERE]
```
