---
repo: "adamghill/dj-spry"
name: "dj-spry"
description: "A Django development server that reloads in a fraction of the time compared to stock Django runserver."
readmeQualityOk: true
url: "https://github.com/adamghill/dj-spry"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["django"]
stars: 13
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-13T18:32:15Z"
lastCommitAt: "2026-12-26T20:43:48Z"
lastReleaseAt: "2026-12-15T13:09:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 32
maintainers: ["adamghill"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e43f460442185f31f72c14963c21c55cb579aea6f9a9b1e6f9a2d817a50cac6/adamghill/dj-spry"
---

A Django development server that reloads in a fraction of the time compared to stock Django `runserver`.

[Requisite xkcd comic](https://xkcd.com/303/)

Note: this library was made with the help of AI/LLMs, although I wouldn't call it vibe-coded. In any event, if that offends your sensibilities, feel free to not use it. 😎

## How?

- Each reload is forked from a process that has already imported Django and installed libraries, only re-loading your custom project's code.
- The next server is also set up ahead (settings, apps, models, every `ready()`, a database connection) in a separate process, so most code changes only wait for the bare minimum.

```bash
uv add dj-spry
```

OR

```bash
pip install dj-spry
```

```python
# settings.py

INSTALLED_APPS = [
    "dj_spry",
    # ... your other apps
]
```

Then, instead of `python manage.py runserver`, use:

```bash
python manage.py dev  # takes the same arguments as runserver
```
