---
repo: "Greatbeing/Aesthetics-OS"
name: "Aesthetics-OS"
description: "An aesthetic operating system that refuses: three red lines + end-to-end generate→judge→iterate loop + Euler's five lenses (hue phase / Fourier phase / PC / Gabor / golden spiral). Agent Skill; no praise without inspecting the actual output."
originalDescription: "会拒绝的审美操作系统：三条红线 + 端到端生成→审判→迭代闭环 + 欧拉五透镜（色相相位/傅里叶相位/PC/Gabor/黄金螺线）。Agent Skill，不看实际成品不许说好看。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Greatbeing/Aesthetics-OS"
homepage: "https://greatbeing.github.io/Aesthetics-OS/"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["aesthetics", "agent-skill", "art-history", "chinese-aesthetics", "design-review", "prompt-engineering", "typography", "ui-design", "visual-design", "closed-loop"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-19T00:12:57Z"
lastCommitAt: "2026-12-07T12:28:07Z"
lastReleaseAt: "2026-12-03T14:07:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 56
maintainers: ["Greatbeing"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f6c75392570d8b91062e221d8fb4b7844b9755f4c3acdee9074105ccc52ed8b/Greatbeing/Aesthetics-OS"
---

---

## Current status: it still refuses

**This is not a selling point, it's progress.** The refusal below is real. It shows that the system does not yet get things right on the first try.

Verbatim output of `aos.py verdict` on a real project. When the evidence is insufficient, the interface does not contain the word "passed":

```
⛔ Refused to issue "aesthetic pass":
   - Aesthetic proposition (write one sentence with propose)
   - Taste brief missing purpose, audience, refusal mechanism, signature action, decisions 0/3, non-goals <2, reference evidence
   - Finished-artifact evidence 0 (need ≥2, covering different breakpoints or states)
   - Latest artifact has no quality critique (critique): structure tested ≠ quality evaluated
   - Aesthetic conclusion rationale under 20 characters (currently 19)
No conclusion issued. Can only say "technically passed, aesthetic tentative."
```

Each refusal keeps its reasons in the project state, and the next generation carries those reasons forward. **A refusal is a training signal, not an acceptance ritual.**
