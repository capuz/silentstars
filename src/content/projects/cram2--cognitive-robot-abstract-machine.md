---
repo: "cram2/cognitive_robot_abstract_machine"
name: "cognitive_robot_abstract_machine"
description: "A cognitive architecture for the entire stack of robotics"
readmeQualityOk: true
url: "https://github.com/cram2/cognitive_robot_abstract_machine"
homepage: "https://cram2.github.io/cognitive_robot_abstract_machine/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 29
forks: 68
openIssues: 30
closedIssues: 69
watchers: 2
contributors: 62
recentReleases: 0
createdAt: "2025-12-01T14:44:16Z"
lastCommitAt: "2026-12-07T13:59:57Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 68
maintainers: ["tomsch420", "MideDay", "LucaKro"]
openGraphImageUrl: "https://opengraph.githubassets.com/c18bc431e9480f706eb11495840493720d14fa6c476abda3299901219cc792e7/cram2/cognitive_robot_abstract_machine"
---

# Cognitive Robot Abstract Machine (CRAM)

Monorepo for the CRAM cognitive architecture. 

## Installation

### Clone the repo and its submodules
Pull the submodules:
```bash
git clone https://github.com/cram2/cognitive_robot_abstract_machine.git
cd cognitive_robot_abstract_machine
git submodule update --init --recursive
```

### CRAM Architecture Installation

To install the CRAM architecture, follow these steps:

Setup the Python venvironment:

```bash
sudo apt install -y virtualenv virtualenvwrapper && \
grep -qxF 'export WORKON_HOME=$HOME/.virtualenvs' ~/.bashrc || echo 'export WORKON_HOME=$HOME/.virtualenvs' >> ~/.bashrc && \
grep -qxF 'export VIRTUALENVWRAPPER_PYTHON=/usr/bin/python3' ~/.bashrc || echo 'export VIRTUALENVWRAPPER_PYTHON=/usr/bin/python3' >> ~/.bashrc && \
grep -qxF 'source /usr/share/virtualenvwrapper/virtualenvwrapper.sh' ~/.bashrc || echo 'source /usr/share/virtualenvwrapper/virtualenvwrapper.sh' >> ~/.bashrc && \
source ~/.bashrc && \
mkvirtualenv cram-env --system-site-packages
```
Activate / deactivate

```
workon cram-env
deactivate
```
