---
repo: "iyulab/FileFlux"
name: "FileFlux"
description: "Document processing library for .NET that turns PDF, DOCX, HWP, and other files into chunks for RAG"
readmeQualityOk: true
url: "https://github.com/iyulab/FileFlux"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["chunking", "document-processing", "dotnet", "pdf", "rag", "rust-ffi", "csharp", "iyulab", "flux-rag"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2025-09-02T02:07:45Z"
lastCommitAt: "2026-12-31T10:42:41Z"
lastReleaseAt: "2026-12-31T02:07:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 91
maintainers: ["zizixmas"]
openGraphImageUrl: "https://opengraph.githubassets.com/b708da3958c586915f71eb2d1c85a53416cf71ffb7c61dfa0a558fe271ac6cb6/iyulab/FileFlux"
---

# FileFlux

> .NET document processing library for RAG systems

## Overview

FileFlux is a .NET library that transforms various document formats into optimized chunks for RAG (Retrieval-Augmented Generation) systems. Built on high-performance Rust FFI libraries for document parsing.

### Key Features

- **5-Stage Stateful Pipeline**: Extract → Rule-Refine → LLM-Refine → Chunk → Enrich
- **Native Document Readers**: Rust FFI-based readers (Unpdf, Undoc, Unhwp). The native binaries ship inside the parser NuGet packages, pinned per FileFlux release; nothing is downloaded at run time
- **Multiple Document Formats**: PDF, DOCX, XLSX, PPTX, HWP, HWPX, Markdown, HTML, TXT, JSON, CSV
- **Chunking Strategies**: Auto, Sentence, Paragraph, Token, Hierarchical, Semantic (`ChunkingStrategies` — see [Chunking Strategies](#chunking-strategies)); no chunk is over `MaxChunkSize` tokens, a single long table row aside
- **Interface-Driven AI**: Define AI service interfaces, implement with your preferred provider
- **Document Graph**: Inter-chunk relationship tracking with sequential, hierarchical, and semantic edges
- **Structural Metadata**: HeadingPath, page numbers, ContextDependency scores for…
