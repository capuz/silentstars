---
repo: "happyprime/shadow-terms"
name: "shadow-terms"
description: "Shadow taxonomies for post types used to relate content in WordPress"
readmeQualityOk: true
url: "https://github.com/happyprime/shadow-terms"
homepage: "https://wordpress.org/plugins/shadow-terms/"
language: "PHP"
languages: ["PHP"]
languagePcts: [91]
topics: ["wordpress-plugin", "dotorg-plugin"]
stars: 12
forks: 1
openIssues: 16
closedIssues: 6
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2022-05-16T17:48:34Z"
lastCommitAt: "2026-12-04T18:57:17Z"
lastReleaseAt: "2026-02-10T19:49:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 69
undervaluedScore: 53
maintainers: ["jeremyfelt", "slocker3"]
openGraphImageUrl: "https://opengraph.githubassets.com/08e7d763e2b680ce40a75fcfcb6ccc2e5a8dd35e0f9eb6aeb13ace26767c4cae/happyprime/shadow-terms"
---

# Shadow Terms

Use terms from generated taxonomies to associate related content.

## Description

Shadow Terms registers custom (shadow) taxonomies for supported post types. These taxonomies can be used to associate related content from a variety of post types.

When a new post of a supported post type is created, a term mirroring that post is also created. When editing another post type that supports this taxonomy, this term can be assigned to associate the posts.

Shadow Terms does not register support for itself on any post types by default. Custom code must be added to a plugin or theme.

Support can be added to a custom post type with code like:

```php
<?php
// Register the organization post type normally.
register_post_type( 'organization', $args );

// Add support for Shadow Terms to the organization post type.
add_post_type_support(
	'organization',
	'shadow-terms',
	array(
		// Add post types that support the organization_connect taxonomy.
		'person',
		'press-release',
	)
);
```
