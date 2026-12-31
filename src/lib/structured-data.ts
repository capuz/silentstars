// schema.org nodes for the JSON-LD block that Base.astro writes at the end of <body>.

/** The site and who publishes it. Google reads the site name from the home page's WebSite. */
export function siteGraph(site: string) {
  const orgId = `${site}#organization`;
  return [
    {
      '@type': 'WebSite',
      '@id': `${site}#website`,
      name: 'SilentStars',
      alternateName: 'silentstars.dev',
      url: site,
      publisher: { '@id': orgId },
    },
    {
      '@type': 'Organization',
      '@id': orgId,
      name: 'SilentStars',
      url: site,
      logo: `${site}logo-star-384.png`,
      sameAs: ['https://github.com/capuz/silentstars', 'https://bsky.app/profile/silentstars.dev'],
    },
  ] as const;
}

/** `items` are [name, path relative to the site root], outermost first. */
export function breadcrumbs(site: string, items: Array<[name: string, path: string]>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: new URL(path, site).href,
    })),
  };
}

interface ProjectFacts {
  name: string;
  description: string;
  url: string;
  language?: string;
  topics: string[];
  createdAt: string;
  lastCommitAt: string;
}

export function projectSource(p: ProjectFacts) {
  // undefined values are dropped by JSON.stringify
  return {
    '@type': 'SoftwareSourceCode',
    name: p.name,
    description: p.description || undefined,
    codeRepository: p.url,
    programmingLanguage: p.language,
    keywords: p.topics.length ? p.topics : undefined,
    dateCreated: p.createdAt,
    dateModified: p.lastCommitAt,
  };
}

/** Escapes `<`: descriptions come from third-party repos and could close the <script>. */
export function toJsonLd(...nodes: readonly object[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replaceAll('<', '\\u003c');
}
