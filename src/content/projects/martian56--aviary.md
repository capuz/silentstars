---
repo: "martian56/aviary"
name: "aviary"
description: "One chat-completion API across many LLM providers, for Raven. OpenAI, Anthropic, Gemini, Cohere, Groq, Mistral, and more."
readmeQualityOk: true
url: "https://github.com/martian56/aviary"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["ai", "anthropic", "api-client", "gemini", "llm", "openai", "raven", "raven-language"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2026-07-03T10:38:47Z"
lastCommitAt: "2026-12-18T05:44:33Z"
lastReleaseAt: "2026-12-15T17:48:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 37
maintainers: ["martian56"]
openGraphImageUrl: "https://opengraph.githubassets.com/4157b88fa201c2c717cbeabf6c07b79e6573cb3bfa17237d4d201f509deda694/martian56/aviary"
---

# aviary

One chat-completion API across many LLM providers, for
[Raven](https://github.com/martian56/raven). Write your code once against a
neutral request and reply; switch providers by changing the model string.

```rust
from "github.com/martian56/aviary" import complete
from "github.com/martian56/aviary/request" import ChatRequest

fun main() {
    let reply = complete(
        ChatRequest.new("openai/gpt-4o-mini").system("You are terse.").user(
            "Name three members of the crow family.",
        ),
    )
    match reply {
        case Ok(r) { print(r.content) }
        case Err(e) { print("error: ${e.message}") }
    }
}
```

`complete` and `ask` come from the package root; the request, reply, and
message types come from their sub-modules (`aviary/request` and
`aviary/message`), the same way Raven libraries expose types defined outside
the entry file.

Point the same code at another provider by changing one string:
