---
repo: "Vladimir-Human/humanizer-ru"
name: "humanizer-ru"
description: "Makes Russian text produced by a neural network sound natural, checks numbers, dates and quotes, removes hidden characters, and reduces the risk of flagging by the Antiplagiat service and AI detectors. Works in the browser, in a regular chat, and in Claude Code, Codex, Cursor, and Gemini CLI."
originalDescription: "Делает русский текст после нейросети живым, сверяет числа, даты и цитаты, убирает скрытые символы и снижает риск «Антиплагиата» и ИИ-детекторов. Работает в браузере, обычном чате и Claude Code, Codex, Cursor, Gemini CLI."
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/Vladimir-Human/humanizer-ru"
homepage: "https://vladimir-human.github.io/humanizer-ru/"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [67, 24]
topics: ["humanizer", "russian", "agent-skills", "claude-skill", "russian-language", "claude-code", "cursor", "ai-writing", "codex", "editing"]
stars: 192
forks: 13
openIssues: 0
closedIssues: 17
watchers: 4
contributors: 3
recentReleases: 9
createdAt: "2026-01-21T15:02:29Z"
lastCommitAt: "2026-12-27T10:34:09Z"
lastReleaseAt: "2026-11-05T10:18:10Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 45
maintainers: ["Vladimir-Human", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1139128402/c40f1e55-5b32-4c37-8319-3233b844f9ea"
discussionCount: 5
---

# humanizer-ru

The skill helps rewrite a Russian draft without bureaucratic phrasing and neural-network clichés.
In the browser, you can check the style of a single text or compare an edit with the source.

[Check style](https://vladimir-human.github.io/humanizer-ru/check/) · [Verify facts](https://vladimir-human.github.io/humanizer-ru/sverka/) · [Get a prompt for chat](https://vladimir-human.github.io/humanizer-ru/sverka/#step1) · [Install the skill](#установка) · [English](https://github.com/Vladimir-Human/humanizer-ru/blob/HEAD/README.en.md)

## Example

> Before: Если бюджет согласуют, осуществят оптимизацию маршрутов.
>
> After: Если бюджет согласуют, маршруты оптимизируют.

Instead of “осуществят оптимизацию” (“will carry out the optimization”), only one verb remains. The condition is preserved. Who will handle the routes, the author did not say.

For Claude Code, Codex, Cursor, Gemini CLI, and other agents that support [Agent Skills](https://agentskills.io):

```sh
npx skills add Vladimir-Human/humanizer-ru
```
