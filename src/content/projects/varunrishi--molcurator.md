---
repo: "varunrishi/molcurator"
name: "molcurator"
description: "MolCurator is an Agent that curates a benchmark set  of molecules starting from a seed molecule with a desired property"
readmeQualityOk: true
url: "https://github.com/varunrishi/molcurator"
language: "HTML"
languages: ["HTML", "Jupyter Notebook", "Python"]
languagePcts: [53, 21, 21]
stars: 6
forks: 0
openIssues: 38
closedIssues: 2
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2026-10-19T19:37:43Z"
lastCommitAt: "2026-12-01T23:49:54Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 78
undervaluedScore: 37
maintainers: ["varunrishi", "monees007", "karnamohit"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8176cbc9be89504f0232dc55e9ca47e3658d4a11dfa3784475e2ec797af503c/varunrishi/molcurator"
---

# MolCurator

MolCurator is an AI agent that creates and curates a benchmark set of molecules, starting from a seed molecule with a desired property.

## Contents
- [Idea](#idea)
- [Approach](#approach)
- [Tools](#tools)
- [Installation](#installation)
- [Running the agent](#running-the-agent)
- [Web app and API server](#web-app-and-api-server)
- [Project structure](#project-structure)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)
- [References](#references)

## Idea

Given a seed molecule and a target property (e.g. a HOMO-LUMO gap range), the agent generates candidate molecules, screens them with fast ML predictions, confirms the promising ones with quantum chemistry, and assembles a curated benchmark dataset of molecules that actually have the desired property.

## Motivation

- **Benchmark dataset creation**: build property-specific molecular benchmark sets with properties computed at several levels of theory.
- **Molecular design**: support applications that need precisely tuned molecular properties, such as organic electronics and emitters.
