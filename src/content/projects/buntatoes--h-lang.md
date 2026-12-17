---
repo: "buntatoes/h-lang"
name: "h-lang"
description: "A hybrid high-level and low-level language for x86_64 and ARM. Built to scale up or down as you need it."
readmeQualityOk: true
url: "https://github.com/buntatoes/h-lang"
homepage: "https://h-lang.dev"
language: "Ruby"
languages: ["Ruby", "C"]
languagePcts: [53, 31]
topics: ["compiler", "linux", "llvm", "programming-language", "self-hosted", "systems-programming", "windows", "freebsd", "macos", "ai"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-12-01T02:56:35Z"
lastCommitAt: "2026-12-17T11:29:53Z"
lastReleaseAt: "2026-12-17T11:27:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 49
maintainers: ["buntatoes"]
openGraphImageUrl: "https://opengraph.githubassets.com/018a96fdedc13c1548715511c856c0015c9ab0710d33dc4df61f3bf1f3614251/buntatoes/h-lang"
discussionCount: 0
promoted: true
postedAt: "2026-12-11T02:38:24.581Z"
---

# H (`.hln`)

**The H Programming Language** — [h-lang.dev](https://h-lang.dev)

The language is **H**. `h-lang` is the name of this repository.

H is a compiled language with Ruby-inspired syntax, compile-time `nil` safety, and flexible memory control. It compiles ahead of time through LLVM (or C with `--backend c`) and supports garbage-collected application code alongside `@[nogc]` functions, scoped arenas, `--no-gc`, and `--freestanding` builds.

## Preview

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
