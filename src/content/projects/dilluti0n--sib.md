---
repo: "dilluti0n/sib"
name: "sib"
description: "Sibylline Books"
readmeQualityOk: true
url: "https://github.com/dilluti0n/sib"
homepage: "https://git.dilluti0n.com/sib.git/"
language: "Shell"
languages: ["Shell"]
languagePcts: [63]
stars: 11
forks: 1
openIssues: 13
closedIssues: 16
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-16T14:20:43Z"
lastCommitAt: "2026-12-27T16:45:30Z"
lastReleaseAt: "2026-08-16T15:26:05Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 89
undervaluedScore: 52
maintainers: ["dilluti0n"]
openGraphImageUrl: "https://opengraph.githubassets.com/7dac33b18bff770e4a5f09f0f08349acb75677ceef610323f4dbb94bf02f82bc/dilluti0n/sib"
---

# Sib

An LLM client built on Git.

```console
$ sib ask <<<'Name a text editor. One word.'
Vim
$ sib save vim
Saved f0ef72f to vim
$ sib ask -rp HEAD~1
Vim
$ sib ask -rp HEAD~1
Vim
$ EDITOR='sed -i s/Vim/Emacs/' sib edit HEAD
8ab5a6cab6e6793d53042c06d7edb34ccfcabad1
$ sib log --graph --all
b202035 message: user: Name a text editor. One word.
├─f0ef72f (vim) message: assistant: Vim
└─8ab5a6c (HEAD, scratch) message: assistant: Emacs
```

It [refused to say
Emacs](https://x.com/dilluti0n/status/2137219202662719560), so I
edited the reply.

`~/.sib` is a plain Git repository, and each message is a commit:

```console
$ git -C ~/.sib show HEAD:content
Emacs
```

Sib can run bash commands too :)

These days I do pretty much everything on my computer through
`sibwebd`, Sib's web UI. Turns out all you need is a bash tool and a
Linux box.

## Install

Needs bash, git, [jq](https://jqlang.org/) and curl, and Go to build.

    git clone https://git.dilluti0n.com/sib.git && cd sib
    make PREFIX="$HOME/.local" install   # or: sudo make install
    sib init

Then [connect a subscription or API key](https://github.com/dilluti0n/sib/blob/HEAD/Documentation/Setup.rst#auth).
