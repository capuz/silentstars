---
repo: "jot-koehler/webuntis-family-cards"
name: "webuntis-family-cards"
description: "Family-focused Home Assistant Lovelace cards for timetables, homework, exams and school-day overviews from calendar entities."
readmeQualityOk: true
url: "https://github.com/jot-koehler/webuntis-family-cards"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["calendar", "custom-card", "hacs", "home-assistant", "home-automation", "lovelace", "webuntis"]
stars: 21
forks: 3
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-17T13:48:36Z"
lastCommitAt: "2026-12-01T11:55:30Z"
lastReleaseAt: "2026-12-01T11:55:39Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 37
maintainers: ["jot-koehler", "jonathankoehler-b8", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/acecae6edce2f02df20b6971ab46991f640045527fec4699a17621086b6d77b9/jot-koehler/webuntis-family-cards"
---

# Family School Cards

Vier kompakte Lovelace-Karten für Home Assistant, die **Stundenpläne,
Hausaufgaben und Klausuren von Kindern** lesbar auf dem Dashboard darstellen.

**Funktioniert mit jeder HA-Kalender-Entity** — Google Calendar, CalDAV
(z. B. iServ), ICS/Remote-Kalender, lokaler HA-Kalender. Entstanden ist das
Kartenset aus dem Bedarf rund um **WebUntis** (über die Integration
[`JonasJoKuJonas/homeassistant-WebUntis`](https://github.com/JonasJoKuJonas/homeassistant-WebUntis)),
und WebUntis bleibt die am besten unterstützte Quelle: **nur dort** blendet die
Stundenplan-Karte zusätzlich Farb-/Statuskennungen für **entfallene Stunden,
Vertretungen und Sonderveranstaltungen** ein (Heuristik über die
`Cancelled:`/`Irregular:`-Präfixe im `summary`). Mit anderen Kalendern werden
Einträge schlicht als normale Blöcke gezeigt — voll funktionsfähig, nur ohne
diese Hervorhebung.

Die Karten sind seit dem 19.10.2026 im Standardkatalog und damit direkt im
**Marketplace** von Home Assistant (ab 2026.11) zu finden. Der Badge öffnet
sie in deiner Instanz; auf Versionen vor 2026.11 landet derselbe Link im
klassischen HACS.
