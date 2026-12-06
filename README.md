# Marco Siino

A lightweight Hugo site for research, teaching, investing, and music. Content is kept in Markdown; the included `folio` theme has no external assets or runtime dependencies. A small local script enhances the navigation; page links remain available without JavaScript.

## Run locally

Install [Hugo](https://gohugo.io/installation/) 0.145.0 or later, then run:

```sh
hugo server -D
```

Open the address printed by Hugo. Run `hugo --minify` to build the production site in `public/`.

## Make it yours

- Update the homepage headline and quote, biography, research lines, academic roles, courses, and music archive in `content/`. Check the details imported from the supplied CV and public profiles before publishing.
- Add verified profile URLs and the public email in `hugo.toml` under `[params.profiles]` and `[params]`. Empty profiles and email are shown as placeholders, not as working links.
- To replace the supplied portrait, put an optimized image under `static/images/` and set `portrait` in `hugo.toml` to its site-relative path. Leave it empty to use the placeholder.
- Update the site description and `baseURL` in `hugo.toml` if the canonical domain changes.
- The investing page's eToro risk score and observation date are manual snapshots in `content/investing.md`; they are not updated automatically. Keep them current or remove the risk-score shortcode and its metadata. The eToro social-feed API was withdrawn, so the updates box links to the profile rather than displaying an automatic feed.

## Add a news post

Create `content/updates/my-update.md`:

```yaml
---
title: "A new research update"
date: 2026-01-15
description: "A short summary for search results."
tags: ["Research"]
draft: false
---

Write the update in Markdown.
```

Use the tags `Research`, `Teaching`, `Investing`, and `Music` as appropriate. News posts are curated, not imported from social feeds. The menu calls this section News, while its URL and content directory remain `updates/` to preserve existing links. A future action can watch for newly published Markdown files under `content/updates/` and post their canonical URLs to X; no social posting or credentials are configured now.

## Add a publication

Copy `content/publications/example.md` to a new file in the same folder and fill in the fields. Set `draft: false` to publish it. `date` determines the year and sort order; `authors`, `venue`, `doi`, `url`, `source`, and `source_id` provide a stable, machine-readable starting point for a future ORCID/OpenAlex importer. The body can contain an abstract or other Markdown. The sample is a draft and is not published.

Publications are grouped by year, with links to each year on the index. The homepage and research page show up to three published entries marked `featured: true`, newest first. Their optional `display_title`, `summary`, and `visual` fields control the cards; see the existing entries for examples. Before adding a paper figure, verify its reuse rights and include its creator, source, and license in the visual metadata. Original conceptual illustrations are labelled as such, not as research results. A future importer should write one Markdown file per work, deduplicate using DOI or source ID, preserve manually edited content, and create commits or pull requests rather than relying on a database. No importer runs yet.

## Deploy to GitHub Pages

1. Push the repository to GitHub and select **Settings → Pages → Build and deployment → GitHub Actions**.
2. Push to `main` or run the **Deploy Hugo site** workflow manually. It builds with a pinned Hugo version and deploys the generated site with the official Pages actions.
3. If using a custom domain, configure and verify it in GitHub Pages and configure DNS as instructed by GitHub. The workflow uses the Pages-provided base URL, so project-site paths also work. Set `baseURL` in `hugo.toml` to your preferred production URL for local production builds.

Before publishing, replace the profile, contact, portrait, and content placeholders. Do not commit credentials; any future integration should use GitHub Actions secrets.
