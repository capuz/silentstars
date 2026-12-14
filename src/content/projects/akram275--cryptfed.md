---
repo: "Akram275/cryptfed"
name: "cryptfed"
description: "A Privacy-Preserving Federated Learnig benchamarking framework, based on TensorFlow/Keras and OpenFHE"
readmeQualityOk: true
url: "https://github.com/Akram275/cryptfed"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["federated-learning-framework", "fully-homomorphic-encryption", "privacy-preserving-ml"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-11-02T10:20:56Z"
lastCommitAt: "2026-12-14T09:22:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 71
maintainers: ["Akram275"]
openGraphImageUrl: "https://opengraph.githubassets.com/5473a76dacf8df87f6091180784fc68e62373744e8e13e19a786d419e2af94da/Akram275/cryptfed"
---

# CrypTFed: Privacy-Preserving Federated Learning with Homomorphic Encryption

**CrypTFed** is a comprehensive federated learning library that combines **privacy-preserving cryptography** with **Byzantine-robust aggregation algorithms**. It enables secure, decentralized machine learning with homomorphic encryption (FHE) while defending against malicious participants.
This project was supported by the French ANR project ANR-22-CE39-0002 EQUIHID. 

## Key Features

- **Homomorphic Encryption**: Support for CKKS, BFV, and BGV schemes (single-key & threshold)
- **Byzantine Robustness**: Multiple aggregation algorithms (Krum, FLAME, FoolsGold, etc.)
- **Custom Aggregations**: Write a rule as a Python function; it is compiled into a shallow circuit for CKKS, BFV or BGV and the encryption parameters are sized for it
- **High Performance**: Optimized for real-world federated learning scenarios
- **Comprehensive Benchmarking**: Built-in performance and security metrics
- **Easy Integration**: Simple API compatible with TensorFlow/Keras models
- **Rich Examples**: From basic tutorials to advanced research scenarios
