# Knowledge base

Source for [knowledge.kurt-wang.com](https://knowledge.kurt-wang.com): study guides, cheat sheets and explainers.

The site is behind a Cloudflare Access login, for Kurt only. This repository is public, so the pages can still be read here.

Plain static HTML with no build step. Everything under `site/` is served as is.

## Layout

```
site/
  index.html                  home page: one <section> per area, one card per page
  404.html
  certifications/             first section
    snowflake/snowpro-core/index.html
    snowflake/dynamic-tables/index.html
    snowflake/streams-and-tasks/index.html
    snowflake/search-optimization/index.html
    snowflake/query-acceleration/index.html
    snowflake/directory-tables/index.html
    databricks/data-engineer-associate/index.html
    azure/ai-engineer/index.html
wrangler.jsonc                Cloudflare Workers static-assets config
```

## Adding a page

1. Create `site/<section>/<topic>/<page>/index.html`. Pages are self-contained (inline CSS and JS).
   Start with a `← Knowledge base` link to `/`.
2. Add one `<a class="card">` for it in the matching `<section>` of `site/index.html`.
   Set `data-tags` to the words the filter box should match.

## Adding a section

Copy a `<section class="band sec">` block in `site/index.html`, give it a new `id` and heading,
and add a link to it in the `<nav>`. Section counts fill in automatically.

## Deploy

```
npx wrangler deploy
```

## Contributions

This is a personal repository. Issues are off and pull requests are limited to collaborators.
