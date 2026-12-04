---
repo: "casdr/mak-tool"
name: "mak-tool"
description: "Tool to check remaining MAK activations"
readmeQualityOk: true
url: "https://github.com/casdr/mak-tool"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["microsoft", "mak", "nagios", "monitoring", "activations"]
stars: 16
forks: 5
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2017-01-05T08:17:08Z"
lastCommitAt: "2026-12-04T20:26:06Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 41
maintainers: ["casdr"]
openGraphImageUrl: "https://opengraph.githubassets.com/e378d168138b970f8bd22635d336a20f6cb74343f690026eb7500f20988dd047/casdr/mak-tool"
---

# Remaining MAK Tool

## Description

Microsoft has made the Volume Activation Management Tool to check license usage. For MAK (Multiple Activation Keys) you can view how many activations are remaining. Since we didn't want to start the tool every morning, I started debugging the application and made this thingy.

## Dependencies

This tool requires Python 3.9+, lxml and requests:

```
$ pip install -r requirements.txt
```

## Usage

Standalone tool:
```$ python3 mak.py product_key_id```

Nagios check:
```$ python3 check_mak.py product_key_id warning_limit critical_limit```

The Nagios check also outputs performance data (`activations=<n>;<warn>;<crit>;0`).

## TLS verification

The activation service uses a certificate issued by the *Microsoft Root Certificate Authority 2011*, which is not part of the public CA bundles, so certificate verification is disabled by default. To enable it, save that root certificate as a PEM file and point `MAK_CA_BUNDLE` at it:

```
$ MAK_CA_BUNDLE=/path/to/microsoft-root-2011.pem python3 mak.py product_key_id
```
