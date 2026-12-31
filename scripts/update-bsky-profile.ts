/**
 * update-bsky-profile.ts — sets the SilentStars Bluesky display name and bio,
 * and publishes + pins the "how to submit" post.
 *
 * Idempotent: if the currently pinned post already has PINNED_TEXT it is
 * reused, so re-running never publishes a duplicate. Avatar and any other
 * profile fields are preserved; the banner too unless UPDATE_BANNER=true.
 *
 * Env vars:
 *   BSKY_IDENTIFIER, BSKY_APP_PASSWORD — required
 *   UPDATE_BANNER — optional; 'true' uploads BANNER_FILE as the profile banner
 *   DRY_RUN — optional; logs in and reads the profile, prints the diff, writes nothing
 */

import { BskyAgent, RichText, type AppBskyActorProfile, type AppBskyFeedPost } from '@atproto/api';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const SUBMIT_URL = 'https://silentstars.dev/submit';

export const DISPLAY_NAME = 'SilentStars · OSS radar';

export const DESCRIPTION = [
  'One open-source project a day, still shipping under the radar. Not famous. Not abandoned. Just building.',
  '',
  '📬 Weekly roundup → silentstars.dev/weekly',
  '🛠️ Built one? → silentstars.dev/submit',
  '☕ Buy me a coffee? → https://ko-fi.com/silentstars',
].join('\n');

// Rendered by scripts/render-bsky-banner.ts; uploaded only when UPDATE_BANNER=true.
export const BANNER_FILE = 'assets/bsky-banner.png';

// Editing this text publishes a brand-new pinned post the next time the
// update-bsky-profile workflow runs without dry run.
export const PINNED_TEXT = [
  'Steady work, few eyes on it yet: one open-source pick a day from SilentStars.',
  '',
  'Building yours steadily? Submit it. Our bot checks it in minutes, and good fits go out as a 🙌 Community pick.',
  '',
  '👉 silentstars.dev/submit',
].join('\n');

type StrongRef = { uri: string; cid: string };

export function buildProfile(
  existing: AppBskyActorProfile.Record | undefined,
  pinnedPost: StrongRef,
  banner?: AppBskyActorProfile.Record['banner'],
): AppBskyActorProfile.Record {
  const { $type: _type, ...rest } = existing ?? {} as AppBskyActorProfile.Record;
  return {
    ...rest, displayName: DISPLAY_NAME, description: DESCRIPTION, pinnedPost,
    ...(banner ? { banner } : {}),
  } as AppBskyActorProfile.Record;
}

// Pick, not Omit: Record has an index signature, so Omit<…, '$type'> would erase text/facets to unknown.
export function pinnedPostRecord(createdAt: string): Pick<AppBskyFeedPost.Record, 'text' | 'facets' | 'langs' | 'createdAt'> {
  const rt = new RichText({ text: PINNED_TEXT });
  rt.detectFacetsWithoutResolution();
  return { text: rt.text, facets: rt.facets, langs: ['en'], createdAt };
}

async function main(): Promise<void> {
  const dryRun       = process.env.DRY_RUN === 'true';
  const updateBanner = process.env.UPDATE_BANNER === 'true';
  const identifier = (process.env.BSKY_IDENTIFIER ?? '').replace(/^@/, '');
  const password   = process.env.BSKY_APP_PASSWORD;
  if (!identifier || !password) throw new Error('BSKY_IDENTIFIER and BSKY_APP_PASSWORD env vars are required');

  const agent = new BskyAgent({ service: 'https://bsky.social' });
  await agent.login({ identifier, password });
  const did = agent.session!.did;

  const { data: profile } = await agent.com.atproto.repo.getRecord({
    repo: did, collection: 'app.bsky.actor.profile', rkey: 'self',
  });
  const current = profile.value as AppBskyActorProfile.Record;

  // Reuse the pinned post when it already carries this exact text.
  let pinned: StrongRef | null = null;
  if (current.pinnedPost) {
    const rkey = current.pinnedPost.uri.split('/').pop()!;
    try {
      const { data } = await agent.com.atproto.repo.getRecord({ repo: did, collection: 'app.bsky.feed.post', rkey });
      if ((data.value as AppBskyFeedPost.Record).text === PINNED_TEXT) pinned = current.pinnedPost;
    } catch { /* pinned post deleted — publish a new one */ }
  }

  console.log('─── displayName');
  console.log(`  before: ${current.displayName ?? ''}`);
  console.log(`  after:  ${DISPLAY_NAME}`);
  console.log('─── description');
  console.log(`  before: ${JSON.stringify(current.description ?? '')}`);
  console.log(`  after:  ${JSON.stringify(DESCRIPTION)}`);
  const bannerBytes = updateBanner ? readFileSync(BANNER_FILE) : null;
  console.log(`─── avatar kept: ${Boolean(current.avatar)} · banner: ${
    bannerBytes ? `replace with ${BANNER_FILE} (${bannerBytes.length} bytes)` : `kept (${Boolean(current.banner)})`}`);

  const record = pinnedPostRecord(new Date().toISOString());
  if (pinned) {
    console.log(`─── pinned post already up to date: ${pinned.uri}`);
  } else {
    console.log(`─── pinned post to publish (${[...new Intl.Segmenter().segment(record.text)].length} graphemes):`);
    console.log(record.text);
    console.log(`─── facets: ${JSON.stringify(record.facets)}`);
  }

  if (dryRun) {
    console.log('Dry run — nothing written.');
    return;
  }

  if (!pinned) {
    pinned = await agent.post(record);
    console.log(`✓ Published: https://bsky.app/profile/${did}/post/${pinned.uri.split('/').pop()}`);
  }

  let banner: AppBskyActorProfile.Record['banner'];
  if (bannerBytes) {
    const { data } = await agent.uploadBlob(bannerBytes, { encoding: 'image/png' });
    banner = data.blob;
    console.log(`✓ Banner uploaded (${bannerBytes.length} bytes)`);
  }

  await agent.upsertProfile(existing => buildProfile(existing, pinned!, banner));
  console.log('✓ Profile updated');
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main().catch(err => { console.error(err); process.exit(1); });
}
