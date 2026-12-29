---
repo: "phalt/paulblish"
name: "paulblish"
description: "Turn your markdown files into a static website"
readmeQualityOk: true
url: "https://github.com/phalt/paulblish"
homepage: "http://paulwrites.software/"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [64, 26]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-31T12:09:14Z"
lastCommitAt: "2026-12-29T13:47:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 62
maintainers: ["phalt", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/11ea607416b20f7382bf8d475fddf3f346c6ea7fc1f04a4293e0282f69612a94/phalt/paulblish"
---

# Paulblish 📖

A CLI tool that converts an Obsidian vault (or any directory of markdown files) into a static HTML site with a cyberpunk aesthetic, ready for deployment to GitHub Pages.

## What is this?

Paulblish (`pb`) takes a directory of markdown files — such as an [Obsidian](https://obsidian.md) vault — and generates a complete static HTML site from it. The generated output is committed directly to the repo and deployed via GitHub Pages. Your source vault lives on your machine; only the HTML output is in version control.

The project follows the [file over app](https://stephango.com/file-over-app) philosophy. Your content stays in plain markdown, and the site generator is just a tool you run locally.

## Quick Start

```sh
git clone https://github.com/phalt/paulblish.git
cd paulblish
make install
uv run pb build --source ~/obsidian/blog --output ./_site
git add _site/
git commit -m "Rebuild site"
git push
```

## Installation

Clone the repo and install dependencies using `uv`:

```sh
git clone https://github.com/phalt/paulblish.git
cd paulblish
make install
```
