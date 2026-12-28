---
repo: "merongivian/negasonic"
name: "negasonic"
description: "This ain't Sonic Pi, but it works on the browser: https://merongivian.github.io/negasonic/"
readmeQualityOk: true
url: "https://github.com/merongivian/negasonic"
homepage: "https://merongivian.github.io/negasonic/"
language: "Ruby"
languages: ["Ruby", "JavaScript"]
languagePcts: [70, 27]
topics: ["web-audio", "opal", "tonejs", "livecoding", "sonic-pi"]
stars: 87
forks: 3
openIssues: 1
closedIssues: 0
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2018-05-19T02:13:29Z"
lastCommitAt: "2026-12-28T14:29:58Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 70
undervaluedScore: 33
maintainers: ["merongivian"]
openGraphImageUrl: "https://opengraph.githubassets.com/8739d0e7ad75c961e29ff8f1cb774602777d914a05eabe0f110b2f769e3eae1d/merongivian/negasonic"
---

# Negasonic

Live code music in your browser with Ruby.

You write a song, press Cmd+Enter, and change it while it plays. Real CRuby, compiled to WebAssembly, works out
the notes, and [SunVox](https://warmplace.ru/soft/sunvox/) makes the sound. Everything runs inside the page.

```ruby
bpm 110

with_synth :drums do
  4.times { play :kick }
  cycle { 4.times { play :rest, :hat } }
end

with_fx :reverb, wet: 80 do
  with_synth :fm, volume: 60 do
    cycle(expand: 2) do
      play chord(:c, :maj7)
      play chord(:a3, :min7)
    end
  end
end
```

**[Try it in your browser](https://merongivian.github.io/negasonic/)**, with nothing to install.

**This is alpha software.** It has only been tried in Chrome.

## Examples

Open one, press ▶, and change it while it plays. The code behind the notes you hear is underlined.
