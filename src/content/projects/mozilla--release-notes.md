---
repo: "mozilla/release-notes"
name: "release-notes"
description: "Release notes and system requirements for our various Firefoxen"
readmeQualityOk: true
url: "https://github.com/mozilla/release-notes"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [52, 41]
topics: ["mozilla", "bedrock", "release-notes", "nucleus"]
stars: 28
forks: 12
openIssues: 1
closedIssues: 7
watchers: 15
contributors: 9
recentReleases: 0
createdAt: "2017-08-11T19:07:37Z"
lastCommitAt: "2026-12-18T15:06:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 96
undervaluedScore: 59
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/3179a9548c10e867ae944953013a139d064a77fdf1dfade5a1c132e3ed92ce89/mozilla/release-notes"
---

# Mozilla Release Notes

Release notes and system requirements for Mozilla products in JSON format.

## Usage

To update the data in this repo you can run a simple script which will pull the data from an instance of [Nucleus][]
and populate the JSON files in the `releases` folder. After following one of the update procedures below you can commit
and push the changes to the JSON files if you need to manually update the release notes data on the website.

### Docker

This is the recommended way to do it since it requires no steps other than having [Docker][] installed. Simply run the following commands:

```bash
./update_docker.sh
```

This will build the docker image and run it to update the local JSON files.

### Local Python

You'll need Python 3.11 or above and [virtualenv][] to run the following steps.

```bash
virtualenv -p python3 venv
source venv/bin/activate
pip install -r requirements.txt
./update_releases.py
```

[Nucleus]: https://nucleus.mozilla.org
[Docker]: https://www.docker.com/community-edition
[virtualenv]: https://virtualenv.pypa.io/en/stable/
