---
repo: "pschaus/algorithms_exercises_students"
name: "algorithms_exercises_students"
description: "Algorithms exercise, student version without solution"
readmeQualityOk: true
url: "https://github.com/pschaus/algorithms_exercises_students"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 10
forks: 22
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2022-09-09T04:08:53Z"
lastCommitAt: "2026-12-07T14:01:42Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 69
undervaluedScore: 49
maintainers: ["pschaus", "Antonios-TARNANAS"]
openGraphImageUrl: "https://opengraph.githubassets.com/87753bf11b1bb2194f41b2561ab1596049975fab153608fdd5e4dea5c4dbaede/pschaus/algorithms_exercises_students"
---

# What is this repository ?

This repository contains exercises given in the algorithmic course to students in Computer Science at Université Catholique de Louvain.
The content of the exercises are based on the book [Algorithm 4th Edition, by Robert Sedgewick and Kevin Wayne](https://algs4.cs.princeton.edu/home/).
The exercises are meant to be **easily** exportable so you can reuse them in other courses.

# Structure of the repository

The repository is built as a java project (we use [Maven](https://maven.apache.org/index.html) to build the project). This means that
  - For all the exercises, the solution is given in this repository.
  - The solution can be removed by stripping the files using the in-file tags
  - Running `mvn test` run all the tests for the exercises and ensure the exercise is doable by the students
  
The mains directories of the project:
- `data/` contains data file for the parameterized tests
- `libs/` contains some test libraries
- `src/{main,test}/java` contains, respectively, the exercises and the associated tests

The rest of the files are specific to us and how student submissions are handled (using [INGInious](https://inginious.org/))
