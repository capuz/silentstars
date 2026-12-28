---
repo: "automate-the-things/go-trusted-platform"
name: "go-trusted-platform"
description: "Trusted computing platform with zero-trust SDN and continuous remote attestation of connected devices. Zero-touch provisioning, fleet management, policy server, Identity and Access Management, KMS and Secrets, bare metal, VM and container orchestration with workload attestation and more."
readmeQualityOk: true
url: "https://github.com/automate-the-things/go-trusted-platform"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["attestation", "provisioning", "security-automation", "tpm2", "automation", "trusted-computing", "trusted-execution", "trusted-platform-module", "confidential-computing", "policy-enforcement"]
stars: 25
forks: 4
openIssues: 226
closedIssues: 2069
watchers: 1
contributors: 2
recentReleases: 9
createdAt: "2024-06-18T13:45:54Z"
lastCommitAt: "2026-12-28T11:54:00Z"
lastReleaseAt: "2026-12-23T09:14:05Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "under_pressure"]
healthScore: 96
undervaluedScore: 68
maintainers: ["go-trusted-platform-agent[bot]", "dept-software-agent[bot]", "automatethethings-agent[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0a0bc2c4006904572993ff7c5c951de919b1073ff55cb612c6dd47cc630ef05/automate-the-things/go-trusted-platform"
---

# go-trusted-platform

The `Trusted Platform` is _platform software_ and tooling with a "batteries included" approach to building trusted, confidential computing platforms and networks.

## Status

The project is in alpha: every version tag so far is an `-alpha`, and interfaces and configuration can still change between them. [ROADMAP.md](https://github.com/automate-the-things/go-trusted-platform/blob/HEAD/ROADMAP.md) lists what is complete and what remains; [docs/SPEC.md](https://github.com/automate-the-things/go-trusted-platform/blob/HEAD/docs/SPEC.md) gives the status of each feature.

## Overview

The `Trusted Platform` uses a [Trusted Platform Module (TPM)](https://en.wikipedia.org/wiki/Trusted_Platform_Module), [Secure Boot](https://en.wikipedia.org/wiki/UEFI), and a provided [Certificate Authority](https://en.wikipedia.org/wiki/Certificate_authority) to establish a Platform Root of Trust for Storage & Reporting, perform Local and [Remote Attestation](https://tpm2-software.github.io/tpm2-tss/getting-started/2019/12/18/Remote-Attestation.html), encryption, signing, x509 certificate management, data integrity, intrusion detection, licensing, device provisioning and more.
