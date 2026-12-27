---
repo: "EmberRavager/AICustomerService"
name: "AICustomerService"
description: "An intelligent customer service system built on LangChain and FastAPI, supporting hybrid knowledge base retrieval, multi-turn conversations, and human takeover."
originalDescription: "基于 LangChain 和 FastAPI 的智能客服，支持知识库混合检索、多轮对话和人工接管。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/EmberRavager/AICustomerService"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [44, 35]
stars: 19
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-09-01T13:47:39Z"
lastCommitAt: "2026-12-27T07:48:27Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 29
maintainers: ["EmberRavager"]
openGraphImageUrl: "https://opengraph.githubassets.com/21727f89107cd3db23f2c230472f48f5aabeac89c093c537aa63bedb8ef815c3/EmberRavager/AICustomerService"
---

# AI Customer Service · Intelligent Customer Service

**From one question, “How many devices can these earphones connect to?”, see how an AI customer service agent that can handle customers is put together.**

Chatting is only the first step. Customers want answers backed by evidence, follow-up questions without repeating earlier context, and a smooth handoff to a human when needed. This project brings all three into one customer service workbench that can run locally.

[Local setup](#本地启动) · [Try a human takeover](#试一次人工接管) · [Search the knowledge base](#查知识库) · [Connect an existing website](#接入已有网站) · [API index](#接口索引)

## Follow a customer through

This demo uses a fictional product, the “Blue Whale Earphones.” Each time a new message arrives, there is an earlier question to answer before “how would the model respond?”
