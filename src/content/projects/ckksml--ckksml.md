---
repo: "ckksml/ckksml"
name: "ckksml"
description: "Encrypted inference for scikit-learn, XGBoost and PyTorch models with CKKS homomorphic encryption"
readmeQualityOk: true
url: "https://github.com/ckksml/ckksml"
homepage: "https://ckksml.org"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ckks", "encrypted-inference", "homomorphic-encryption", "machine-learning", "openfhe", "privacy-preserving-machine-learning", "python", "pytorch", "scikit-learn", "xgboost"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-15T05:04:56Z"
lastCommitAt: "2026-12-17T05:21:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 22
maintainers: ["ckksml"]
openGraphImageUrl: "https://opengraph.githubassets.com/870e9982b8544fd537d68b3b2b6d3a506524cfd90d961cff6475108e490b1da4/ckksml/ckksml"
---

Encrypted inference for scikit-learn, XGBoost and PyTorch models with the CKKS homomorphic encryption scheme.

ckksml evaluates trained models on encrypted data. The client encrypts its samples, the server computes the
predictions on the ciphertexts, and only the client can decrypt the result. The cryptography comes from
[OpenFHE](https://github.com/openfheorg/openfhe-development).

Every ckksml model is a scikit-learn estimator with the class name and the parameters of the model it wraps.
Encryption adds a `compile` step and an `fhe` argument to the prediction methods, and ckksml chooses the
encryption parameters, the multiplicative depth and the polynomial approximations itself.

CKKS packs thousands of values into one ciphertext, so one encrypted evaluation processes a whole batch of
samples at about the cost of one. ckksml is built around that property.
