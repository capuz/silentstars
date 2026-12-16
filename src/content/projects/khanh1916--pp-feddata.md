---
repo: "Khanh1916/PP-FedData"
name: "PP-FedData"
description: "Privacy-preserving synthetic data for federated learning: IoT/MQTT gateways build a synthetic dataset under differential privacy and secure aggregation (Flower SecAgg+) to train an intrusion-detection system. FedDP-Marginal vs federated CVAE."
readmeQualityOk: true
url: "https://github.com/Khanh1916/PP-FedData"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["differential-privacy", "federated-learning", "flower", "intrusion-detection", "iot", "mqtt", "privacy-preserving-machine-learning", "secure-aggregation", "synthetic-data"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-30T03:28:33Z"
lastCommitAt: "2026-12-16T14:40:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 88
undervaluedScore: 47
maintainers: ["Khanh1916"]
openGraphImageUrl: "https://opengraph.githubassets.com/012d3ad05b95d2a18880e3af3e494489d1eeae5ae9c03de3c32b3808610bb3ed/Khanh1916/PP-FedData"
fundingLinks: ["GITHUB:https://github.com/Khanh1916", "KO_FI:https://ko-fi.com/khanh1916", "CUSTOM:https://me.momo.vn/j8I5TbsbtxizUqtafoIKiv"]
---

# PP-FedData

**English** | [Tiếng Việt](https://github.com/Khanh1916/PP-FedData/blob/HEAD/README.vi.md)

Privacy-preserving synthetic data for federated learning (FL): IoT / MQTT gateways that cannot share their raw traffic build a synthetic dataset together, under differential privacy (DP) and secure aggregation, to train an intrusion-detection system (IDS) for MQTT DoS / DDoS attacks.

## At a glance

| | |
|---|---|
| **Problem** | An IDS needs labelled attack traffic from many gateways, but the raw packets are private and each gateway sees only some of the attack classes (non-IID data). |
| **Data** | DoS/DDoS-MQTT-IoT ([Alatram et al., 2023](https://doi.org/10.1016/j.comnet.2023.109809)): 39.0 M MQTT packet rows in use, six classes; the data are not redistributed here ([Data](#data)). |
