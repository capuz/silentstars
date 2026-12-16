---
repo: "MobinaSafarirad/career-guidance"
name: "career-guidance"
description: "Answer 10 questions, rate your skills, and get a data based job recommendation with a clear career roadmap. No cloud, no tracking, just Python."
readmeQualityOk: true
url: "https://github.com/MobinaSafarirad/career-guidance"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-11T18:13:32Z"
lastCommitAt: "2026-12-16T16:24:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 37
maintainers: ["MobinaSafarirad", "asadi610", "gabrettie"]
openGraphImageUrl: "https://opengraph.githubassets.com/546f864527f884ff44c7955ab09f2813a889c6d018bf27b3c7c8c53fe32507e2/MobinaSafarirad/career-guidance"
---

# Career Guidance System

A Python program that recommends jobs based on your **personality type** and **self‑rated skills**.  
Answers 10 questions, slides a few bars, and instantly gets a career roadmap + market scores.

## Features

- 10‑question personality test (analytical, creative, social, leadership)
- Skill self‑assessment (0–10) for 5 areas: analytical, logic, creativity, communication, leadership
- Machine learning model (regression model) predicts the most suitable job
- Shows a career roadmap from junior to executive level
- Displays a market demand score (0–100) for each job
- Clean, offline GUI built with Tkinter
- Model persists – trains once, reuses later

## Requirements

- Python 3.7+
- Tkinter
- scikit‑learn
- pandas
- joblib

## Installation

**Using Virtual Environment (Recommended)**

Create a virtual environment:
```bash
python3 -m venv venv
```

Activate the virtual environment:

- On macOS/Linux:
  ```bash
  source venv/bin/activate
  ```
- On Windows:
  ```bash
  venv\Scripts\activate
  ```

Install Python dependencies:
```bash
pip install -r requirements.txt
```

When you're done, deactivate the virtual environment:
```bash
deactivate
```
