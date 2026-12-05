---
repo: "r-uby-dev/llm"
name: "llm"
description: "An agentic runtime for system programmers - in Ruby."
readmeQualityOk: true
url: "https://github.com/r-uby-dev/llm"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
topics: ["ai", "llm", "llm-agents", "llm-framework", "llm-frameworks", "llms", "ruby-lib", "ruby-library", "a2a", "a2a-client"]
stars: 142
forks: 21
openIssues: 2
closedIssues: 108
watchers: 5
contributors: 19
recentReleases: 0
createdAt: "2024-10-03T14:12:21Z"
lastCommitAt: "2026-12-05T19:37:03Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 44
maintainers: ["altruby", "r-uby-dev[bot]", "badrisatyam1-ctrl"]
openGraphImageUrl: "https://opengraph.githubassets.com/87a18e4e458b3383949500929b01b3cc94daa60f3292b5c0eef9e8b6b972aa37/r-uby-dev/llm"
---

<img
      src="https://raw.githubusercontent.com/r-uby-dev/llm/HEAD/rubydev.svg"
      width="400"
      height="200"
      border="0"
      alt="a r.uby.dev project"
     >

> An agentic runtime for system programmers - in Ruby.

The runtime supports concurrent and parallel tool execution.  
15+ providers.  

Parallel execution is provided by Ractor, and the
fork system call.  
Concurrent execution is provided by Thread, Fiber, and 
the 'async' gem (optional).

Works with ActiveRecord, and Sequel.  
Works with and without Rails.  

It requires nothing but Ruby's standard library.  
It can be extended with optional, opt-in dependencies.

It ships builtin tools that are loaded on-demand.  
All builtin tools and MCP/A2A tools are Ractor-safe **by default**.

## Install

##### v17

The v17 series requires Ruby 3.4 or later. <br>
This version works with older rubies and dependencies (ie: json v2).

```bash
gem install llm.rb -v 17.0.1
```

##### Latest (v22)

v22 is the recommended release.  
Requires Ruby4+, JSON v3, and the latest versions of 
ActiveRecord|Sequel (optional).

```bash
gem install llm.rb
```
