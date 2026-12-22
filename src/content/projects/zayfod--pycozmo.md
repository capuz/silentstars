---
repo: "zayfod/pycozmo"
name: "pycozmo"
description: "A pure-Python communication library, alternative SDK, and application for the Cozmo robot."
readmeQualityOk: true
url: "https://github.com/zayfod/pycozmo"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["anki", "cozmo", "robot", "robotics", "cozmo-sdk", "ddl", "digitial-dream-labs", "anki-cozmo"]
stars: 252
forks: 92
openIssues: 7
closedIssues: 42
watchers: 28
contributors: 11
recentReleases: 2
createdAt: "2019-08-14T02:21:42Z"
lastCommitAt: "2026-12-22T20:20:58Z"
lastReleaseAt: "2026-12-21T23:13:39Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero", "funded"]
healthScore: 93
undervaluedScore: 43
maintainers: ["zayfod", "MarkDrei"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/202257498/82100880-d33f-11e9-8df9-1d420be761a3"
fundingLinks: ["GITHUB:https://github.com/zayfod"]
discussionCount: 13
---

PyCozmo
=======

`PyCozmo` is a pure-Python communication library, alternative SDK, and application for the
[Cozmo robot](https://www.digitaldreamlabs.com/pages/cozmo) . It allows controlling a Cozmo robot directly, without
having to go through a mobile device, running the Cozmo app.

The library is loosely based on the [Anki Cozmo Python SDK](https://github.com/anki/cozmo-python-sdk) and the
[cozmoclad](https://pypi.org/project/cozmoclad/) ("C-Like Abstract Data") library.

This project is a tool for exploring the hardware and software of the Digital Dream Labs (originally Anki) Cozmo robot.
It is unstable and heavily under development.

Usage
-----

Basic:

```python
import time
import pycozmo

with pycozmo.connect() as cli:
    cli.set_head_angle(angle=0.6)
    time.sleep(1)
```

Advanced:

```python
import pycozmo

cli = pycozmo.Client()
cli.start()
cli.connect()
cli.wait_for_robot()

cli.drive_wheels(lwheel_speed=50.0, rwheel_speed=50.0, duration=2.0)

cli.disconnect()
cli.stop()
```

Documentation
-------------

[https://pycozmo.readthedocs.io/](https://pycozmo.readthedocs.io/)

Robot Support
-------------
