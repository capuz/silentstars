---
repo: "arm/ai-ml-sdk-model-converter"
name: "ai-ml-sdk-model-converter"
description: "The ML SDK Model Converter is a command line application that translate TOSA ML Models to VGF files. A VGF file is a model file containing SPIR-V™ modules and constants that are required to execute the model through the ML extensions for Vulkan®."
readmeQualityOk: true
url: "https://github.com/arm/ai-ml-sdk-model-converter"
homepage: "https://arm.github.io/ai-ml-sdk-for-vulkan/model-converter/docs/in/index.html"
language: "C++"
languages: ["C++", "Python", "MLIR"]
languagePcts: [36, 29, 26]
stars: 13
forks: 5
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 27
recentReleases: 1
createdAt: "2025-06-10T13:13:05Z"
lastCommitAt: "2026-12-18T09:52:28Z"
lastReleaseAt: "2026-09-28T16:34:10Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 80
maintainers: ["davidegrohmann", "nlithammer", "mahabadm"]
openGraphImageUrl: "https://opengraph.githubassets.com/a75dd7304feaf9add21a0501bb5cb792d9f63d49cb82984e79c5a3901366a6cd/arm/ai-ml-sdk-model-converter"
---

# ML SDK Model Converter

The ML SDK Model Converter is a command line application that translate TOSA ML
Models to VGF files. A VGF file is a model file containing SPIR-V™ modules and
constants that are required to execute the model through the ML extensions for
Vulkan®. The ML SDK Model Converter supports several different TOSA encodings
as inputs:

- TOSA FlatBuffers
- TOSA MLIR bytecode
- TOSA MLIR textual format

The ML SDK Model Converter can also produce TOSA FlatBuffers from its input,
without lowering the model to SPIR-V™ or packaging it as VGF. Common input
preparation, including type narrowing, still applies.

You can also use the ML SDK Model Converter to check that all tensors specified
in the input model are ranked and have fixed, non-dynamic shapes. If a dynamic
tensor is detected, the program will exit with an error.

The suggested workflow for this tool as part of the ML SDK for Vulkan® is:
