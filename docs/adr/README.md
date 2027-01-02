# Architecture decisions

The decisions behind SilentStars and why they were taken. This file is the source of truth:
any copy in a code-indexing tool comes from here.

## Bluesky: six posts a day, in slots (2027-01-02)

**Context.** About 4.5 submissions a day were accepted against 3 community posts, so the wait
kept growing. All three used to go out in the same minute.

**Decision.** Five community picks per UTC day plus the daily pick. Replaces the cap of 3.
- One post per run, at least an hour after the last post of any kind, the daily pick and the
  weekly thread included.
- If everyone who can post today fits in what is left of the cap, the next one goes out now.
  Otherwise each waits for its slot, from 00, 03, 06, 09 and 21 UTC. What counts is how many
  slots have started, not the hour of the run, so a late run catches up one post at a time.
- Still one post per author a day. `posted.json` now keeps the submitter, so an author is matched
  by repo owner or submitter.

**Why those slots.** In 348 of our posts, the ones from 12 to 21 UTC got less interaction (likes +
reposts + quotes + replies) than the rest: -1.4 per post overall, -1.7 for community picks, -1.2
for the daily pick. That compares posts of the same month and type, weighting each group by
n1·n2/(n1+n2). The plain average shows only -0.2, because nearly all posts at those hours are from
October on, when the account already got more interaction. This is an observation, not an
experiment: something else may explain the difference.

**Review.** Two weeks after this ships: if the average interaction per post falls below 6.5 (7.7
over the 30 days before), go down to 4 or 5 posts a day in total.

**Accepted.**
- The daily pick and the weekly thread don't wait for the hour: holding them could lose them.
- A late run can still post between 12 and 21 UTC.
- Each run posts one at most, so with few runs a day fewer posts go out.

## Submission issues close when the card is online (2027-01-01)

**Context.** An issue closed only when its Bluesky post went out. Submissions grew from about
1.8 to 4.5 accepted a day against 3 posts a day, so 29 issues sat open with their card already
online and nothing left to do in them.

**Decision.** The issue closes once the card answers on the site, and the post stays queued.
- The notify job closes it, and so does the queue drain after posting, for any queued entry
  whose issue is still open. The drain looks issues up by number, not by label, so it also
  covers the ones left in `needs-review`.
- `issueClosed` in the queue entry records it, so an issue someone reopens is not closed again.
  `state_reason: reopened` can't tell: the bot itself reopens standby issues.
- On a closed issue the post link goes in a new comment, because an edit notifies nobody.
- An issue whose comment could not be written stays open and is retried.

**Rejected.** Closing at validation: two minutes faster, but a card that fails to build would be
left in a closed issue.

**Accepted.** The notify job can't write the mark (read-only on contents). If it is the one that
closed the issue and someone reopens it before the next drain, the drain closes it once more.

## Modular pipeline (2026-12-30)

**Context.** Every accepted submission ran the whole nightly pipeline: 32 of the 40 full
collects in the week of 2026-12-23. Each one replaced the discovered directory, and several
in a row cancelled each other.

**Decision.**
- `scripts/pipeline.ts` holds the tasks (command, dependencies, optional or not) and the modes
  (`schedule`, `push`, `issue`). `collect.yml` takes one `tasks` input, a mode or a
  comma-separated list, and its jobs only run when the plan turns them on.
- A missing dependency fails with a message. It is never added silently: asking for
  `redeploy` must not publish a post.
- The `issue` mode collects only the queued submissions missing from the site and merges them
  into `latest.json`, `first-issues.json` and `translations.json`. It never deletes pages, and
  leaves `discovered`, `history`, `graduates`, `weekly-notes` and `posted` alone.
- The `pages` and `bsky-post` concurrency groups use `queue: max`, so waiting runs line up
  instead of being cancelled. Every job has a time limit, since a hung one holds the line.
- One announcer per message (`scripts/submission-notices.ts`): the queue drain sends the final
  comment and sends the only email. The notify job only writes "queued". Who closes the issue
  changed on 2027-01-01, see below.

**Rejected.** `if:` flags on each step (a new mode means touching every step) and one workflow
per trigger (more repeated YAML).

**Accepted.** The `issue` mode doesn't redeploy after posting, the same as the queue's own
schedule: the project page gets its Bluesky link and its own preview image with the next deploy,
at the latest the nightly one.

**Accepted risk.** If a post goes out and then every attempt to push `posted.json` fails, the
next run posts it again. The job fails visibly when that happens.

## Submissions follow the discovery exclusions (2026-12-30)

**Context.** The submission bot didn't check for forks or for the excluded owners and repos. A
fork could be accepted and queued with no card, because the collector skips forks, and a company
repo could get a Bluesky post while missing from every listing.

**Decision.** `scripts/submission-rules.ts` rejects both when the issue is processed, with the
reason in the comment. It reads the same lists as discovery (`data/discovery.config.json`).
Submissions accepted earlier are left as they are.

## OG images: no cache (2026-12-30)

Cards load only local files, so the screenshots wait for `load` and the fonts instead of
`networkidle`. 358 cards went from 249 s to 37 s locally with byte-identical images, which
makes a cache unnecessary.

## Bluesky queue: one post per author a day (2026-12-27)

**The cap of 3 was replaced on 2027-01-02, see above. One post per author a day still holds.**

**Context.** One submitter's seven issues took five of six community slots over two days,
three of them in the same minute, with no better engagement than average.

**Decision.** At most 3 community picks per UTC day, oldest first, and at most one per author.
An entry waits, keeping its place, when its repo owner already got a post today or its owner or
submitter was already picked in the same pass. Nothing is rejected. A monthly cap per author was
considered and not adopted.

**Accepted.**
- `posted.json` stores no submitter, so earlier posts of the day are matched by repo owner only
  (until 2027-01-02).
- The "N ahead" in the queued comment can be optimistic when one author has several in line.

## README cleaning (2026-12-27)

Markdown images are stripped from READMEs and relative links rewritten to the repo, allowing one
level of nested brackets in the text. A relative image that survives fails the Astro build.
