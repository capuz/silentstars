---
repo: "DanCardin/cappa"
name: "cappa"
description: "Declarative CLI argument parser"
readmeQualityOk: true
url: "https://github.com/DanCardin/cappa"
homepage: "https://cappa.readthedocs.io/en/latest/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 212
forks: 15
openIssues: 0
closedIssues: 90
watchers: 6
contributors: 15
recentReleases: 0
createdAt: "2023-09-12T00:45:34Z"
lastCommitAt: "2026-12-11T19:59:34Z"
lastReleaseAt: "2023-10-18T01:19:52Z"
status: "thriving"
tags: ["solo_builder", "funded", "community_hub"]
healthScore: 93
undervaluedScore: 40
maintainers: ["DanCardin", "mayankdhingra02", "ppentchev"]
openGraphImageUrl: "https://opengraph.githubassets.com/1818b202d73eca96f97513f197fdffb98be383bcb4d43195a72f8ce47bb6c54f/DanCardin/cappa"
fundingLinks: ["GITHUB:https://github.com/DanCardin"]
discussionCount: 23
---

# Cappa

- [Full Documentation](https://cappa.readthedocs.io/en/latest/)
- [Comparison vs click/typer/argparse/etc](https://cappa.readthedocs.io/en/latest/comparison.html)
- [Annotations Inference Docs](https://cappa.readthedocs.io/en/latest/annotation.html)
- ["invoke" API Docs](https://cappa.readthedocs.io/en/latest/invoke.html)
- [Class Compatibility (dataclasses/pydantic/etc)](https://cappa.readthedocs.io/en/latest/class_compatibility.html)

Cappa is a declarative command line parsing library, which uses runtime type inspection
to infer (default) CLI argument behavior, and provide automatic [help text](https://cappa.readthedocs.io/en/latest/help.html)
generation and dynamic completion generation.

It supports two different modes of execution:

* `parse`: Argparse-like parsing of the arguments into an output structure
* [invoke](https://cappa.readthedocs.io/en/latest/invoke.html): Click-like calling
  of functions based on the selected subcommand

  It also provides a [dependency injection system](https://cappa.readthedocs.io/en/latest/invoke.html#Invoke-Dependencies)
  for providing non-argument resources to the invoked commands.
