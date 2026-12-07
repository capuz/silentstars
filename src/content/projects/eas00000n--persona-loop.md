---
repo: "Eas00000n/persona-loop"
name: "persona-loop"
description: "A skill that tunes an AI character's persona to “sound like a person talking”: generate hundreds of samples → blind review by an agent → revise the persona → repeat. Tune an AI character's persona until it sounds human."
originalDescription: "把 AI 角色人设调到「像人在说话」的 skill：生成几百条样本 → agent 盲审 → 改人设 → 循环。Tune an AI character's persona until it sounds human."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Eas00000n/persona-loop"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-skills", "ai-character", "chatbot", "claude-code", "claude-skills", "evals", "llm", "persona", "prompt-engineering", "roleplay"]
stars: 127
forks: 14
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-06T09:39:11Z"
lastCommitAt: "2026-12-07T14:03:21Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 12
maintainers: ["Eas00000n"]
openGraphImageUrl: "https://opengraph.githubassets.com/f663dc7a0e5276d081c55e3495d0ccf815e2443a6494a91b927883944c64965a/Eas00000n/persona-loop"
---

# persona-loop

**An agent skill that tunes an AI character's persona until it “sounds like a real person talking.” Works with Claude Code, Codex, and others.** Chinese | [English](https://github.com/Eas00000n/persona-loop/blob/HEAD/README.en.md)

A persona can read beautifully on paper and still give itself away once it goes live: a “哎呀” in every line, three emoji in every reply, and a question at the end of every message. You can't see these flaws by reading the persona. You have to line up hundreds of replies side by side.

This skill doesn't help you “write” a persona. It runs hundreds of replies through the same model that's actually going live, has a reviewer agent that can't see the persona review them one by one blind, and then tells you which line in the persona caused each problem.

## See the results first

Same model, same message: a four-line first-draft persona (v0) versus the same persona after ten rounds of tuning (v8):
