---
repo: "eyereasoner/eyemind"
name: "eyemind"
description: "A dependency-free Logic Script (LS) reasoner with checkable proofs."
readmeQualityOk: true
url: "https://github.com/eyereasoner/eyemind"
homepage: "https://eyereasoner.github.io/eyemind/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["logical-english", "notation3", "prolog", "rdf", "reasoner", "semantic-web", "shacl", "sparql", "logic-script"]
stars: 10
forks: 2
openIssues: 1
closedIssues: 5
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-10-30T22:28:54Z"
lastCommitAt: "2026-12-26T23:40:59Z"
lastReleaseAt: "2026-10-31T22:04:48Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 87
undervaluedScore: 60
maintainers: ["josd"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d433c5533d9c5c16d8b59d013780b823be57a3651d63e5a3677f30d4f6e29f7/eyereasoner/eyemind"
---

# <img src="https://raw.githubusercontent.com/eyereasoner/eyemind/HEAD/assets/eye.png" alt="" width="48" height="48" align="absmiddle"> eyemind

eyemind is a dependency-free Logic Script (LS) reasoner with checkable proofs.
It reads Logical English, Prolog, Datalog, Logic Markdown, Notation3, SPARQL RL, SPARQL and SHACL,
and reads and writes RDF as Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD,
YAML-LD, CBOR-LD and Jelly.

Give it facts, rules and a question. It finds answers and can produce a
proof that someone else can check against the same inputs.
LS can [prove a conclusion from signed facts](https://eyereasoner.github.io/eyemind/LS-SPEC#24-selective-disclosure)
while keeping an integer private. The cryptography is unaudited.

## Try it

Open [Socrates in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates).
Run the program to see why Socrates is mortal, then inspect the proof.
Browse the [Examples](https://eyereasoner.github.io/eyemind/examples/) for more programs to run and edit.

With Node.js 24 or later, run the same example from a repository checkout.
