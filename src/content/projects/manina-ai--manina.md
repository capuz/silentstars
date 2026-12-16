---
repo: "Manina-AI/manina"
name: "manina"
description: "AI phone use that just works. Control real iPhones and Android phones with Manina's own phone-use model (Manina-4B-Lite) — one phone or many, for you or your AI agents."
readmeQualityOk: true
url: "https://github.com/Manina-AI/manina"
homepage: "https://manina.ai/cli"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["agent", "android", "cli", "iphone", "opencode", "phone-use", "airplay", "android-automation", "claude-code", "codex"]
stars: 153
forks: 20
openIssues: 21
closedIssues: 32
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-11-29T15:32:52Z"
lastCommitAt: "2026-12-16T16:42:00Z"
lastReleaseAt: "2026-12-10T15:25:39Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 92
undervaluedScore: 34
maintainers: ["onehumanbeing", "Mist-wu"]
openGraphImageUrl: "https://opengraph.githubassets.com/57ac8bd06df41019bd136f9d9e913c5d74e3d7f0e8f38d1eea2bd7f8d578bd53/Manina-AI/manina"
---

**AI phone use that just works.**

Control one real phone or many with Manina's own phone-use model — sign in and use it yourself, or hand it to coding and personal agents (`manina skill install`).

**[Try Manina-4B in browser → manina.ai/llm](https://manina.ai/llm?utm_source=github&utm_medium=readme&utm_content=manina)**

[manina.ai](https://manina.ai) · English · [简体中文](https://github.com/Manina-AI/manina/blob/HEAD/README.zh-CN.md)

## Quickstart: locate an element in 5 lines

Get an API key at [manina.ai/llm](https://manina.ai/llm?utm_source=github&utm_medium=readme&utm_content=manina), then send a screenshot and a plain-language target to `POST /v1/locate`:

```python
import base64, requests
img = base64.b64encode(open("screenshot.png", "rb").read()).decode()
r = requests.post("https://llm.manina.ai/v1/locate", json={"image": img, "text": "blue Login button"},
                  headers={"Authorization": "Bearer hsk_live_..."}).json()
print(r["point"] if r["on_screen"] else "not on screen")  # {'x': 1203, 'y': 330}
```
