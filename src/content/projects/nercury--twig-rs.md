---
repo: "Nercury/twig-rs"
name: "twig-rs"
description: "The Twig templating engine for Rust (work in progress)."
readmeQualityOk: true
url: "https://github.com/Nercury/twig-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 17
forks: 1
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2015-04-14T14:43:01Z"
lastCommitAt: "2026-11-30T14:14:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 67
maintainers: ["Nercury"]
openGraphImageUrl: "https://opengraph.githubassets.com/483dcbee3b51d394663be25d5f6bdcb5fc4564face46b1ba7ec51ca98ac2f975/Nercury/twig-rs"
---

# Twig template engine for Rust

twig-rs renders [Twig](https://twig.symfony.com/) templates exactly like **Twig 3.31.1 on PHP 8.5.13** renders them:
the same output bytes and the same error messages, so that templates work copy-pasted from PHP projects. Data,
filters, functions, extensions, loaders and security policies are Rust; there is no PHP interpreter involved.

```rust
use twig::loader::ArrayLoader;
use twig::{Environment, context};

fn main() -> twig::Result<()> {
    let env = Environment::new(ArrayLoader::new([
        (
            "base.html",
            "<h1>{% block title %}{% endblock %}</h1><ul>{% block body %}{% endblock %}</ul>",
        ),
        (
            "index.html",
            "{% extends 'base.html' %}\
             {% block title %}Hello {{ name }}!{% endblock %}\
             {% block body %}{% for item in items %}<li>{{ item|upper }}</li>{% endfor %}{% endblock %}",
        ),
    ]));

    // auto-escaping is on by default (`html`), as in Twig
    let html = env.render("index.html", context! { name => "<world>", items => ["a", "b"] })?;
    assert_eq!(html, "<h1>Hello &lt;world&gt;!</h1><ul><li>A</li><li>B</li></ul>");
    Ok(())
}
```
