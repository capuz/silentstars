---
repo: "huggingface/huggingface-inference-toolkit"
name: "huggingface-inference-toolkit"
description: "Hugging Face Inference Toolkit used to serve transformers, sentence-transformers, and diffusers models."
readmeQualityOk: true
url: "https://github.com/huggingface/huggingface-inference-toolkit"
homepage: "https://ui.endpoints.huggingface.co/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 100
forks: 32
openIssues: 9
closedIssues: 30
watchers: 7
contributors: 25
recentReleases: 0
createdAt: "2022-08-01T05:57:49Z"
lastCommitAt: "2026-12-30T11:08:13Z"
lastReleaseAt: "2025-05-01T10:00:07Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 35
maintainers: ["oOraph", "FranprzDev", "hf-security-analysis[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/961badd62c33591f4c39848e0806c735036e8b223e03120f60cbb47a6abff888/huggingface/huggingface-inference-toolkit"
---

# Hugging Face Inference Toolkit 

Hugging Face Inference Toolkit is for serving 🤗 Transformers models in containers. This library provides default pre-processing, prediction, and postprocessing for Transformers, diffusers, and Sentence Transformers. It is also possible to define a custom `handler.py` for customization. The Toolkit is built to work with the [Hugging Face Hub](https://huggingface.co/models) and is used as the "default" option in [Inference Endpoints](https://ui.endpoints.huggingface.co/)

## 💻 Getting Started with Hugging Face Inference Toolkit

- Clone the repository `git clone https://github.com/huggingface/huggingface-inference-toolkit`
- Install the dependencies in dev mode `pip install -e ".[torch,st,diffusers,test,quality]"`
  - If you develop on AWS Inferentia2 install with `pip install -e ".[inf2,test,quality]" --upgrade`
  - If you develop on Google Cloud install with `pip install -e ".[torch,st,diffusers,google,test,quality]"`
- Unit Testing: `make unit-test`
- Integration testing: `make integ-test`
