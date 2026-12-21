---
repo: "Varundakh/phishguard"
name: "phishguard"
description: "\"Intelligent Phishing URL & Website Risk Analyzer\""
readmeQualityOk: true
url: "https://github.com/Varundakh/phishguard"
language: "Python"
languages: ["Python"]
languagePcts: [59]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-08-17T15:36:15Z"
lastCommitAt: "2026-12-21T14:41:11Z"
lastReleaseAt: "2026-11-21T11:18:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 55
undervaluedScore: 4
maintainers: ["Varundakh"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f76c1587aa4e3993b6a579dc6d4f2d0bd7200a3a65084ab685a28e289486e61/Varundakh/phishguard"
---

# PhishGuard - Main README
# Complete project documentation

# PhishGuard 🛡️ - Intelligent Phishing URL & Website Risk Analyzer

**PhishGuard** is a production-style cybersecurity application that analyzes URLs and estimates their phishing risk level using rule-based detection and optional machine learning classification.

## 🎯 Features

### Core Functionality
- **URL Analysis Engine**: Extract and analyze 15+ security features from URLs
- **Risk Scoring**: Transparent 0-100 risk score with explainable indicators
- **Real-time Detection**: Rule-based detection of phishing characteristics
- **Scan History**: SQLite database stores all scans for historical analysis
- **RESTful API**: Clean FastAPI endpoints for programmatic access
- **Professional Dashboard**: Dark-themed cybersecurity interface

### Security Features Analyzed
- IP address usage vs. domain names
- HTTPS/HTTP protocol detection
- Suspicious keyword detection (login, verify, confirm, etc.)
- Excessive subdomains and URL structure analysis
- Punycode/IDN domain detection
- URL shortener detection
- Suspicious query parameters
- Special character analysis
- URL length analysis
- And more...
