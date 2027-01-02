---
repo: "cvxpy/cvxrust"
name: "cvxrust"
description: "A CVX* implementation in Rust"
readmeQualityOk: true
url: "https://github.com/cvxpy/cvxrust"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 19
forks: 4
openIssues: 16
closedIssues: 28
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2025-12-14T15:46:55Z"
lastCommitAt: "2027-01-02T10:42:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 60
maintainers: ["haozhu10015"]
openGraphImageUrl: "https://opengraph.githubassets.com/35b58054b62690e50f486cd58223be574c87d3ce293d2bd2570c601c267124b0/cvxpy/cvxrust"
---

# cvxrust

A Disciplined Convex Programming (DCP) library for Rust, inspired by [CVXPY](https://www.cvxpy.org/).

cvxrust provides a domain-specific language for specifying convex optimization problems with automatic convexity verification and solving via the [Clarabel](https://github.com/oxfordcontrol/Clarabel.rs) solver.

## Features

- **DCP Verification**: Automatically verifies problem convexity using disciplined convex programming rules
- **Rich Atom Library**: Norms, quadratic forms, exponential/log, element-wise operations, and more
- **Native QP Support**: Quadratic programs are solved directly (not reformulated as SOCPs)
- **Intuitive Constraint Syntax**: Use `constraint!` macro for natural `>=`, `<=`, `==` notation
- **Dual Variables**: Access shadow prices and sensitivity information
- **Sparse Matrix Support**: Efficient handling of large-scale problems

## Installation

For `cvxrust = "0.1"`, see the [published API](https://docs.rs/cvxrust/0.1.0/cvxrust/).
The examples below use a local checkout of the development version.

```toml
[dependencies]
cvxrust = { path = "../cvxrust" }
```
