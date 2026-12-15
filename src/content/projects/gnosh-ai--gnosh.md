---
repo: "gnosh-ai/gnosh"
name: "gnosh"
description: "gnosh: an AI coding harness with the Gno VM inside, written from an empty repository"
readmeQualityOk: true
url: "https://github.com/gnosh-ai/gnosh"
language: "Go"
languages: ["Go"]
languagePcts: [89]
stars: 10
forks: 5
openIssues: 4
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 10
createdAt: "2026-11-15T07:06:03Z"
lastCommitAt: "2026-12-15T10:00:04Z"
lastReleaseAt: "2026-12-14T06:27:26Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 59
undervaluedScore: 48
maintainers: ["jaekwon"]
openGraphImageUrl: "https://opengraph.githubassets.com/5560fc86006d1e76e2672cc4306c6deb6a6102573a923d70595661f0b352ad11/gnosh-ai/gnosh"
---

# gnosh

An AI harness that thinks in Gno, built on [gno.land](https://gno.land).

gnosh sits between a person, a language model and the machine. The model
reads, edits and runs things under the person's rules, and it keeps its plan
in `mem`, in Gno, on disk. Each step of a task is a frame: when the step is
done and popped, its work leaves what the model is sent and its result stays,
the way a function's locals go when it returns. A new session starts from
what is still open.

This is gnosh written from scratch in Go. It is not a fork of anything.

## Where it stands

It runs. Built from this tree, it has answered prompts, used tools, asked
permission, planned and finished a task in `mem`, and popped frames against
a real model (Qwen 3.8 27B on llama.cpp). `tools/dev/remote-ci.sh` builds,
vets and tests every package from a clean copy.

Built:
