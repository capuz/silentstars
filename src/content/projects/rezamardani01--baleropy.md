---
repo: "rezamardani01/Baleropy"
name: "Baleropy"
description: "A lightweight and developer-friendly Python library for building bots on the Bale messaging platform."
readmeQualityOk: true
url: "https://github.com/rezamardani01/Baleropy"
homepage: "https://rezamardani01.github.io/baleropy-docs"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["bale", "bot", "python", "sdk", "baleropy", "blae"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-11-04T03:38:06Z"
lastCommitAt: "2026-12-28T07:53:19Z"
lastReleaseAt: "2026-12-28T08:00:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 51
maintainers: ["rezamardani01"]
openGraphImageUrl: "https://opengraph.githubassets.com/1941d1d19cd53cfee84391f767f07df0cc1dfd5a0a757a9365b91413b2336fd5/rezamardani01/Baleropy"
---

# baleropy

## 0.4.0 · GitHub release

Install this release with Python 3.10+ and Git using
`python -m pip install "git+https://github.com/rezamardani01/Baleropy.git@v0.4.0"`.
The standard PyPI command below installs the version published there.
Run `python -m examples.release_040` from the checkout for a fully mocked walkthrough.

[API coverage](https://github.com/rezamardani01/Baleropy/blob/HEAD/API_COVERAGE.md) · [Benchmarks](https://github.com/rezamardani01/Baleropy/blob/HEAD/BENCHMARK_RESULTS.md) · [Performance](https://github.com/rezamardani01/Baleropy/blob/HEAD/PERFORMANCE_REPORT.md) · [Migration](https://github.com/rezamardani01/Baleropy/blob/HEAD/CHANGELOG.md)

### Private topics and bot settings

Enable private topics with `await bot.set_my_settings(has_topics_enabled=True)`.
Call `topic = await bot.create_forum_topic(chat_id, "Orders")` in a private chat,
then `await bot.send_message(chat_id, "Ready", message_thread_id=topic.message_thread_id)`.
Use `@router.message(F.forum_topic_created)` to handle creation. Message answers inherit
the thread. Use the Bot method to send to a different thread.
