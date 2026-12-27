---
repo: "shahedk/image-resizer"
name: "image-resizer"
description: "A REST api to resize images on the fly. Deploy and scale with docker."
readmeQualityOk: true
url: "https://github.com/shahedk/image-resizer"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [59, 38]
stars: 10
forks: 8
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2019-02-06T00:11:47Z"
lastCommitAt: "2026-12-27T07:47:24Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 80
undervaluedScore: 41
maintainers: ["shahedk"]
openGraphImageUrl: "https://opengraph.githubassets.com/a07557a9c0be9d9df8a9a111f4e07c6c098fb26808ef95afeb1cb237fb77a41e/shahedk/image-resizer"
---

# Image Resizer

A micro-service to resize images. It provides an http end-point that takes the original image url, desired height, width & output image format as parameters and returns the resized image in response.

#### Usage:

```
docker pull shahedk/image-resizer:latest

docker run  -p 8080:80 shahedk/image-resizer:latest
```
The above script will start the container at http://localhost:8080

#### Resize images from url
Specify the image url and desired settings in the parameters. The response will contain the output image:

```
http://localhost:8080/resize?url={imageurl}&h={height}&w={width}&f={format}
```
