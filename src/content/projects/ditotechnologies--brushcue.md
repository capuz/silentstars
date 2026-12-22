---
repo: "ditotechnologies/brushcue"
name: "brushcue"
description: "A Python API for media creation and editing."
readmeQualityOk: true
url: "https://github.com/ditotechnologies/brushcue"
homepage: "http://brushcue.com/docs/py"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["image-processing", "python", "creative-coding", "gpu", "cross-platform", "graphics"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-04-12T18:31:26Z"
lastCommitAt: "2026-12-22T20:12:29Z"
lastReleaseAt: "2026-09-14T03:50:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 53
maintainers: ["anthonydito"]
openGraphImageUrl: "https://opengraph.githubassets.com/abbc4defa77dd858eba34dad7b9f4068a50ac7d2d5272205608649215226d5ee/ditotechnologies/brushcue"
---

# BrushCue

 

BrushCue is a GPU-accelerated image editing library for Python. Every operation is a composable graph node — adjust color and tone, apply filters and blurs, composite images with a full set of blend modes, transform and crop, run ML-powered segmentation, or write custom GPU shaders. Chain nodes together and call `.execute()` once to run the whole pipeline.

### Examples of things you can make

## Install

```bash
pip install brushcue
```

## Documentation

The full documentation is available [here](https://www.brushcue.com/docs/py).

## Quickstart

```python
import brushcue

ctx = brushcue.Context()

image = brushcue.Composition.load("photo.png")
grayscale = image.grayscale()

composition = grayscale.execute(ctx)
output_bytes = composition.to_image_bytes(ctx)

with open("output.png", "wb") as f:
    f.write(output_bytes)
```

## Examples

The following [BrushCue tools](https://www.brushcue.com/tools) have Python examples. Browse the notebooks in [`examples/`](https://github.com/ditotechnologies/brushcue/blob/HEAD/examples/) or open the rendered examples below to learn how to use the API. Each entry links to its Python example and to the tool on the web.
