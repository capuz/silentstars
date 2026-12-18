---
repo: "maproulette/docs"
name: "docs"
description: "A documentation site for learning MapRoulette."
readmeQualityOk: true
url: "https://github.com/maproulette/docs"
homepage: "https://learn.maproulette.org"
language: "SCSS"
languages: ["SCSS", "HTML"]
languagePcts: [72, 22]
stars: 5
forks: 8
openIssues: 10
closedIssues: 7
watchers: 4
contributors: 13
recentReleases: 0
createdAt: "2020-08-10T20:54:01Z"
lastCommitAt: "2026-12-18T05:39:55Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 86
undervaluedScore: 65
maintainers: ["jake-low", "CollinBeczak"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba065905d75409db581d5782d87da5048e287e4e4683c44d7bea55106de60154/maproulette/docs"
---

# MapRoulette Docs

Documentation site for MapRoulette.org 

If you would like to contribute to this documentation, thank you!
* If you want to fix a typo, update something that's out-of-date, or add a page or section on a new topic, please feel free to open a PR. Though if you want to add a new page or make large changes to existing content, you should probably open an issue first to gather feedback on your proposed changes.
* If you have a video or article we should link to, feel free to open an issue and we will look at the best way to include it.

## Technical Details

This site is built using [Jekyll](https://jekyllrb.com/), and deployed to GitHub Pages by a GitHub Actions workflow on every push to `main`.

To build the website and preview it locally:

1. Install the Ruby version listed in `mise.toml`. With [mise](https://mise.jdx.dev/), run `mise install`.
2. Run `bundle install` to install Jekyll and the other dependencies listed in the Gemfile.
3. Run `bundle exec jekyll serve` to build and serve the site.
4. Go to http://localhost:4000 in your browser.
