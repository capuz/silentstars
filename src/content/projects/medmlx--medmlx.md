---
repo: "MedMLX/medmlx"
name: "medmlx"
description: "Python API, CLI and MCP server for native medical imaging models on Apple Silicon"
readmeQualityOk: true
url: "https://github.com/MedMLX/medmlx"
homepage: "https://medmlx.org"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["apple-silicon", "cli", "mcp", "medical-imaging", "mlx"]
stars: 31
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-31T18:32:30Z"
lastCommitAt: "2026-12-15T16:57:12Z"
lastReleaseAt: "2026-11-10T23:23:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 44
maintainers: ["sandovaljoseph", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1441147536/968f1103-dc06-4be4-aa01-a940c2852c62"
discussionCount: 0
---

# MedMLX

Run medical imaging models on Apple Silicon with Python, the command line or an MCP client.

[Browse models](https://medmlx.org/models/) · [MCP guide](https://medmlx.org/mcp/) · [Python API](https://medmlx.org/python/) · [Paper](https://www.medrxiv.org/content/10.64898/2026.10.28.26366762v1)

## Install

Use [uv](https://docs.astral.sh/uv/) to install MedMLX with Python 3.13. Inference runs on Metal.

```sh
uv tool install --python 3.13 "medmlx[all,mcp]"
```

## Segment a sample CT

```sh
work=$(mktemp -d "$HOME/medmlx-work.XXXXXX") && cd "$work" && pwd &&
curl -fL -o ct.nii.gz https://raw.githubusercontent.com/wasserth/TotalSegmentator/d89e47f73d24f5fba732a715aeb6fdc0ae34526b/tests/reference_files/example_ct_sm.nii.gz &&
medmlx describe mlx-segment-ct
medmlx check mlx-segment-ct image_path=ct.nii.gz output_dir=segment-ct
medmlx run mlx-segment-ct image_path=ct.nii.gz output_dir=segment-ct
```

The first run downloads the `MedMLX/vista3d-ct-mlx` weights and writes the mask to
`segment-ct/mask.nii.gz`. Later runs reuse the cached weights.
