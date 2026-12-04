---
repo: "ietf-tools/guides"
name: "guides"
description: "A small django project to help match IETF guide program guides to participants"
readmeQualityOk: true
url: "https://github.com/ietf-tools/guides"
language: "Python"
languages: ["Python"]
languagePcts: [76]
topics: ["django", "python", "ietf", "guide"]
stars: 6
forks: 13
openIssues: 11
closedIssues: 13
watchers: 3
contributors: 7
recentReleases: 0
createdAt: "2019-02-05T17:20:59Z"
lastCommitAt: "2026-12-04T19:56:21Z"
lastReleaseAt: "2020-11-10T16:15:14Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 68
undervaluedScore: 50
maintainers: ["rjsparks", "jennifer-richards"]
openGraphImageUrl: "https://opengraph.githubassets.com/06e013f33d09158dc866f3ab4874adc467267420d7cbe54ff7015b7370f08e98/ietf-tools/guides"
---

##### A small django project to help match IETF guide program guides to participants
    

- [Setup for a development environment](#setup-for-a-development-environment)
- [Running a prebuilt image under docker](#running-a-prebuilt-image-under-docker)
- [Dummy Data](#dummy-data)
- [Contributing](https://github.com/ietf-tools/.github/blob/main/CONTRIBUTING.md)

---

### Setup for a development environment
* check out a working copy
* create and activate a python3 virtualenv
  ```bash
  virtualenv --python=python 3 .
  . bin/activate
  pip install -r requirements.txt
  ```
* set up a database and a user that has all privileges with it.
* create ietf_guides/settings/local.py and add values for
  - `SECRET_KEY`   (this is the usual django SECRET_KEY)
  - `HASHSALT`     (some short string - see [guides/utils.py](https://github.com/ietf-tools/guides/blob/HEAD/guides/utils.py) for how this is used)
  - `DEFAULT_FROM_EMAIL`
  - `DATABASES`    (a dict matching the database you set up above)

Some possible DATABASE dicts:
