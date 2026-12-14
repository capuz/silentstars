---
repo: "usecallmanagernz/daemons"
name: "daemons"
description: "Security services for phones."
readmeQualityOk: true
url: "https://github.com/usecallmanagernz/daemons"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 5
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-06-22T02:32:20Z"
lastCommitAt: "2026-12-14T09:54:16Z"
lastReleaseAt: "2022-07-05T01:12:25Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded"]
healthScore: 65
undervaluedScore: 50
maintainers: ["gareth-palmer"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/379119474/113e1e2c-b9cf-4ae1-90cd-32d5a8bede43"
fundingLinks: ["GITHUB:https://github.com/usecallmanagernz"]
---

# Security Daemons 

Services and clients that do security services for phones

* `tvsd` - Server that responds to TVS requests. 
* `tvsctl` - Mange the certificate database used by `tvsd`.
* `tvsc` - Client that can send TVS requests. 
* `capfd` - Server that responds to CAPF requests.
* `capfctl` - Manage the device database used by `capfd`
* `capfc` - Client that can send CAPF requests.

See [Trust Verification](https://usecallmanager.nz/trust-verification.html) and
[Certificate Enrollment](https://usecallmanager.nz/certificate-enrollment.html)
for example usage.

## Requirements

The following non-standard Python modules are required: `crytography`.

You can use the packages provided by your OS distribution or run
`sudo pip3 install -r requirements.txt` to satisfy those dependancies.

## TVS Installation

The following commands are for Ubuntu, you may need to adjust some
them for a different distributions.

### Create User, Paths and Install Programs

```
sudo useradd tvs -d /var/lib/tvs -s /usr/sbin/nologin
sudo mkdir -p /var/lib/tvs
sudo chown tvs:tvs /var/lib/tvs
sudo cp tvsctl tvsc /usr/local/bin
sudo cp tvsd /usr/local/sbin
```
