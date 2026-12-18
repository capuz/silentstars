---
repo: "antoniopaya22/apollon"
name: "apollon"
description: "Apollon: a robust defence system against adversarial machine learning attacks in intrusion detection systems. Thompson-sampling selection over a pool of IDS classifiers (Computers & Security, 2024)."
readmeQualityOk: true
url: "https://github.com/antoniopaya22/apollon"
homepage: "https://antoniopaya22.github.io/apollon/"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "Python"]
languagePcts: [58, 33]
topics: ["adversarial-machine-learning", "cybersecurity", "deep-learning", "intrusion-detection-system", "machine-learning", "research", "adversarial-attacks", "intrusion-detection", "moving-target-defense", "multi-armed-bandit"]
stars: 6
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 2
createdAt: "2023-03-21T15:14:33Z"
lastCommitAt: "2026-12-18T22:19:08Z"
lastReleaseAt: "2026-11-13T10:31:59Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 74
undervaluedScore: 76
maintainers: ["antoniopaya", "antoniopaya22", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/617034314/1903c5cd-a591-4004-b020-995a28b50fdd"
---

---

Official implementation of **[Apollon: A robust defense system against Adversarial
Machine Learning attacks in Intrusion Detection Systems](https://doi.org/10.1016/j.cose.2023.103546)**,
*Computers & Security*, vol. 136, 103546 (2024).

Machine-learning intrusion detection systems can be evaded by attackers who query them,
learn their decision boundary and craft adversarial examples. **Apollon never gives the
attacker a fixed model to learn**: every request is answered by a classifier drawn from a
diverse pool by a per-cluster **Multi-Armed Bandit with Thompson sampling**. The
decision boundary that the attacker probes keeps changing, while the bandit favours the
classifiers that perform best on each kind of traffic, so detection of ordinary traffic
is not compromised.

```mermaid
flowchart LR
    R["Request"] --> K{"K-Means<br/>cluster"}
    K --> TS["Thompson sampling<br/>over Beta posteriors"]
    TS --> A["RF · DT · NB · LR · MLP<br/>trained per cluster"]
    A --> P["benign / attack"]
    P -. feedback .-> TS
```
