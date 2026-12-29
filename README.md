# The Golden Thread · Garden Edition

[A cycle of thirteen poems by Mark Baldwin-Smith](https://thegoldenthread.garden/), from *The Exile* to *Communion*.

Follow the flowering path or open the [illustrated contents](https://thegoldenthread.garden/poems/). Each poem has a permanent address, a printable page and links to its neighbours. The last poem invites another turn through the garden.

## Reading

- Use the arrow keys to move between poems. Escape returns to the corresponding flower.
- The garden remembers the most recently opened poem in local storage on this browser. Clearing site data removes that bookmark.
- The pages work without JavaScript. Enhanced navigation, copying links, the bookmark and the drawing thread use JavaScript. Reduced motion leaves the thread still.

## Development

Use Node 20.19+ or a current Node 22/24 release. Run `npm ci`, then `npm run dev`. Run `npm run build` and `npm run preview` to check the prerendered publication.

The original cycle lives in `src/data/poems.js`. The build verifies its digest against df3e9bc, then tests the rendered order, titles, epigraphs, stanza and line breaks, text and canonical URLs. Run `npm test` for the source check alone.

The asset step uses Sharp to prepare medallions and 1200 × 630 social cards from the original illustrations. It stages the domain, images and self-hosted Garamond fonts with their OFL licences in generated `public/`. Manuscript drafts and uploads stay out of `dist/`.

Only pushes to main automatically deploy through the [Pages workflow](.github/workflows/deploy.yml). Keep the Garden Edition on its review branch until approved.
