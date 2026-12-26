---
repo: "JaveleyQAQ/SQL-Injection-Scout"
name: "SQL-Injection-Scout"
description: "SQL Injection Scout is an extension for Burp Suite designed to help security researchers and developers detect and analyze SQL injection vulnerabilities. The extension provides rich configuration options and an intuitive user interface, making it easy for users to customize the scanning and analysis process."
originalDescription: "SQL Injection Scout 是一个用于 Burp Suite 的扩展，专为帮助安全研究人员和开发人员检测和分析 SQL 注入漏洞而设计。该扩展提供了丰富的配置选项和直观的用户界面，便于用户自定义扫描和分析过程。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/JaveleyQAQ/SQL-Injection-Scout"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["burp", "burp-extensions", "burp-plugin", "burpsuite", "sqlinject", "sqlinjection", "sqlinjectionattack"]
stars: 284
forks: 13
openIssues: 5
closedIssues: 17
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2025-01-03T08:42:22Z"
lastCommitAt: "2026-12-26T23:45:56Z"
lastReleaseAt: "2025-12-23T03:03:23Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 95
undervaluedScore: 20
maintainers: ["JaveleyQAQ"]
openGraphImageUrl: "https://opengraph.githubassets.com/ea00cbe14d269640a01185c10d8be1ab12bfa69fb46d75f00c12ce79c282c321/JaveleyQAQ/SQL-Injection-Scout"
---

# SQL Injection Scout

SQL Injection Scout is an extension for Burp Suite designed to help security researchers and developers detect and analyze SQL injection vulnerabilities. The extension provides rich configuration options and an intuitive user interface, making it easy for users to customize the scanning and analysis process.

---

## 💯 Features

- **Passive/Active SQL detection**: Supports `FUZZ` testing of parameters for all requests except `OPTIONS`, and supports form data formats such as `XML`, `JSON`, and `FORM`.
- **Minimal probing**: Reduces impact on the target by using minimal `payload` probes.
- **`Flag` response diff analysis**: Performs `diff` analysis on responses and automatically marks uninteresting (gray) and interesting (green) responses.
    - **✅: Marked as a response worth further analysis.**
    - **🔥: Marked as containing SQL injection.**
    - **`Error`: Marked as a response in which `SQL Error` information was detected in the `Response`.**
    - **`Max Params`: Marked as a request whose parameter count exceeds the configured limit.**
    - **`Skip URL`: Matches a URL rule configured for bypass in the settings.**
      - ....
