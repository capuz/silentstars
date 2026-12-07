---
repo: "wheelgap/wheelgap"
name: "wheelgap"
description: "Stop Python dependencies from running their own build code at install: find the packages with no wheel for your platforms (ARM, Alpine, Windows ARM, 3.14t), and the uv or pip settings that refuse every other build."
readmeQualityOk: true
url: "https://github.com/wheelgap/wheelgap"
homepage: "https://wheelgap.github.io/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["alpine", "arm64", "cli", "docker", "free-threading", "packaging", "pypi", "python", "uv", "wheels"]
stars: 13
forks: 87
openIssues: 29
closedIssues: 382
watchers: 0
contributors: 85
recentReleases: 10
createdAt: "2026-11-08T17:41:55Z"
lastCommitAt: "2026-12-07T13:59:33Z"
lastReleaseAt: "2026-11-09T16:33:09Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "funded", "release_machine", "fork_magnet"]
healthScore: 98
undervaluedScore: 72
maintainers: ["patrickballard", "Aadithya-kl", "AdityaSreevatsaK"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1450513413/f7e59d5b-2766-43c0-b15b-564b1d00dcc7"
fundingLinks: ["GITHUB:https://github.com/patrickballard"]
discussionCount: 8
---

**Stop your Python dependencies from running their own build code when you install them.**

When a package has no prebuilt wheel for your platform, pip and uv build it from source: that runs the package's `setup.py` or build backend on your machine, slows your Docker builds, and can fail on slim and Alpine images without a compiler. Point wheelgap at your lockfile and the platforms you ship to (ARM servers, Alpine images, Windows on ARM, Python 3.15, free-threaded 3.14t) and it tells you which packages will build. `wheelgap lockdown` then prints the uv or pip settings that refuse every build except the ones you can't avoid yet:

```console
$ uvx wheelgap@latest lockdown uv.lock -p 3.13 -t linux-x86_64,linux-aarch64,macos-arm64,win-amd64
2 packages build from source when installed, running their own build code:
  forbiddenfruit 0.1.4   builds on every target → allowed below
  strict-no-cover 0.1.1  built from its git source → allowed below

To stop every other package from building, add these keys to the [tool.uv] table in pyproject.toml (start the table if there isn't one):

  no-build = true
  no-binary-package = ["forbiddenfruit", "strict-no-cover"]
...
```
