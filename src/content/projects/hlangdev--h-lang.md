---
repo: "hlangdev/h-lang"
name: "h-lang"
description: "A hybrid high-level and low-level language for x86_64 and ARM. Built to scale up or down as you need it."
readmeQualityOk: true
url: "https://github.com/hlangdev/h-lang"
homepage: "https://h-lang.dev"
language: "Ruby"
languages: ["Ruby", "C"]
languagePcts: [53, 31]
topics: ["compiler", "linux", "llvm", "programming-language", "self-hosted", "systems-programming", "windows", "freebsd", "macos", "ai"]
stars: 19
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-12-01T02:56:35Z"
lastCommitAt: "2026-12-18T10:52:03Z"
lastReleaseAt: "2026-12-17T11:27:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 49
maintainers: ["buntatoes"]
openGraphImageUrl: "https://opengraph.githubassets.com/742283a88bc246a31930501bcdd3b6549a934ae23a876a0e9a1660bfc97cdc29/hlangdev/h-lang"
discussionCount: 0
promoted: true
postedAt: "2026-12-11T02:38:24.581Z"
---

# H (`.hln`)

The **H** programming language ([h-lang.dev](https://h-lang.dev)). `h-lang` is the name of this repository.

H is a statically typed language that compiles ahead of time to native code through LLVM or C (`--backend c`). It uses Ruby-style block syntax, enforces compile-time `nil` checking, and combines default garbage collection with opt-in `@[nogc]`, scoped arena, `--no-gc`, and `--freestanding` modes.

## Example

```ruby
struct Vec2
  x: F64
  y: F64

  @[nogc]
  def +(other: Vec2) -> Vec2
    Vec2.new(@x + other.x, @y + other.y)
  end

  @[nogc]
  def length_sq() -> F64
    @x * @x + @y * @y
  end
end

def find_label(id: I32) -> String?
  if id == 1
    return "player"
  end
  nil
end

def main() -> I32
  pos = Vec2.new(3.0, 4.0) + Vec2.new(1.0, -1.0)
  label = find_label(1) ?? "unknown"

  total = 0
  for i in 1..=5
    total += i
  end

  puts("#{label}: pos=(#{pos.x}, #{pos.y}) len2=#{pos.length_sq} sum=#{total}")
  0
end
```

Run it with `hlc run sample.hln` (output: `player: pos=(4, 3) len2=25 sum=15`).
