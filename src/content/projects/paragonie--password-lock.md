---
repo: "paragonie/password_lock"
name: "password_lock"
description: "Wraps Bcrypt-SHA2 in Authenticated Encryption"
readmeQualityOk: true
url: "https://github.com/paragonie/password_lock"
homepage: "https://paragonie.com/projects"
language: "PHP"
languages: ["PHP"]
languagePcts: [86]
stars: 193
forks: 32
openIssues: 1
closedIssues: 17
watchers: 11
contributors: 7
recentReleases: 0
createdAt: "2015-04-21T23:06:06Z"
lastCommitAt: "2026-12-17T10:25:07Z"
lastReleaseAt: "2024-05-08T17:09:17Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 97
undervaluedScore: 25
maintainers: ["paragonie-security"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ee8fbb9c456aaf9dd09cef86405c3a1b039fa4ead728bb0a5c7fbb85fbc0f27/paragonie/password_lock"
---

# Password Lock

**MIT Licensed** - feel free to use to enhance the security of any of your PHP projects

Wraps Bcrypt-SHA384 in Authenticated Encryption. Published by [Paragon Initiative Enterprises](https://paragonie.com). Check out our other [open source projects](https://paragonie.com/projects) too.

Depends on [defuse/php-encryption](https://github.com/defuse/php-encryption) for authenticated symmetric-key encryption.

## How is this different than "peppering"?

Peppering strategies are usually accomplished through a keyed hash function (e.g. HMAC-SHA256) and applies to the password before it's passed to the salted hash API (i.e. bcrypt). If your pepper/HMAC key is ever compromised, you have to reset every user's password and it becomes a headache.

A hash then encrypt strategy offers **agility**; if your secret key is compromised (but, miraculously, the hashes are not), you can decrypt all of your users' hashes then re-encrypt them with a new key and they'll never suffer the inconvenience of an unscheduled password reset.
