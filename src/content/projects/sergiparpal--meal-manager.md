---
repo: "sergiparpal/meal-manager"
name: "meal-manager"
description: "A plugin for Hermes Agent designed for meal planning and refrigerator management. It suggests recipes based on available ingredients—without requiring a manual inventory of all items in the fridge—and generates optimized shopping lists, combining conversational AI with a dependency-free, deterministic core."
readmeQualityOk: true
url: "https://github.com/sergiparpal/meal-manager"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["meal-planning", "fridge-inventory", "local-first", "python", "recipe-manager", "shopping-list", "ai-assistant", "hermes-plugin"]
stars: 11
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-04-11T14:24:53Z"
lastCommitAt: "2026-12-05T12:22:48Z"
lastReleaseAt: "2026-12-01T07:53:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 67
maintainers: ["sergiparpal", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d4e376c89ec3c07f75f9d3aedfa027d0115ef4f3090f87a7ca24111a652b148d/sergiparpal/meal-manager"
---

# Meal Manager

An intelligent meal planning and fridge inventory management system structured as an official Hermes plugin. It helps users decide what to cook for dinner and what to buy at the grocery store by analyzing their current fridge contents, recipe catalog, and cooking history.

An AI assistant invokes the twenty-seven tool handlers registered via `__init__.py:register(ctx)` to deliver personalized dinner suggestions, generate optimized shopping lists, manage fridge inventory, manage the recipe catalog, track cooked meals, and interactively build ingredient lists via the Dynamic Ingredient Interface (DII) — all with zero external dependencies.

**New here?** [Install it](#installation) with one command, then follow [Your first dinner](#your-first-dinner): a first evening, from a fresh install to dinner, as a plain conversation with the agent — no JSON and no tool names.

---
