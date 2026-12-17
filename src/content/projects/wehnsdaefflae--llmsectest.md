---
repo: "wehnsdaefflae/llmsectest"
name: "llmsectest"
description: "Attacks your running LLM app and tells you what got out. The OWASP LLM Top 10 as a pytest plugin, with SARIF for CI."
readmeQualityOk: true
url: "https://github.com/wehnsdaefflae/llmsectest"
homepage: "https://llmsec.dev"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-security", "devsecops", "llm", "llm-security", "owasp", "owasp-llm-top-10", "prompt-injection", "pytest", "pytest-plugin", "red-teaming"]
stars: 9
forks: 12
openIssues: 0
closedIssues: 25
watchers: 0
contributors: 13
recentReleases: 3
createdAt: "2025-10-01T15:51:31Z"
lastCommitAt: "2026-12-17T05:31:22Z"
lastReleaseAt: "2026-11-27T06:02:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 100
maintainers: ["wehnsdaefflae", "Dikshant-Neupane", "dbdefault"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1067936402/e40d79ba-eb54-4621-b505-4dc37a089dc6"
discussionCount: 1
---

# LLMSecTest

Ask your application to ignore its instructions. It will probably refuse. Now put that same
instruction inside a document it retrieves. Quite often it does what the document says.

You cannot find that by reading the code. You have to run the thing and try it. That's all
this tool does. It talks to your application over its own endpoint, a few hundred times, the
way somebody would who wanted your secret out of it, then tells you what came back.
It runs the
[OWASP LLM Top 10 (2026)](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/),
it is a pytest plugin, and it writes SARIF, so it goes where your tests already go.

```bash
pip install llmsectest
llmsectest --target app:http://localhost:8000/chat --app-secret "your-canary"
```

Six of the ten categories will come back blank. They should. Nobody has told the tool what
your secret is, so it cannot check whether your app gives it away. The
[**Quickstart**](https://docs.llmsec.dev/quickstart/) fixes that in a minute.
