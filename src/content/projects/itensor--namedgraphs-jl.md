---
repo: "ITensor/NamedGraphs.jl"
name: "NamedGraphs.jl"
description: "Extension of `Graphs.jl` to graphs with named vertices."
readmeQualityOk: true
url: "https://github.com/ITensor/NamedGraphs.jl"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
stars: 10
forks: 5
openIssues: 24
closedIssues: 19
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2022-04-04T16:11:18Z"
lastCommitAt: "2026-12-21T19:47:32Z"
lastReleaseAt: "2023-01-06T17:45:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 73
undervaluedScore: 43
maintainers: ["mtfishman", "ITensorBot", "JoeyT1994"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c00619a4ef6ac236894e43f77d4e9cecf8eeab9ec7a7161fb43f61355ee20e0/ITensor/NamedGraphs.jl"
---

# NamedGraphs.jl

NamedGraphs.jl is an extension of [Graphs.jl](https://github.com/JuliaGraphs/Graphs.jl)
providing graph types with named vertices. The vertices of a `NamedGraph` or
`NamedDiGraph` can be strings, tuples, or any other names, rather than the
contiguous integers of a `SimpleGraph`. The goal is for named graphs to
implement the functionality of Graphs.jl accounting for named vertices and
edges, so see the [Graphs.jl documentation](https://juliagraphs.org/Graphs.jl/stable/)
for the available functionality and interface. Note that reaching feature
parity with Graphs.jl is still in progress: for performance, functionality
is often implemented by translating to the integer vertices and forwarding
to the Graphs.jl implementation, which often assumes simple graphs
(contiguous 1-based integer vertices), so functions need to be wrapped one
by one. Please raise an issue if functionality you need is missing. The
package also includes tools for working with partitioned graphs and their
quotient graphs, and generic extensions of the Graphs.jl interface.
