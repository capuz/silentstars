---
repo: "Zxilly/animated-timeline"
name: "animated-timeline"
description: "Create animation from your GitHub contribution"
readmeQualityOk: true
url: "https://github.com/Zxilly/animated-timeline"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [72, 26]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-05-10T07:30:43Z"
lastCommitAt: "2026-12-17T05:27:25Z"
lastReleaseAt: "2024-09-06T07:19:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 65
maintainers: ["dependabot[bot]", "Zxilly"]
openGraphImageUrl: "https://opengraph.githubassets.com/e891058d77e77acc043a12a9702f18ab1d9cbc59c78062fea71dc79d4c24e218/Zxilly/animated-timeline"
---

# Animated Timeline

Create animation from your GitHub contribution.

## Usage

```yaml
- name: Generate
  uses: Zxilly/animated-timeline@v1.1.0
  with:
    name: 'Zxilly' # optional
    output: 'assets/animation.webp'
    type: 'webp' # gif, webp or both
```

| Parameter | Description                                                                                                                  | Default               |
|-----------|------------------------------------------------------------------------------------------------------------------------------|-----------------------|
| name      | Name displayed in the animation, by default it is the username of the token.                                                 | Username of the token |
| output    | Output file name, by default it is `animation.webp`. If it doesn't end with `.webp` or `.gif`, the type option will be used. | `animation.webp`      |
| type      | Output file type, can be `webp`, `gif`, or both. If omitted, it will be determined by the output file name.                  | (Empty string)        |
