# Mansa website

The new website for [Mansa](https://www.mymansa.ai), the AI built for Africa by African Languages Lab.

**See it live: https://anitaojoneogu-creator.github.io/mansa-website/**

This is a design preview. The customers, quotes and benchmark scores are samples from the design, and prices aren't final. They are listed in [content/unverified.ts](content/unverified.ts), and each needs to be confirmed or replaced before launch.

## Run it

You need Node.js 24.

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

| Folder | What's in it |
| --- | --- |
| `content` | Every word on the site |
| `components` | The parts pages are made of |
| `app` | One folder for each page |
| `styles` | The look. Colours, sizes and curves are in `tokens.css` |
| `public` | Photos and the film |

Read [DESIGN.md](DESIGN.md) before changing how anything looks or moves.

## Search and sharing

- **Titles and descriptions** for search results are in `content/seo.ts`. A page not listed there uses its own title and summary.
- **A new page** needs one line in `ENTRIES` in `components/seo.tsx`, plus `metaOf('<path>')` and `<Schema path="<path>" />` in its `page.tsx`. The build stops with a clear error if the line is missing.
- That list also makes the sitemap (`/sitemap.xml`), each page's address for search engines, its structured data, and the picture shown when it's shared (`/og/<page>/card.jpg`, drawn at build time from the page's title and photo).
- Pages that aren't built yet are left out of search. The preview is left out entirely.

## Before you push

```sh
npm run check:design && npm run typecheck && npm run build
```

Every push to `main` updates the live preview in a few minutes. The gold bar at the top and the "don't index" setting are only in that preview; a normal build has neither.

Built with Next.js, React and plain CSS. Fonts: Sora, Montserrat and Roboto Mono, with their licenses in `app/fonts`.
