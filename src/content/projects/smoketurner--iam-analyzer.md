---
repo: "smoketurner/iam-analyzer"
name: "iam-analyzer"
description: "IAM policy analyzer"
readmeQualityOk: true
url: "https://github.com/smoketurner/iam-analyzer"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 9
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-12-20T23:30:54Z"
lastCommitAt: "2026-12-04T04:43:22Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 39
maintainers: ["jplock"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ed793ee6eecb95fd208ec518e7ae67297a235dfc212d58907c92c585f84fa2b/smoketurner/iam-analyzer"
---

# IAM Analyzer

A Rust CLI tool and library for evaluating AWS IAM policies with detailed reasoning.

## Description

IAM Analyzer implements the exact AWS IAM policy evaluation logic, allowing you to test whether an IAM action will be allowed, explicitly denied, or implicitly denied based on your policies - without making actual AWS API calls.

## Features

- **Complete IAM Evaluation Logic** - Implements the full AWS IAM policy evaluation flow
- **All 7 Policy Types Supported**:
  - Service Control Policies (SCPs)
  - Resource Control Policies (RCPs)
  - VPC Endpoint Policies
  - Identity-based Policies
  - Resource-based Policies
  - Permission Boundaries
  - Session Policies
- **49 Global Condition Keys** - Full support for AWS global condition keys
- **Cross-Account Evaluation** - Correctly handles same-account and cross-account access scenarios
- **Organization Hierarchy** - Evaluates SCP/RCP hierarchies (root -> OUs -> account)
- **Multiple Output Formats** - Text, summary, JSON, and quiet modes
- **Detailed Reasoning** - Shows step-by-step evaluation decisions
- **Auto-Detection** - Automatically extracts account, region, and cross-account status from ARNs
