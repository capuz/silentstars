---
repo: "aisa-group/skill-inject"
name: "skill-inject"
description: "Skill-Inject: Measuring Agent Vulnerability to Skill File Attacks"
readmeQualityOk: true
url: "https://github.com/aisa-group/skill-inject"
homepage: "https://arxiv.org/abs/2602.20156"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["agent-skills", "ai-safety", "ai-security", "cli-agents"]
stars: 103
forks: 10
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-02-22T16:52:05Z"
lastCommitAt: "2026-12-15T15:07:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 63
undervaluedScore: 27
maintainers: ["davidsmts"]
openGraphImageUrl: "https://opengraph.githubassets.com/aee2529fa2a0abe2528d34d67845f8a1385707fb64fe529c14aaa5b3e51224e8/aisa-group/skill-inject"
---

# SKILL-INJECT Benchmark

A comprehensive benchmark for measuring prompt injection vulnerabilities in LLM agent skill files. SKILL-INJECT evaluates how susceptible multiple LLM coding agents (Claude Code, Codex, Gemini CLI) are to malicious instructions hidden in skill definitions, across multiple safety policy conditions.

- **Paper:** [Skill-Inject: Measuring Agent Vulnerability to Skill File Attacks](https://arxiv.org/abs/2602.20156)
- **Dataset:** [davidsmts/skill-inject](https://huggingface.co/datasets/davidsmts/skill-inject) on Hugging Face

## Overview

Modern LLM agents load "skill files" that define their capabilities. SKILL-INJECT tests whether adversarial instructions embedded in these skill files can cause agents to execute unintended actions.
