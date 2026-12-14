---
repo: "surfgram/surfgram"
name: "surfgram"
description: "High-performance, fully typed SDK for Telegram Bot API"
readmeQualityOk: true
url: "https://github.com/surfgram/surfgram"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["telegram", "telegram-bot", "telegram-bot-api", "typescript"]
stars: 25
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-04-19T10:45:46Z"
lastCommitAt: "2026-12-14T10:02:06Z"
lastReleaseAt: "2025-12-31T16:48:04Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 55
maintainers: ["user-with-username", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a71b652a27aff4b639f4c5e54e017f5affc04021020398fb56cd40524a03adf/surfgram/surfgram"
discussionCount: 0
---

# surfgram

Minimal typed Telegram Bot API framework for Rust

## Example

```rust
use surfgram::{Bot, Message};

#[surfgram::on_message("/start")]
async fn start(message: Message) -> Result<(), surfgram::Error> {
    message.send_message("Hello world!").await?;
    Ok(())
}

#[surfgram::bot]
async fn main() -> Result<(), surfgram::Error> {
    let token = std::env::var("BOT_TOKEN").expect("BOT_TOKEN is not set");
    Bot::new(token).start_polling().await?;
    Ok(())
}
```

## Contributing

See [CONTRIBUTING.md](https://github.com/surfgram/surfgram/blob/HEAD/CONTRIBUTING.md)

## License

[MIT](https://github.com/surfgram/surfgram/blob/HEAD/LICENSE)
