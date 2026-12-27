---
repo: "sioaeko/NLLB_translator"
name: "NLLB_translator"
description: "Multi-engine neural translator across 200 languages — local NLLB-200 / MADLAD / Ollama + free Gemini/Groq APIs. FastAPI + Next.js."
readmeQualityOk: true
url: "https://github.com/sioaeko/NLLB_translator"
homepage: "https://huggingface.co/spaces/Asanari/nllb-translator"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [60, 34]
topics: ["ai", "gradio", "nllb", "nllb200", "translator", "meta", "translate", "juypter-notebook", "python", "ctranslate2"]
stars: 19
forks: 5
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2024-04-16T13:44:51Z"
lastCommitAt: "2026-12-27T15:28:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 42
maintainers: ["sioaeko"]
openGraphImageUrl: "https://opengraph.githubassets.com/215434cce40a19b035ae2df7cfc26c40663d33d5e51aab2b156849fcef744865/sioaeko/NLLB_translator"
---

# NLLB Translator

**A multi-engine translator across 200 languages — open models on your own server, or cloud models with your own key, all from one clean UI.**

---

Pick the translation **engine per request**: **NLLB-200**, Tencent's **Hy-MT2**, **TranslateGemma 4B**, **Qwen3.5 2B**, and **Qwen3 1.7B** run inside the Space (no third-party API or key needed). TranslateGemma and the two small Qwen models use a bundled Ollama server. Cloud models — **Gemini**, **Qwen** and **GPT-OSS** on Groq, anything on **OpenRouter**, or OpenAI's low-cost **GPT-6 Luna** — work with your own key. A FastAPI backend with a small provider registry does the routing; a Next.js + Tailwind frontend puts it all on one surface.

> This is a v2 rebuild of the original Gradio-based NLLB translator, re-architected into a multi-engine FastAPI + Next.js web app.
