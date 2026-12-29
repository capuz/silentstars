---
repo: "andrei-punko/java-interview-faq-n-answers"
name: "java-interview-faq-n-answers"
description: "Java interview questions and answers"
readmeQualityOk: true
url: "https://github.com/andrei-punko/java-interview-faq-n-answers"
homepage: "https://andrei-punko.github.io/java-interview-faq-n-answers/"
language: "HTML"
languages: ["HTML"]
languagePcts: [98]
topics: ["java-interview-questions", "java-interview", "java-faq", "java-interview-questions-answers", "interview-questions-and-answers", "interview-questions-solved", "java-questions", "faq", "java", "java-interview-faq"]
stars: 13
forks: 2
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2021-03-02T15:32:00Z"
lastCommitAt: "2026-12-29T13:41:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 85
undervaluedScore: 54
maintainers: ["andrei-punko"]
openGraphImageUrl: "https://opengraph.githubassets.com/5cafa2f5887e2bb536957b90308e3322945c98d678781e3816920c9bb8c906fc/andrei-punko/java-interview-faq-n-answers"
---

# Java interview frequently asked questions and answers

## Prerequisites

- JDK 21 (to build content-generator)

## Content generator and its preparation

[Generator](https://github.com/andrei-punko/github-pages-content-generator) to create a site
by content from text file using templates added as Git submodule to a current project

### Init and download Git submodule

```
git submodule init
git submodule update
```

### Build content generator

```
cd github-pages-content-generator
./mvnw clean install
```

### Update generator code and rebuild it

```
cd github-pages-content-generator
pull origin master
./mvnw clean install
```

## Instructions how to add content & deploy it to GitHub

- To change content - modify [content.txt](https://github.com/andrei-punko/java-interview-faq-n-answers/blob/HEAD/src/content.txt) 
- To change view template - modify [template.html](https://github.com/andrei-punko/java-interview-faq-n-answers/blob/HEAD/templates/template.html) 
- To generate new `index.html` by `content.txt` - run [generate.bat](https://github.com/andrei-punko/java-interview-faq-n-answers/blob/HEAD/generate.bat). It will delete and recreate `index.html` file
