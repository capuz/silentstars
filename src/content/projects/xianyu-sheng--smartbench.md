---
repo: "xianyu-sheng/SmartBench"
name: "SmartBench"
description: "Evidence-constrained code diagnosis workbench: deterministic static analysis owns the source facts, an LLM may only propose hypotheses, and resolvers/validators decide whether a hypothesis can be bound back to real operations. Evidence that is insufficient stays unknown/abstained, so hallucination is suppressed by the architecture. Bugs have been found in real open-source projects (stunner #89 has been confirmed fixed upstream). Python."
originalDescription: "证据约束的代码诊断工作台：确定性静态分析拥有源码事实，LLM 只提假设，resolver/validator 决定能否绑定回真实操作——证据不足保持 unknown/abstained，从架构抑制幻觉。已在真实开源项目发现 bug（stunner #89 已被上游确认修复）。Python。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xianyu-sheng/SmartBench"
homepage: "https://xianyu-sheng.github.io/SmartBench/"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["benchmark", "code-analysis", "code-quality", "debate", "evidence-checking", "llm", "multi-agent", "python", "rag", "static-analysis"]
stars: 53
forks: 4
openIssues: 15
closedIssues: 23
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-04-13T12:23:51Z"
lastCommitAt: "2026-12-22T10:40:50Z"
lastReleaseAt: "2026-12-21T14:21:24Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 88
undervaluedScore: 45
maintainers: ["xianyu-sheng", "dependabot[bot]", "KeuqS"]
openGraphImageUrl: "https://opengraph.githubassets.com/28411f33cd3f8cede922e832c556f265fc673f6415c2cbde710eb653c9c9ebbe/xianyu-sheng/SmartBench"
---

# SmartBench

[English](https://github.com/xianyu-sheng/SmartBench/blob/HEAD/README.md) | [Chinese](https://github.com/xianyu-sheng/SmartBench/blob/HEAD/README_CN.md)

**Evidence-constrained code diagnosis.** Deterministic analyzers own the source facts; an LLM may only *propose* hypotheses; resolvers and validators decide whether a hypothesis can be bound back to real operations, types and control flow. Anything that cannot be bound stays `unknown` or `abstained` — it is never promoted to a finding.

> The trust boundary is the product: **a model can be wrong, but it cannot turn a wrong claim into a finding.**

### Highlights

- **50/50** regression snapshots pass (25 before/after cases).
- **6/6** controlled real-world concurrency / resource-lifetime cases verified.
- **6** upstream reports: qscan, stunner, sniproxy, Robyn, go-imap, webdav.
- Go type evidence: **40,650** items; internal grounding **22% → 81%**.
