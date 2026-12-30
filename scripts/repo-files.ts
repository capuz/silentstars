/**
 * repo-files.ts — finds a repo's README and license whatever their files are called.
 *
 * GraphQL looks files up by exact path, so a repo with readme.md looked like it had no
 * README: its card repeated the description and it could never be the daily pick (issue #252).
 */

/** Spellings seen in the catalog, in order of preference. */
export const README_NAMES = ['README.md', 'readme.md', 'README.MD'];

/** Goes inside `repository { … }`. */
export const REPO_FILE_FIELDS = `
    ${README_NAMES.map((name, i) => `readme${i}: object(expression: "HEAD:${name}") { ... on Blob { text } }`).join('\n    ')}
    licenseFile: object(expression: "HEAD:LICENSE") { id }
    licenseInfo { key }`;

type Readme = { text?: string | null } | null;

export interface RepoFiles {
  readme0: Readme;
  readme1: Readme;
  readme2: Readme;
  licenseFile: { id: string } | null;
  /** The license GitHub detects, from LICENSE.md, COPYING and so on. */
  licenseInfo: { key: string } | null;
}

export function readmeText(repo: RepoFiles): string | null {
  return repo.readme0?.text || repo.readme1?.text || repo.readme2?.text || null;
}

export function isLicensed(repo: RepoFiles): boolean {
  return repo.licenseFile != null || repo.licenseInfo != null;
}
