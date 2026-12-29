---
repo: "ecotoneframework/ecotone-dev"
name: "ecotone-dev"
description: "Ecotone Framework Development - This is Monorepo which contains all official public modules"
readmeQualityOk: true
url: "https://github.com/ecotoneframework/ecotone-dev"
homepage: "https://docs.ecotone.tech"
language: "PHP"
languages: ["PHP"]
languagePcts: [97]
topics: ["amqp", "asynchronous", "cqrs", "ddd", "distributed-architectures", "event-sourcing", "laravel", "microservices", "php", "symfony"]
stars: 56
forks: 23
openIssues: 1
closedIssues: 126
watchers: 3
contributors: 22
recentReleases: 0
createdAt: "2022-07-23T16:29:44Z"
lastCommitAt: "2026-12-29T10:28:23Z"
lastReleaseAt: "2023-06-04T12:16:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 59
maintainers: ["dgafka", "ecotoneframework-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/208b4aba9cbe07ee9ca57d146b8cce29d8df21cb955d74d9aeb62ce9ac13ba27/ecotoneframework/ecotone-dev"
discussionCount: 19
---

**Ecotone is the PHP architecture layer that grows with your system — without rewrites.**

From `#[CommandHandler]` on day one, to event sourcing, sagas, outbox, and distributed messaging at scale — one package, same codebase, no forced migrations between growth stages. Declarative PHP 8 attributes on the classes you already have. No base classes, no bus wiring, no retry config.

Built on Enterprise Integration Patterns — the same pattern language behind Spring Integration, Axon, NServiceBus, and Apache Camel — brought to PHP as attribute-driven code.

```php
class OrderService
{
    #[CommandHandler]
    public function placeOrder(PlaceOrder $command, EventBus $eventBus): void
    {
        $eventBus->publish(new OrderWasPlaced($command->orderId));
    }
}

class NotificationService
{
    #[Asynchronous('notifications')]
    #[EventHandler]
    public function whenOrderPlaced(OrderWasPlaced $event, NotificationSender $sender): void
    {
        $sender->sendOrderConfirmation($event->orderId);
    }
}
```
