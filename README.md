# Ruihong Cen Personal Website

Astro-based academic personal website for GitHub Pages.

## Commands

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Content

- Name, affiliation, links, research interests, education, experience: `src/data/profile.ts`
- Publications (listed on the homepage): `src/content/publications/publications.json` (optional `image` for a teaser thumbnail: a 16:10 image, or an `.mp4`/`.webm` that plays as a muted loop)
- Projects: `src/content/projects/*.md` (optional `image` in frontmatter)
- Hidden writing: `src/content/writing/*.mdx`

The public navigation is limited to Publications (a link to the homepage section `/#publications`), Projects, and About; the name links home.
The writing section is available at `/writing/`, but it is intentionally unlisted
and marked `noindex, nofollow`.
