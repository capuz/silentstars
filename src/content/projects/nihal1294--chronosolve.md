---
repo: "nihal1294/chronosolve"
name: "chronosolve"
description: "A configurable course timetable scheduler for any school, college, or university, powered by OR-Tools CP-SAT with a modern Tauri v2 desktop app."
readmeQualityOk: true
url: "https://github.com/nihal1294/chronosolve"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [61, 36]
stars: 6
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-03-08T11:45:54Z"
lastCommitAt: "2026-12-29T11:10:58Z"
lastReleaseAt: "2026-08-16T14:23:51Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 64
undervaluedScore: 26
maintainers: ["nihal1294", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1175937098/2cfbad30-2b8a-4e6a-804a-8a3664d51980"
---

## What It Does

ChronoSolve generates conflict-free timetables for educational institutions. Unlike rigid, institution-specific tools, it treats every scheduling detail; days, time slots, rooms, teacher preferences, etc; as configurable input rather than hardcoded assumptions.

**Works for any level of education.** Because days, slots, rooms, student groups, and constraints are all configuration (never hardcoded), the same solver schedules schools (K-12), pre-university and junior colleges, colleges, universities, and coaching or training centers. A "student group" is any cohort that attends classes together (a class, section, batch, or year), so any institution that schedules groups against teachers, rooms, and time slots is in scope.

The one case it does not model is fully individualized per-student timetables, where every student picks a unique combination of electives and needs a personal schedule. ChronoSolve schedules at the group level, which fits the vast majority of schools and university programs.
