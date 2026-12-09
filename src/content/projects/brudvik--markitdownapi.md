---
repo: "brudvik/MarkItDownAPI"
name: "MarkItDownAPI"
description: "A Clean Architecture ASP.NET Core Web API that wraps Microsoft's MarkItDown Python library. Convert PDF, DOCX, PPTX, images, audio, and URLs to Markdown. Features CQRS pattern, FluentValidation, and IIS deployment support."
readmeQualityOk: true
url: "https://github.com/brudvik/MarkItDownAPI"
homepage: "https://www.brudvik.org/prosjekter/markitdownapi?utm_source=github.com"
language: "C#"
languages: ["C#", "PowerShell"]
languagePcts: [69, 31]
topics: ["markitdown", "markitdown-api"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-01T18:19:03Z"
lastCommitAt: "2026-12-09T17:11:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 30
maintainers: ["brudvik"]
openGraphImageUrl: "https://opengraph.githubassets.com/51234c3e85746f25c75ee1215b382a8115fadd53ffb5fddc4e6d8ba6afdfe379/brudvik/MarkItDownAPI"
---

# MarkItDown API

A C# ASP.NET Core Web API wrapper for Microsoft's [MarkItDown](https://github.com/microsoft/markitdown) Python library. Converts various document formats to Markdown.

Project page: [brudvik.org/prosjekter/markitdownapi](https://www.brudvik.org/prosjekter/markitdownapi?utm_source=github.com) · Article (in Norwegian): [running Python in-process with C#](https://www.brudvik.org/artikler/python-i-samme-prosess-som-csharp-markitdown-api?utm_source=github.com)

## Features

- **Clean Architecture**: Domain, Application, Infrastructure, and API layers
- **CQRS Pattern**: Commands and Queries with MediatR
- **File Conversion**: Upload files (PDF, DOCX, PPTX, XLSX, images, etc.) and get Markdown
- **URL Conversion**: Convert webpages and YouTube videos to Markdown
- **IIS Compatible**: Designed for Windows/IIS deployment
- **Python.NET Integration**: Direct Python integration without subprocess overhead
- **Scalar Documentation**: Interactive API documentation
