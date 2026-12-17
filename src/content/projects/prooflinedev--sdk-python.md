---
repo: "prooflinedev/sdk-python"
name: "sdk-python"
description: "Read and request Proofline pull request reviews from Python with typed synchronous and asynchronous clients."
readmeQualityOk: true
url: "https://github.com/prooflinedev/sdk-python"
homepage: "https://proofline.sh/docs/sdks/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["asyncio", "code-review", "openapi", "proofline", "python", "python-sdk"]
stars: 12
forks: 230
openIssues: 5
closedIssues: 4
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-10-15T13:50:38Z"
lastCommitAt: "2026-12-17T10:24:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 73
undervaluedScore: 58
maintainers: ["github-actions[bot]", "ShivanshPandey2005", "mohsen1"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ae13f429672191547e476ba30f9ff1ba7c7df3d1c981f640ea9f08050adf53c/prooflinedev/sdk-python"
---

# proofline-sdk

`proofline-sdk` provides typed synchronous (`ProoflineClient`) and asynchronous (`AsyncProoflineClient`) Python clients for the [Proofline](https://proofline.sh) review API. The clients read and request reviews with a scoped API token, and include pagination, waiting for a review, retries, and typed errors. The import package is `proofline`. Python 3.11 or newer is required.

This repository is the published distribution of the Proofline Python SDK. The public OpenAPI contract in `openapi.public.json` generates the client and models in `proofline/_generated/`. [Open an issue](https://github.com/prooflinedev/sdk-python/issues) for changes to the OpenAPI contract, generated code, or workflows. Pull requests are welcome for the hand-written client in `proofline/client.py`, transport and helpers outside `proofline/_generated/`, and tests in `tests/`.

## Installation and authentication

```sh
pip install proofline-sdk
```

```python
import os
from proofline import ProoflineClient

with ProoflineClient(os.environ["PROOFLINE_TOKEN"]) as client:
    ...
```
