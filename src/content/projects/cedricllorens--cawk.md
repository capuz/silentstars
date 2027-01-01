---
repo: "cedricllorens/cawk"
name: "cawk"
description: "cawk is a multi-supplier network configuration compliance checker/censor only based on the tuple (gawk,gmake,gm4) and AI ready"
readmeQualityOk: true
url: "https://github.com/cedricllorens/cawk"
language: "M4"
languages: ["M4", "Makefile", "Shell"]
languagePcts: [38, 32, 23]
topics: ["security-audit", "network", "checker", "nokia-sros", "ai-coding", "cisco", "compliance", "ekinops", "firewall", "fortinet"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 4
createdAt: "2024-02-01T17:10:44Z"
lastCommitAt: "2027-01-01T11:01:04Z"
lastReleaseAt: "2026-12-01T13:29:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 47
maintainers: ["cedricllorens", "cirdec-yogi"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/751468900/cc440ea5-f463-4a2b-864c-520af4f6a0f9"
discussionCount: 0
---

cawk reads the files of your routers, switches and firewalls.<br>
It shows what is wrong, how urgent it is, and hides your secrets before you share a file.

- **Safe:** cawk only reads files. It never connects to your devices.
- **Simple:** three GNU tools and text files. No server, no database to install.
- **Open:** a test is a short text file. You can read it, change it and add yours.
- **AI-ready:** cawk has been designed to be fully driven by AI.

## AI writes your tests and their demo configurations. cawk runs them without AI.

Open your AI tool in a copy of cawk **without your real configurations**, and ask:

```text
Read AGENTS.md first. Write a new cawk test for cisco-ios: "service pad" must not be configured.
Start from a similar test. Also create two configurations with fake data in confs/repo/confs.cisco-ios/:
conf_servicepad_ko fails the test, conf_servicepad_ok passes it.
Then run gmake tests_repo, gmake tests_check_nok and gmake check_test_repo.
```

You get the test **and its test bench**: a configuration that must fail and one that must pass.
