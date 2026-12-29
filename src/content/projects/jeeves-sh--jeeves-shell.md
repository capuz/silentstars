---
repo: "jeeves-sh/jeeves-shell"
name: "jeeves-shell"
description: "Pythonic command runner, often used instead of `make`"
readmeQualityOk: true
url: "https://github.com/jeeves-sh/jeeves-shell"
homepage: "https://jeeves.sh"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["administration", "boilerplate", "linting", "make", "makefile", "python", "shell", "testing", "typer", "typer-cli"]
stars: 41
forks: 5
openIssues: 18
closedIssues: 18
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2021-10-09T09:51:33Z"
lastCommitAt: "2026-12-29T17:36:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero"]
healthScore: 90
undervaluedScore: 54
maintainers: ["anatoly-scherbakov"]
openGraphImageUrl: "https://opengraph.githubassets.com/3821b1658cf00413306bde591f52151d50a7ef5c82cc7c6dce7abaa110048a39/jeeves-sh/jeeves-shell"
---

# Jeeves Shell

A Pythonic replacement for GNU Make, with reusability and modularity added as a bonus.

Jeeves transforms your shell experience by enabling you to create custom Python-based shell commands to manage and automate your development workflows.

## Features

- **Custom Shell Commands**: Construct commands to build, compile, lint, format, test, deploy, and propel your projects forward.
- **Python-Powered**: Use Python for readable and maintainable workflows.
- **Rich Integrations**: Stylish command output with `rich` and `sh`.
- **Plugin System**: Share your setup across projects.

## Quick Start

Install with uv:

    uv add --dev 'jeeves-shell[all]'

Or with pip:

    pip install 'jeeves-shell[all]'

Run `j` in the active project environment, or write `uv run j`.

## Example

Create a file named `jeeves.py` in the root of your project.

```python
import rich
import sh

def hi():
    """Hello world."""
    user_name = sh.whoami().strip()
    machine = sh.uname('-a').strip()

    rich.print(f'Hello [b]{user_name}[/b]!')
    rich.print(f'This code is running on: [b]{machine}[/b]!')
```

Then run it in your shell:

```shell
j hi
```

This prints something like:
