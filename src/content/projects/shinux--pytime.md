---
repo: "shinux/PyTime"
name: "PyTime"
description: "PyTime is an easy-use Python module which aims to operate date/time/datetime by string."
readmeQualityOk: true
url: "https://github.com/shinux/PyTime"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["datetime", "pytime", "python", "date-time"]
stars: 155
forks: 27
openIssues: 0
closedIssues: 6
watchers: 7
contributors: 7
recentReleases: 0
createdAt: "2015-04-10T11:53:14Z"
lastCommitAt: "2026-12-14T09:55:12Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 100
undervaluedScore: 27
maintainers: ["shinux", "Beehtrix"]
openGraphImageUrl: "https://opengraph.githubassets.com/e720735ece46c22ab93496f43e667b0546622ae89babc40041f78868898ed60a/shinux/PyTime"
---

# PyTime

PyTime is an easy-use Python module which aims to operate date/time/datetime by string.

PyTime allows you using nonregular datetime string to generate and calculate datetime at most situation.

It Also provides you some simple useful methods for getting datetime you want.

## Install
```python
pip install pytime
```
## Sample Usage

Calculate `datetime` all by string, accept unit for short or overall length, support out of order or in capital unit:
```python
>>>from pytime import pytime
>>>
>>>pytime.before('2015.5.17', '2years 3mon 23week 3d 2hr')     # 2years 3months 23weeks 3days 2hours before 2015.5.17
datetime.datetime(2012, 9, 5, 22, 0)
>>>
>>>pytime.after(pytime.tomorrow('15.5.17'), '23month3dy29minu')   # 23months 3days 29minutes after 2015-5-17's next day
datetime.datetime(2017, 4, 21, 0, 29)
```
