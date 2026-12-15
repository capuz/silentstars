---
repo: "dogakocak/boss-katana-mcp"
name: "boss-katana-mcp"
description: "Say the tone, the knobs turn themselves: an MCP server + agent skill that sets BOSS KATANA Gen 3 tones from Claude Code, Codex CLI or Gemini CLI, live in BOSS TONE STUDIO"
readmeQualityOk: true
url: "https://github.com/dogakocak/boss-katana-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
topics: ["agent-skills", "boss-katana", "boss-tone-studio", "claude-code", "codex-cli", "gemini-cli", "guitar", "guitar-amp", "katana", "mcp"]
stars: 10
forks: 4
openIssues: 9
closedIssues: 1
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2026-10-22T06:55:24Z"
lastCommitAt: "2026-12-15T10:05:32Z"
lastReleaseAt: "2026-12-13T12:07:22Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 78
undervaluedScore: 45
maintainers: ["dogakocak", "karmasis-alicem-ozkara", "ac0z"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1429361612/186a7d84-617c-470f-8f26-806dfdf7bc13"
---

Talk to your **BOSS KATANA Gen 3** from [Claude Code](https://claude.com/claude-code),
[Codex CLI](https://github.com/openai/codex) or [Gemini CLI](https://github.com/google-gemini/gemini-cli).
Describe a tone and the knobs in **BOSS TONE STUDIO** move live, as if you had turned them yourself.
Then save it to a channel on the amp, keep it in a liveset, share it as a `.tsl` file, or ask what your footswitches
and pedals are set to do.

---

## Demo

### "write a thrash metal tone"

### "write blues tones with long sustain and delay"

## Install

### Experimental Gen 1 support

Local experimental presets are available for **Break Stuff, Douche Bag, Hot Dog
(heavy rhythm), and Livin’ It Up (delayed intro)**. Use
`katana_gen1_list_presets` to list them or `katana_gen1_apply_tone` to preview
(default: zero MIDI I/O). Livin It Up has read-only delay prerequisites.
See [song preset usage and limitations](https://github.com/dogakocak/boss-katana-mcp/blob/HEAD/docs/gen1-song-presets.md).
