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
forks: 27
openIssues: 0
closedIssues: 125
watchers: 5
contributors: 25
recentReleases: 0
createdAt: "2024-10-03T14:12:21Z"
lastCommitAt: "2026-12-29T05:37:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 45
maintainers: ["altruby", "abhishekacharya200", "al-global-tech"]
openGraphImageUrl: "https://opengraph.githubassets.com/685ecd1777a7d1638147fa4a30318689aec178d92b6b8c16739a3641da92c2d6/r-uby-dev/llm"
---

<img
      src="https://raw.githubusercontent.com/r-uby-dev/llm/HEAD/rubydev.svg"
      width="400"
      height="200"
      border="0"
      alt="a r.uby.dev project"
     >

**Badges**

**Welcome**

> An agentic runtime for system programmers - in Ruby. 

A powerful AI runtime that requires nothing more than Ruby's standard library by default.  
It can be extended by optional dependencies that are loaded on-demand.

It can persist agent memory to the filesystem (no database or external deps needed).  
It can be extended with database support via both ActiveRecord and Sequel.     
It can be extended with [`curses`](https://rubygems.org/gems/curses/versions/1.7.0) for console support.       
  
It can intercept and modify a tool call before it happens.   
It can intercept and modify a message before it is sent.   

Its builtin tracers can trace an agent's footsteps from start to finish.  
It can be extended with your own tracer(s) (subclasses of [`LLM::Tracer`](https://r.uby.dev/api-docs/llm.rb/LLM/Tracer.html)).
