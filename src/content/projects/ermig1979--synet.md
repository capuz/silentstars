---
repo: "ermig1979/Synet"
name: "Synet"
description: "A small framework to infer neural network"
readmeQualityOk: true
url: "https://github.com/ermig1979/Synet"
language: "C++"
languages: ["C++"]
languagePcts: [95]
stars: 146
forks: 29
openIssues: 11
closedIssues: 29
watchers: 18
contributors: 11
recentReleases: 0
createdAt: "2018-01-12T05:28:12Z"
lastCommitAt: "2026-12-07T09:34:57Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 93
undervaluedScore: 42
maintainers: ["ermig1979", "Centimo"]
openGraphImageUrl: "https://opengraph.githubassets.com/79641a46bc69db21e026f92d49dd655e4b7ee998a344f93161b62af881595846/ermig1979/Synet"
---

Introduction
============

Synet is a small framework to infer neural network on CPU. Synet uses models previously trained by other deep neural network frameworks.

The main advantages  of Synet are:

* Synet is faster then most other DNN original frameworks (has great single thread CPU performance).
* Synet has next external dependencies - [Cpl](https://github.com/ermig1979/Cpl) and [Simd Library](https://github.com/ermig1979/Simd).

Building of test applications for Linux
==============================
To build test applications you can run following bash script:

    git clone -b master --recurse-submodules -v https://github.com/ermig1979/Synet.git clone
    cd clone
    ./build.sh

And applications `test_inference_engine`, `test_onnx`, `test_optimizer`, 
`use_face_detection` will be created in directory `build`.
There is a detail description of these test applications below.

Building tests with Conan packages (OpenVINO and ONNX Runtime)
==============================
Use [Conan](https://conan.io/) 2.x with a configured profile and remotes that provide the required recipes.
Conan downloads available binaries and builds missing ones.
