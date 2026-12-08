---
repo: "uwplasma/booz_xform_jax"
name: "booz_xform_jax"
description: "JAX version of STELLOPT's BOOZ_XFORM code"
readmeQualityOk: true
url: "https://github.com/uwplasma/booz_xform_jax"
homepage: "https://booz-xform-jax.readthedocs.io"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 9
recentReleases: 7
createdAt: "2025-11-25T17:55:00Z"
lastCommitAt: "2026-12-08T12:46:21Z"
lastReleaseAt: "2026-11-05T13:40:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 90
maintainers: ["rogeriojorge", "dependabot[bot]", "krystophny"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7191925e1e57be843e69a30528391374d92b741ceb673cdb775e889b0f6fe32/uwplasma/booz_xform_jax"
---

# booz_xform_jax

Boozer coordinate transforms for VMEC and VMEX equilibria, with differentiable JAX kernels and legacy BOOZ_XFORM input and output files.

## Installation

```bash
pip install booz_xform_jax
```

For NVIDIA GPUs, install [JAX with CUDA support](https://docs.jax.dev/en/latest/installation.html#nvidia-gpu) in the same environment. For development, use `pip install -e .[dev]` in a clone.

## Quick start

Use a STELLOPT control file with `booz_xform_jax`, `xbooz_xform_jax` or `xbooz_xform`:

```bash
booz_xform_jax in_booz.mycase F
```

```python
from booz_xform_jax import Booz_xform

bx = Booz_xform()
bx.read_wout("wout_mycase.nc", flux=True)
bx.register_surfaces([0.25, 0.5, 0.75])
bx.run()
bx.write_boozmn("boozmn_mycase.nc")
```

Use `bx.run_jax()` or the [functional API](https://github.com/uwplasma/booz_xform_jax/blob/HEAD/docs/api.rst) for compiled transforms and `jax.grad`, `jax.jvp` and `jax.vmap`. [Examples](https://github.com/uwplasma/booz_xform_jax/blob/HEAD/docs/examples.rst) cover geometry, resolution scans and optimization.
