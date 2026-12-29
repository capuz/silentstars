---
repo: "noahgift/advanced-testing-techniques"
name: "advanced-testing-techniques"
description: "This is a repo for doing advanced testing"
readmeQualityOk: true
url: "https://github.com/noahgift/advanced-testing-techniques"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["github-actions", "python", "testing"]
stars: 7
forks: 19
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2020-12-11T15:11:06Z"
lastCommitAt: "2026-12-29T17:47:39Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 70
undervaluedScore: 41
maintainers: ["noahgift"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ca54abc6358df9dbabd5e684020890fad7dc081fb1e92d582c5f6d266368822/noahgift/advanced-testing-techniques"
---

Just Python 3.8

Python 3.6-3.8 + PyPi

Ubuntu + OS X Python 3.6-3.8 + PyPi

Code Climate Maintability

Code Climate Test Coverage

AWS Code Build

# advanced-testing-techniques
This is a repo for doing advanced testing

## Setup Project

1. Create and source virtualenv

```bash
virtualenv ~/.advanced-testing
source ~/.advanced-testing/bin/activate
```

2. Create scaffold

```bash
touch Makefile && touch test_hello.py && touch hello.py. && requirements.txt
```

3.  Populate `Makefile`

```bash
install:
	pip install --upgrade pip &&\
		pip install -r requirements.txt

test:
	python -m pytest -vv --cov=hello --cov=hellocli test_hello.py

lint:
	pylint --disable=R,C hello.py hellocli.py

all: install lint test
```

### How to debug

* Print
* pdb
* testing

### How to do more things with Github Actions

* [Github Actions Docs](https://docs.github.com/en/free-pro-team@latest/actions/guides/building-and-testing-python#specifying-a-python-version)
