---
repo: "kavigupta/urbanstats"
name: "urbanstats"
description: "A website for viewing statistics of various areas in the United States."
readmeQualityOk: true
url: "https://github.com/kavigupta/urbanstats"
homepage: "https://urbanstats.org/"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [50, 49]
stars: 27
forks: 5
openIssues: 76
closedIssues: 561
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2021-09-12T00:21:37Z"
lastCommitAt: "2026-12-19T16:45:24Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 96
undervaluedScore: 64
maintainers: ["lukebrody", "kavigupta"]
openGraphImageUrl: "https://opengraph.githubassets.com/92fe47a1d78bddd0de1eb22c4d234e857252a4b95874d0bf34ed0ae530a81a95/kavigupta/urbanstats"
---

# urbanstats

A tool for viewing statistics of various areas in the United States.

Currently lives at [urbanstats.org](https://urbanstats.org/).

# Build instructions

Install

```
sudo apt-get install libhdf5-serial-dev netcdf-bin libnetcdf-dev
```

Install `direnv`, and add it to your shell. https://direnv.net

Install `virtualenv`, https://virtualenv.pypa.io/en/latest/installation.html

Create a `virtualenv` for urbanstats:

```
cd urbanstats
virtualenv venv -p 3.10
```

If you get an error like `RuntimeError: failed to find interpreter for Builtin discover of python_spec='3.10'`, you may need to [install python3.10 first](https://gist.github.com/rutcreate/c0041e842f858ceb455b748809763ddb). Don't link it over your system version of python, `virtualenv` will pick it up once your run `apt install python3.10...`.

Create a `direnv` that uses the `virtualenv`

```
echo "source venv/bin/activate" > .envrc
direnv allow .
```

Install Python requirements (This has been tested on Python 3.10):

```
pip install -r requirements.txt
pip install -r requirements_torch.txt
```

You will want to clone the site repository to some location, using a shallow clone
