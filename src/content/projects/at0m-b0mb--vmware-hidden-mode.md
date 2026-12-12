---
repo: "at0m-b0mb/VMware-Hidden-Mode"
name: "VMware-Hidden-Mode"
description: "VMware stealth patcher to defeat VM detection in malware analysis labs — patches VMX config and guest VM for anti-anti-VM evasion"
readmeQualityOk: true
url: "https://github.com/at0m-b0mb/VMware-Hidden-Mode"
homepage: "https://at0m-b0mb.github.io/VMware-Hidden-Mode/"
language: "PowerShell"
languages: ["PowerShell", "Python"]
languagePcts: [64, 36]
topics: ["anti-vm", "cybersecurity", "malware-analysis", "python", "sandbox-evasion", "stealth", "vmware"]
stars: 51
forks: 11
openIssues: 5
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-13T18:32:04Z"
lastCommitAt: "2026-12-12T21:29:32Z"
lastReleaseAt: "2026-07-27T02:55:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 45
undervaluedScore: 14
maintainers: ["at0m-b0mb"]
openGraphImageUrl: "https://opengraph.githubassets.com/6de05e4513ba22b691b3b6fd9e36dfe78731128744165b0b566f1e4d8828e256/at0m-b0mb/VMware-Hidden-Mode"
---

**Harden a VMware analysis VM so sandbox-aware malware can't tell it's virtualised — and behaves like it's on real hardware.**

---

> **Warning**
>
> **For authorised malware-analysis, reverse-engineering, and security research only.**
> Run these tools **only against VMs you own**. Always take a snapshot before running the
> guest cleaner. See [SECURITY.md](https://github.com/at0m-b0mb/VMware-Hidden-Mode/blob/HEAD/SECURITY.md) for responsible-use guidance. The authors
> accept no liability for damage caused.

---

## Overview

Sandbox-aware malware refuses to detonate when it detects a VM. Before analysis, it probes
dozens of signals — the CPUID hypervisor bit, VMware's SMBIOS/DMI strings, the backdoor I/O
port, VMCI PCI devices, RDTSC timing, driver names, registry keys, MAC OUIs, and more — and
if any say *"VMware"*, it hides its real behaviour.

**VMware Hidden Mode** removes or masks those signals across two layers:
