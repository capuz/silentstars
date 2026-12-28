---
repo: "vcoda/basic-raytracing-samples"
name: "basic-raytracing-samples"
description: "Basic ray-tracing samples using Magma library and Vulkan graphics API"
readmeQualityOk: true
url: "https://github.com/vcoda/basic-raytracing-samples"
language: "C++"
languages: ["C++", "C"]
languagePcts: [69, 23]
topics: ["vulkan", "vulkan-api", "vulkan-ray-tracing"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-09-09T12:34:41Z"
lastCommitAt: "2026-12-28T12:13:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 79
maintainers: ["vcoda", "overdrive3D"]
openGraphImageUrl: "https://opengraph.githubassets.com/153462b02b034fc5113166e09a347f39062d425ddc4b9d0ebeb1ce7849be9ef2/vcoda/basic-raytracing-samples"
---

# Basic ray-tracing samples using Magma library and Vulkan graphics API

## Cloning

To clone this repository with external submodules:
```
git clone --recursive https://github.com/vcoda/basic-raytracing-samples.git
``` 
or clone this repository only and update submodules manually:
```
git clone https://github.com/vcoda/basic-raytracing-samples.git
cd basic-raytracing-samples
git submodule update --init --recursive
``` 

## Build Tools and SDK

## Windows

* [Microsoft Visual Studio Community](https://www.visualstudio.com/downloads/)<br>
* [Git for Windows](https://git-scm.com/download)<br>
* [LunarG Vulkan SDK](https://www.lunarg.com/vulkan-sdk/)<br>

Check that VK_SDK_PATH environment variable is present after SDK installation:
```
echo %VK_SDK_PATH%
```
Shaders are automatically compiled using glslangValidator as Custom Build Tool.
If you use Visual Studio newer than 2017, change the SDK version in the project property pages or by right-clicking the solution and selecting "Retarget solution".
