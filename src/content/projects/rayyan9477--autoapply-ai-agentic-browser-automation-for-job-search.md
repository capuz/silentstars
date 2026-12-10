---
repo: "Rayyan9477/AutoApply-AI-Agentic-Browser-Automation-for-Job-Search"
name: "AutoApply-AI-Agentic-Browser-Automation-for-Job-Search"
description: "AutoApply AI is an intelligent system designed to streamline your job search. It automates finding relevant job postings, crafting personalized resumes and cover letters using AI, and assists with application submissions, helping you land your dream job faster."
readmeQualityOk: true
url: "https://github.com/Rayyan9477/AutoApply-AI-Agentic-Browser-Automation-for-Job-Search"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [72, 22]
topics: ["ai", "artificial-intelligence", "ats", "ats-friendly", "automation", "jobapplication", "jobsearch", "linkedin", "linkedin-scraper", "resume"]
stars: 85
forks: 29
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-04-13T23:27:37Z"
lastCommitAt: "2026-12-10T15:54:03Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 57
undervaluedScore: 29
maintainers: ["Rayyan9477"]
openGraphImageUrl: "https://opengraph.githubassets.com/408a467ab3915d68367cfdac1b401d068b24b1b1681f5268667f439f93f7fdff/Rayyan9477/AutoApply-AI-Agentic-Browser-Automation-for-Job-Search"
---

# AutoApply AI

AutoApply AI is a multi-tenant AI job-search copilot. It discovers job postings through Exa semantic search or manual entry, scores resumes against postings with an ATS engine, tailors resumes and cover letters using AWS Bedrock, and tracks applications through a state-machine pipeline with live WebSocket updates.

> **Status:** v1 is an invite-only copilot where the user opens each posting and submits the application manually. The live browser-apply engine (`browser-use` 1.0.11) is built and tested against an offline synthetic test bed, but it is OFF in v1 (`BROWSER__LIVE_APPLY=false`) and gated on process isolation plus infrastructure work (Lane G) before any real-site use. Job-board search and platform-session import are disabled server-side (`FEATURES__BOARD_SEARCH=false`, `FEATURES__SESSION_IMPORT=false`).
