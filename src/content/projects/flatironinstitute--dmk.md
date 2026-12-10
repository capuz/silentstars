---
repo: "flatironinstitute/dmk"
name: "dmk"
description: "A Dual-space Multilevel Kernel-splitting (DMK) Framework for Discrete and Continuous Convolution"
readmeQualityOk: true
url: "https://github.com/flatironinstitute/dmk"
language: "C++"
languages: ["C++", "Fortran"]
languagePcts: [66, 29]
stars: 29
forks: 9
openIssues: 3
closedIssues: 28
watchers: 14
contributors: 24
recentReleases: 0
createdAt: "2024-02-02T19:25:56Z"
lastCommitAt: "2026-12-10T15:56:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 58
maintainers: ["blackwer", "dmalhotra"]
openGraphImageUrl: "https://opengraph.githubassets.com/3edad00fad0c22a5322b1cff1b5a092e4c8016bba9afb22d7dd88269e0cdb4b4/flatironinstitute/dmk"
---

# DMK
A Dual-space Multilevel Kernel-splitting (DMK) Framework for Discrete and Continuous Convolution

# Introduction

The DMK framework is a dimension-independent and kernel-independent fast algorithm for computing
discrete summations

$$u(x_i) = \sum_{j=1}^{N_S} K(x_i, y_j) \rho_j,\quad \text{for~} i = 1, \ldots, N_T$$

or the continuous analog

$$u(x) = \int_{B} K(x,y) \rho(y) dy.$$

Here the kernel $K$ is assumed to be radially symmetric, i.e., $K(x,y)=K(|x-y|)$ and
nonoscillatory. This class of kernels cover a wide range of kernels in mathematical physics,
statistics, and machine learning. For example, the Green's functions of classic PDEs such as the
Poisson equation, the Yukawa equation, the incompressible Stokes equations all belong to the
class. The kernel of fractional PDEs, i.e., the power function $1/r^\beta$ for arbitrary nonnegative
real number $\beta$ also belongs to this class. Many radial basis functions used in the kernel method
in statistics clearly belong to the class. And the so-called Matern kernels that are widely used in
statistics and machine learning also belong to this class.
