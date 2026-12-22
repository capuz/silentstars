---
repo: "alekseysotnikov/buran"
name: "buran"
description: "RSS/Atom Feed Parsing and Generating for Clojure. Bidirectional. Data-driven."
readmeQualityOk: true
url: "https://github.com/alekseysotnikov/buran"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [95]
topics: ["clojure", "rss", "atom", "feed", "rss-reader", "rss-aggregator", "rss-parser", "feed-reader", "feed-parser", "feed-generator"]
stars: 33
forks: 1
openIssues: 0
closedIssues: 8
watchers: 2
contributors: 1
recentReleases: 2
createdAt: "2018-08-15T19:41:28Z"
lastCommitAt: "2026-12-22T08:55:02Z"
lastReleaseAt: "2026-12-21T20:39:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 58
maintainers: ["alekseysotnikov", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/513af642c80b44a8da89400dcc24470ad4da256d43615862de0c287eeafc62a8/alekseysotnikov/buran"
discussionCount: 0
---

> Buran (meaning "Snowstorm" or "Blizzard") was the first spaceplane to be produced as part of the Soviet/Russian Buran programme. [Wikipedia](https://en.wikipedia.org/wiki/Buran_(spacecraft))

# Buran 🌀
**Parse and generate RSS/Atom feeds in Clojure**

Buran is a bidirectional feed library: parse any RSS/Atom feed into Clojure data structures, transform them with standard functions, and produce feeds in any format. Built on [ROME Tools](https://rometools.github.io/rome/) with a data-driven approach.

Buran can be used as an aggregator for various feed formats, converting them into regular Clojure data structures. When consuming a feed, Buran creates a map, which can be read or manipulated using regular functions such as ```filter```, ```sort```, ```assoc```, ```dissoc```, and more. After the modifications, Buran can generate your own feed, for example, in a different format (RSS 2.0, 1.0, 0.9x or Atom 1.0, 0.3).
