---
repo: "glaretechnologies/glare-core"
name: "glare-core"
description: "C++ code used in various Glare Tech Ltd products"
readmeQualityOk: true
url: "https://github.com/glaretechnologies/glare-core"
language: "C"
languages: ["C", "C++"]
languagePcts: [55, 43]
topics: ["allocators", "graphics-engine", "maths", "networking", "opencl", "opengl", "video-processing", "webserver"]
stars: 16
forks: 10
openIssues: 0
closedIssues: 1
watchers: 5
contributors: 5
recentReleases: 0
createdAt: "2022-08-31T16:28:48Z"
lastCommitAt: "2026-12-20T09:42:02Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 90
undervaluedScore: 72
maintainers: ["Ono-Sendai"]
openGraphImageUrl: "https://opengraph.githubassets.com/64ca79076ba366a90fb763ed1393f04a71a7b4f32989fc032338df5271d058c4/glaretechnologies/glare-core"
---

# Glare Core


A bunch of C++ code used in various Glare Technologies Limited products - [Indigo Renderer](https://www.indigorenderer.com/), [Chaotica](https://www.chaoticafractals.com/), 
[Substrata](https://substrata.info/) and other projects.

Most of this code was written by Nicholas Chapman (Ono-Sendai).  Some was also written by Thomas Ludwig (lycium) and Yves Collé (fused).

There's also a bunch of third-party libraries copied into this repo for building convenience.

Our code:

## graphics

Various computer graphics utility classes, image/texture loading etc.

## maths

Various maths utility classes.  SSE vector maths, matrix maths etc.

## networking

TCP and UDP socket classes, TLS sockets, an HTTP client, a WebSocket class etc.

## opencl

Wrappers for OpenCL, the best GPU compute API.

## opengl

A reasonably lightweight but prettty fast OpenGL physically based rendering engine. 
This is the OpenGL preview for Indigo Renderer, and the rendering engine for Substrata.

## physics

Some ray-mesh acceleration structures etc.

## simpleraytracer

Some ray tracing geometry classes etc.
