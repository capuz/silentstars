---
repo: "leplusorg/docker-qrcode"
name: "docker-qrcode"
description: "Multi-platform Docker container with utilities to process QR codes (qrencode...)."
readmeQualityOk: true
url: "https://github.com/leplusorg/docker-qrcode"
homepage: "https://hub.docker.com/r/leplusorg/qrcode"
language: "Dockerfile"
languages: ["Dockerfile", "JavaScript"]
languagePcts: [56, 44]
topics: ["qrencode", "docker-container", "docker", "docker-image", "qrcode", "qrcode-generator"]
stars: 12
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2019-12-03T19:30:31Z"
lastCommitAt: "2026-12-07T10:30:18Z"
lastReleaseAt: "2025-01-09T01:14:08Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 88
undervaluedScore: 72
maintainers: ["dependabot[bot]", "thomasleplus"]
openGraphImageUrl: "https://opengraph.githubassets.com/66254b5d48604513d5cf1fa5208483b98abcf3be10947a9ca1e0961fa59d5fd4/leplusorg/docker-qrcode"
---

# QR Code

Multi-platform Docker container with utilities to process QR codes (`qrencode`...).

## Example without using the filesystem

Let's say that you have a file `foo.txt` in your current working directory that you want to convert into a QR code image `foo.png`:

**Mac/Linux**

```bash
cat foo.txt | docker run --rm -i --net=none leplusorg/qrcode qrencode -o - > foo.png
```

**Windows**

```batch
type foo.txt | docker run --rm -i --net=none leplusorg/qrcode qrencode -o - > foo.png
```

## Example using the filesystem

Same thing, assuming that you have a file `foo.txt` in your current working directory that you want to convert into a QR code image `foo.png`:

**Mac/Linux**

```bash
docker run --rm -t --user="$(id -u):$(id -g)" --net=none -v "$(pwd):/tmp" leplusorg/qrcode qrencode -r /tmp/foo.txt -o /tmp/foo.png
```

**Windows**

In `cmd`:

```batch
docker run --rm -t --net=none -v "%cd%:/tmp" leplusorg/qrcode qrencode -r /tmp/foo.txt -o /tmp/foo.png
```

In PowerShell:

```pwsh
docker run --rm -t --net=none -v "${PWD}:/tmp" leplusorg/qrcode qrencode -r /tmp/foo.txt -o /tmp/foo.png
```

## Help

To know more command-line options of `qrencode`:
