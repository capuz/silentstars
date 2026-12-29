---
repo: "nikosdion/joomla-mcp-php"
name: "joomla-mcp-php"
description: "An MCP server for Joomla 5 and later, written in PHP"
readmeQualityOk: true
url: "https://github.com/nikosdion/joomla-mcp-php"
language: "PHP"
languages: ["PHP"]
languagePcts: [97]
stars: 15
forks: 10
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-08-13T15:59:37Z"
lastCommitAt: "2026-12-29T11:26:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 91
undervaluedScore: 69
maintainers: ["nikosdion"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbe09d4bf1d361bb36128fce2efa199e2329d9e64d112eefef40666c85891a7d/nikosdion/joomla-mcp-php"
---

# MCP4Joomla

A STDIO [Model Context Protocol](https://modelcontextprotocol.io/) (MCP) server for Joomla, written in PHP.

**Quick facts**

* Runs on: your computer
* MCP transport: STDIO
* Usable with local AI Tools (e.g. Claude Code): ✅ Yes
* Usable with hosted AI Tools (e.g. ChatGPT): ❌ No

> **Tip**
>
> If you're looking for an MCP server which can be used with hosted AI tools, please see [`MCP4j`](https://github.com/nikosdion/mcp4j).

## What is this?

An [MCP (Model Context Protocol)](https://en.wikipedia.org/wiki/Model_Context_Protocol) server allows a large language model (LLM, also known as “AI”) to interact with external software.

This MCP server is an implementation of the MCP protocol for Joomla 5 and later. It sits between your LLM and your Joomla installation, allowing the LLM to interact with your Joomla installation. The ultimate goal is to make Joomla a first-class citizen in LLMs, allowing you to build and manage your Joomla sites using LLMs without having to write any code or take any manual steps.

The MCP server covers the core Joomla web services, but also some Akeeba extensions. This repository is not affiliated with or endorsed by Akeeba Ltd.
