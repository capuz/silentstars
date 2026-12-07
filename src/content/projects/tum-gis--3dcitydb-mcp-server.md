---
repo: "tum-gis/3dcitydb-mcp-server"
name: "3dcitydb-mcp-server"
description: "A Model Context Protocol (MCP) server that gives AI assistants (Claude Code, Claude Desktop, and any MCP-compatible client) direct, natural language access to semantic 3D city models in CityGML managed within a 3DCityDB V5. Also includes an agentic Chatbot application using the MCP server with commercial or locally running LLMs."
readmeQualityOk: true
url: "https://github.com/tum-gis/3dcitydb-mcp-server"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["3d-city-database", "3d-city-models", "citygml", "cityjson", "mcp-client", "mcp-server", "postgis", "sfcgal"]
stars: 23
forks: 3
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 13
recentReleases: 8
createdAt: "2026-05-08T15:06:56Z"
lastCommitAt: "2026-12-07T12:28:55Z"
lastReleaseAt: "2026-12-07T00:04:14Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 74
undervaluedScore: 40
maintainers: ["thomashkolbe", "khaoulakanna1", "kkhaoula12"]
openGraphImageUrl: "https://opengraph.githubassets.com/31c24a11c6fa5ae1a0d5b8ba8c0e0bd8f84768599817be84dc1780c13e749758/tum-gis/3dcitydb-mcp-server"
---

A [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server giving AI assistants direct, natural language access to semantic 3D city models in CityGML managed within a [**3DCityDB v5**](https://github.com/3dcitydb/3dcitydb) geodatabase.

We have a series of videos in which we show live demos and tutorials on the MCP Server and Chatbot: [Youtube Playlist](https://www.youtube.com/watch?v=d-E4givqegQ&list=PLfndVKjQVtUQ)

It dynamically resolves CityGML object classes, properties, codelists, and generic attributes from the database so the AI can answer both spatial and semantic queries stated in natural language, write and execute SQL queries, and reason about CityGML data — without any manual prompt engineering. 
By including the MCP server in agentic coding environments, it becomes easy to create software that can read and write complex structured 3D city models compliant to the [OGC CityGML standard](https://www.ogc.org/standards/citygml/) (and using [3DCityDB V5](https://github.com/3dcitydb/3dcitydb) as the data repository).
