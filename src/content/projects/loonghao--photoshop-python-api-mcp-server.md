---
repo: "loonghao/photoshop-python-api-mcp-server"
name: "photoshop-python-api-mcp-server"
description: "A Model Context Protocol (MCP) server that interfaces with Adobe Photoshop's Python API. Enables LLMs to execute image editing operations, automate workflows, and manage Photoshop tasks through structured commands and context-aware interactions."
readmeQualityOk: true
url: "https://github.com/loonghao/photoshop-python-api-mcp-server"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 369
forks: 32
openIssues: 3
closedIssues: 8
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2025-01-05T17:28:03Z"
lastCommitAt: "2026-12-27T10:36:08Z"
lastReleaseAt: "2025-06-30T13:34:03Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 31
maintainers: ["loonghao", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8dad12c130ca30db7e22f9195db0133797505e6843cf717868c438e0a5865f6/loonghao/photoshop-python-api-mcp-server"
---

# Photoshop MCP Server

> **⚠️ WINDOWS ONLY**: This server only works on Windows operating systems due to its dependency on Windows-specific COM interfaces.

A Model Context Protocol (MCP) server for Photoshop integration using photoshop-python-api.

English | [简体中文](https://github.com/loonghao/photoshop-python-api-mcp-server/blob/HEAD/README_zh.md)

## Overview

This project provides a bridge between the Model Context Protocol (MCP) and Adobe Photoshop, allowing AI assistants and other MCP clients to control Photoshop programmatically.

### What Can It Do?

With this MCP server, AI assistants can:

- Create, open, and save Photoshop documents
- Create and manipulate layers (text, solid color, etc.)
- Get information about the Photoshop session and documents
- Apply effects and adjustments to images
- And much more!

## Requirements

### System Requirements

- **🔴 WINDOWS OS ONLY**: This server ONLY works on Windows operating systems
  - The server relies on Windows-specific COM interfaces to communicate with Photoshop
  - macOS and Linux are NOT supported and CANNOT run this software
