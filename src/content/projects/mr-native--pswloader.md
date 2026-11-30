---
repo: "mr-Native/PSWloader"
name: "PSWloader"
description: "Native Windows 11 on PS5"
readmeQualityOk: true
url: "https://github.com/mr-Native/PSWloader"
language: "C"
languages: ["C"]
languagePcts: [75]
topics: ["acpi", "amd", "bare-metal", "bootloader", "edk2", "homebrew", "kernel-driver", "nvme", "oberon", "playstation-5"]
stars: 173
forks: 8
openIssues: 10
closedIssues: 21
watchers: 4
contributors: 1
recentReleases: 10
createdAt: "2026-11-20T17:34:35Z"
lastCommitAt: "2026-11-30T19:15:11Z"
lastReleaseAt: "2026-11-30T19:29:02Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 84
undervaluedScore: 11
maintainers: ["mr-Native"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1465719475/f840350d-baec-4589-a0c5-e7661cde4418"
---

# PSWloader

Native Windows 11 on the PlayStation 5.

PSWloader is a payload that boots a custom UEFI firmware on the PS5. The firmware starts the normal Windows Boot
Manager, and Windows runs directly on the console's hardware, no virtual machine.
The Windows kernel is used as Microsoft ships it, PatchGuard stays on, and Windows runs with Secure Boot and TPM 2.0 on and test mode off. The PS5-specific parts are the firmware, the ACPI tables and a set of Windows drivers.
