---
repo: "Blacksujit/DataViz-AI"
name: "DataViz-AI"
description: "Dataviz AI is an AI powered web application that enables users to generate animated infographic videos based on input  Data ,files. This MVP leverages the gen ai models for video content and incorporates advanced natural language processing (NLP) techniques, including LangChain and stable diffusion techniques, to analyze and create visual impact."
readmeQualityOk: true
url: "https://github.com/Blacksujit/DataViz-AI"
homepage: "https://dataviz-ai-sujit.fly.dev"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [90]
topics: ["data-centric-ai", "genai", "generative-adversarial-network", "infographics", "moviepy", "openai-api", "pexels-api", "retrival-augmented-generation", "stable-diffusion", "stable-diffusion-webui"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2024-11-24T12:19:51Z"
lastCommitAt: "2026-12-29T10:27:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 66
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/724aec59ec310936453f7c8ed685158c739a121ce39d09f419624340294a9af7/Blacksujit/DataViz-AI"
---

[Why](#why-this-exists) · [What it does](#what-it-does) · [Architecture](#architecture) · [Models](#models) · [Benchmarks](#benchmarks) · [Roadmap](#roadmap) · [Quick start](#quick-start)

---

## Why this exists

Image models make beautiful infographics that are often wrong: a bar at the wrong height, a figure nobody gave
them. In [IGenBench](https://arxiv.org/abs/2601.04498), the best model tested passed every check on only 49% of
images. An ad with a wrong number is worse than a plain one.

So we split the job. **Code owns the data. Models own the look.**

## What it does

Drop a CSV of dated sales. The studio finds the standout month, writes a voice script around it, and records a
captioned video in your browser. Every figure is computed in code from your rows.
