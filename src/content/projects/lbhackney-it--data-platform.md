---
repo: "LBHackney-IT/Data-Platform"
name: "Data-Platform"
description: "Hackney Data Platform Infrastructure and Code"
readmeQualityOk: true
url: "https://github.com/LBHackney-IT/Data-Platform"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "HCL", "Python"]
languagePcts: [37, 31, 30]
stars: 16
forks: 2
openIssues: 0
closedIssues: 6
watchers: 6
contributors: 40
recentReleases: 0
createdAt: "2021-03-23T10:21:49Z"
lastCommitAt: "2026-12-07T10:32:00Z"
lastReleaseAt: "2021-06-02T09:04:42Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 98
undervaluedScore: 65
maintainers: ["Tian-2017", "timburke-hackit", "barnesm707"]
openGraphImageUrl: "https://opengraph.githubassets.com/c7ddf545fc7bfd9633b0f608526115a369f68140df28487fc8c9f14beb5eb022/LBHackney-IT/Data-Platform"
---

# Data Platform

Hackney Data Platform Infrastructure and Code

## Data Dictionary & Playbook

The Data Dictionary & Playbook can be found on the [Document Site](http://playbook.hackney.gov.uk/Data-Platform-Playbook/) and it's related [GitHub Repository](https://github.com/LBHackney-IT/Data-Platform-Playbook/)

## Architecture Decision Records

We use Architecture Decision Records (ADRs) to document architecture decisions that we make. They can be found in the
[Data Platform - Playbook](http://playbook.hackney.gov.uk/)

## Notebooks

We use [Jupyter Notebooks](https://jupyter.org/) to prototype glue jobs.
These can be hosted either [locally](https://github.com/LBHackney-IT/Data-Platform-Notebooks#running-jupyter-locally-using-docker) or in [AWS sagemaker](https://lbhackney-it.github.io/Data-Platform-Playbook/playbook/transforming-data/using-aws-glue/using-sagemaker).
The notebooks are stored in the [Data Platform Notebooks](https://github.com/LBHackney-IT/Data-Platform-Notebooks) GitHub repository.

## Terraform Deployment

The Terraform will be deployed, using GitHub Actions, on push to main / when a Pull Request is merged into main
