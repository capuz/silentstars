---
repo: "zoolutions/phlex-reactive"
name: "phlex-reactive"
description: "Reactive Phlex components for Rails — Livewire-style actions and live cross-tab updates, without Stimulus boilerplate."
readmeQualityOk: true
url: "https://github.com/zoolutions/phlex-reactive"
homepage: "https://zoolutions.github.io/phlex-reactive/"
language: "Ruby"
languages: ["Ruby", "JavaScript"]
languagePcts: [57, 43]
topics: ["hotwire", "phlex", "rails", "reactive", "ruby", "turbo", "pgbus"]
stars: 68
forks: 3
openIssues: 2
closedIssues: 208
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-20T15:26:19Z"
lastCommitAt: "2026-12-01T11:56:41Z"
lastReleaseAt: "2026-06-27T10:30:01Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 37
maintainers: ["mhenrixon"]
openGraphImageUrl: "https://opengraph.githubassets.com/0048501c2590ed545d7ffe3c1fd300a2f7771fce38cedc62c99cb3ade7a41c6f/zoolutions/phlex-reactive"
discussionCount: 0
---

# phlex-reactive

**Reactive [Phlex](https://www.phlex.fun) components for Rails — Livewire-style
actions and live cross-tab updates, without writing Stimulus controllers or
hand-picking Turbo Stream targets.**

📖 **[Full documentation](https://phlex-reactive.zoolutions.llc)**

```ruby
class Counter < ApplicationComponent
  include Phlex::Reactive::Component   # pulls in Streamable too

  reactive_state :count
  action :increment
  action :decrement

  def initialize(count: 0) = @count = count
  def id = "counter"

  def increment = @count += 1
  def decrement = @count -= 1

  def view_template
    div(**reactive_root) do
      button(**on(:decrement)) { "−" }
      span { @count }
      button(**on(:increment)) { "+" }
    end
  end
end
```

That's the whole counter. **No Stimulus controller. No `.turbo_stream.erb`. No
route. No hand-picked target.** Click `+` and the count updates in place.

---

## Why

Stimulus + Turbo are powerful but tedious. A single interactive widget means a
Stimulus controller, a `data-*` soup, a `.turbo_stream.erb` view, a controller
action, and a hand-picked `dom_id` target — repeated for every feature. The
mental model is "wire everything by hand."
