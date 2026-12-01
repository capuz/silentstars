---
repo: "anandapurva55/agentic-claims-adjudication-aws"
name: "agentic-claims-adjudication-aws"
description: "Full-stack multi-agent AI for motor claims adjudication on AWS: Bedrock, Strands agents, QLoRA, RAG, MCP, AgentCore memory, guardrails, human in the loop. React, FastAPI, CDK."
readmeQualityOk: true
url: "https://github.com/anandapurva55/agentic-claims-adjudication-aws"
homepage: "https://anandapurva55.github.io/agentic-claims-adjudication-aws/"
language: "Python"
languages: ["Python"]
languagePcts: [77]
topics: ["agentic-ai", "amazon-bedrock", "aws", "aws-cdk", "fastapi", "guardrails", "human-in-the-loop", "insurance", "mcp", "qlora"]
stars: 55
forks: 11
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-15T09:32:06Z"
lastCommitAt: "2026-12-01T09:04:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 35
maintainers: ["anandapurva55", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8cb935b552cb21d83a5b18dc4a8c19973fe732e0d6ee4f31400fbf69a3566ea2/anandapurva55/agentic-claims-adjudication-aws"
---

# Agentic Motor Claims Adjudication on AWS: Full-Stack Multi-Agent AI with RAG, MCP, Memory, Guardrails, QLoRA Fine-Tuning and Human in the Loop

## Executive summary

When a car is damaged, a claims adjuster at the insurance company (the person who checks the claim) decides what to pay. That means going through the claim form, repair estimate, photo and policy wording, and a wrong call hurts either the insurer or the customer.

This project helps the adjuster do that. AI agents read the claim and check it against the policy, rules recommend approve, deny or refer along with the amount, and the adjuster makes the final call.

Four agents, orchestrated with **Strands Agents**, run on Claude and Amazon Nova models through **Amazon Bedrock**. Each has a defined role and only the tools it needs, with record and policy lookups through the **Model Context Protocol (MCP)** and policy clauses retrieved by **RAG**. **Amazon Bedrock AgentCore Memory** lets the agents recall lessons from adjusters' past corrections. We refined the prompts on 63 sample claims, then tested the system on 78 new ones.

**Results**
