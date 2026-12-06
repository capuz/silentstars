---
repo: "MohammedNeana/Agentic-Travel-Operations"
name: "Agentic-Travel-Operations"
description: "AI-powered platform that helps Destination Management Companies (DMCs) discover, source, and coordinate tourism suppliers and experience creators, then build tailored tourism itineraries and manage their operations."
readmeQualityOk: true
url: "https://github.com/MohammedNeana/Agentic-Travel-Operations"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["agentic", "agentic-ai", "agentic-workflow", "destination-management", "groq", "llama-3", "nextjs16", "pgvector", "saas", "supabase"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-09T05:30:08Z"
lastCommitAt: "2026-12-06T12:12:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 74
undervaluedScore: 46
maintainers: ["MohammedNeana"]
openGraphImageUrl: "https://opengraph.githubassets.com/456401ada91e4c12631dee7669186ecbe698ab78458a6e13d82fc1b8e5c37117/MohammedNeana/Agentic-Travel-Operations"
---

# Agentic Travel Operations

An operations tool for Destination Management Companies (DMCs): the firms that run multi-day group trips and coordinate dozens of small local suppliers (guides, drivers, boat charters, desert camps, cooks).

It does two things:

1. **Supplier sourcing.** It turns unstructured text (Instagram bios, web pages, chat messages) into structured supplier profiles and finds the right supplier with pgvector hybrid search.
2. **Disruption handling over WhatsApp.** A supplier sends a voice note in colloquial Arabic ("the trip is 90 minutes late, the 4x4 broke down"). The system transcribes it, works out which group and which booking it affects, re-plans the rest of the day within hard rules, and sends a WhatsApp notice to each downstream supplier whose slot moved. It also drafts a short notice for the travellers in their language, which is saved with the event for the operations view (it is not sent to anyone).

The rest of this README covers how it is built, what is tested, and how to run it.

## Screenshots

**Itinerary builder and live operations view**

**Supplier discovery from unstructured text**
