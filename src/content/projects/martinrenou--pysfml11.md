---
repo: "martinRenou/pysfml11"
name: "pysfml11"
description: "Python binding for the SFML library, using pybind11"
readmeQualityOk: true
url: "https://github.com/martinRenou/pysfml11"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [64, 36]
topics: ["python", "sfml", "python-binding"]
stars: 14
forks: 1
openIssues: 5
closedIssues: 3
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2020-02-08T07:47:53Z"
lastCommitAt: "2026-12-29T11:58:22Z"
lastReleaseAt: "2020-02-09T09:13:29Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 85
undervaluedScore: 28
maintainers: ["martinRenou"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f85722b8dba0a9e1236abc6c07980242d1655bfade17617dc8d4b7b969ce7fa/martinRenou/pysfml11"
---

# pysfml11

A Python binding for the [SFML](https://www.sfml-dev.org) library, based on [pybind11](https://github.com/pybind/pybind11).

## Installation

This requires SFML 3 on your machine, a C++17 compiler and Python >= 3.9. SFML is available on conda-forge:

```bash
conda install -c conda-forge "sfml=3" pybind11
```

Then:

```bash
git clone https://github.com/martinRenou/pysfml11
cd pysfml11
pip install .
```

## Usage

```python
import pysfml11 as sf

width = 800
height = 600

# Create your window
window = sf.RenderWindow(sf.VideoMode((width, height)), 'My awesome SFML application!')

clock = sf.Clock()

rectangle = sf.RectangleShape((200, 300))
rectangle.fill_color = sf.Color.Blue
rectangle.position = (width / 2, height / 2)

# Simple rendering loop: poll events/clear/draw/display
while window.is_open():
    while event := window.poll_event():
        if isinstance(event, sf.Event.Closed):
            window.close()
        # Do something with the event (mouse event/keyboard event/resize event...)

    window.clear(sf.Color.White)

    rectangle.rotation = sf.degrees(clock.elapsed_time.as_seconds() * 40)

    window.draw(rectangle)

    window.display()
```
