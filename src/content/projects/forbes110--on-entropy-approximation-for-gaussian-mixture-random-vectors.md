---
repo: "forbes110/On-Entropy-Approximation-for-Gaussian-Mixture-Random-Vectors"
name: "On-Entropy-Approximation-for-Gaussian-Mixture-Random-Vectors"
description: "Unofficial Implementation of paper \"On Entropy Approximation for Gaussian Mixture Random Vectors\" in python"
readmeQualityOk: true
url: "https://github.com/forbes110/On-Entropy-Approximation-for-Gaussian-Mixture-Random-Vectors"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 26
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-08-27T12:23:26Z"
lastCommitAt: "2026-11-29T12:22:15Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 27
maintainers: ["forbes110"]
openGraphImageUrl: "https://opengraph.githubassets.com/deb3a6de094f9275f0fb28232a8be6c17082ba14ad1f51596e103385c0f44c9d/forbes110/On-Entropy-Approximation-for-Gaussian-Mixture-Random-Vectors"
---

# On-Entropy-Approximation-for-Gaussian-Mixture-Random-Vectors
Unofficial Implementation of paper "On Entropy Approximation for Gaussian Mixture Random Vectors" in python
original paper: https://ieeexplore.ieee.org/document/4648062

### 1. Entropy Approximation for Gaussian Mixture Random Vectors with Taylor expansion

Note that we observe that there are some typos in this paper, so we modified the formulation, the version to be implemented is shown below
```math
\begin{aligned}
& H(\boldsymbol{x}) \approx-{\sum_{i=1}^L \omega_i }{\int_{\mathbb{R}^N}  \mathcal{N}\left({x} ; {\mu}_i, \mathbf{C}_i\right) \cdot{
 \left(\sum_{k=0}^R {\frac{1}{k!}\left(\left({x}-{{\mu}_i}\right) \odot \nabla\right)^k \log\ g({x})}\right) }\mathrm{d} {x}}
\end{aligned}
```

The vector-valued scalar function 
```math 
\begin{aligned} \log\ {g(x)} = \log\ \left(\sum\limits_{i=1}^L \omega_i \cdot \mathcal{N}\left({x}; {\mu}_i, \mathbf{C}_i\right)\right)\end{aligned}
```
mapped $\mathbb{F}^d \rightarrow \mathbb{F}$ is approximated by  

```math
\begin{aligned}\sum\limits_{k=0}^R {\frac{1}{k!}\left(\left({x}-{{\mu}_i}\right) \odot \nabla\right)^k \log\ g({x})}\end{aligned},
```
