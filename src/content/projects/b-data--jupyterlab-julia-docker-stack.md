---
repo: "b-data/jupyterlab-julia-docker-stack"
name: "jupyterlab-julia-docker-stack"
description: "(GPU accelerated) Multi-arch (linux/amd64, linux/arm64/v8) JupyterLab Julia docker images. Please submit Pull Requests to the GitLab repository. Mirror of"
readmeQualityOk: true
url: "https://github.com/b-data/jupyterlab-julia-docker-stack"
homepage: "https://gitlab.com/b-data/jupyterlab/julia/docker-stack"
language: "Dockerfile"
languages: ["Dockerfile"]
languagePcts: [91]
topics: ["data-science", "docker", "julia", "jupyterlab", "multi-arch", "cuda", "gpu", "nvidia", "code-oss", "ai"]
stars: 16
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-09-09T13:31:08Z"
lastCommitAt: "2027-01-01T11:39:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 64
maintainers: ["benz0li"]
openGraphImageUrl: "https://opengraph.githubassets.com/21e5c3d840882ec53ce39cd52a912f3675cfa0255d8d4aa6d5d1981f4391b4f8/b-data/jupyterlab-julia-docker-stack"
---

| See the [CUDA-based JupyterLab Julia docker stack](https://github.com/b-data/jupyterlab-julia-docker-stack/blob/HEAD/CUDA.md) for GPU accelerated docker images. |
|:-----------------------------------------------------------------------------------------------|

# JupyterLab Julia docker stack

Multi-arch (`linux/amd64`, `linux/arm64/v8`) docker images:

* [`glcr.b-data.ch/jupyterlab/julia/base`](https://gitlab.b-data.ch/jupyterlab/julia/base/container_registry)
  * [`glcr.b-data.ch/jupyterlab/julia/ver`](https://gitlab.b-data.ch/jupyterlab/julia/ver/container_registry) (1.7.3 ≥ version > 1.5.4)
* [`glcr.b-data.ch/jupyterlab/julia/pubtools`](https://gitlab.b-data.ch/jupyterlab/julia/pubtools/container_registry)

Images considered stable for Julia versions ≥ 1.7.3.  
:point_right: The current state may eventually be backported to versions ≥
1.5.4.

:microscope: Check out `jupyterlab/julia/pubtools` at
https://demo.jupyter.b-data.ch.

**Build chain**

base → pubtools

**Features**
