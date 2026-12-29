<h1 align="center">The Golden Thread</h1>

<p align="center"><em>A cycle of thirteen poems by Mark Baldwin-Smith</em></p>

<p align="center">
  <a href="https://thegoldenthread.garden/"><img alt="Garden Edition" src="https://img.shields.io/badge/Garden-Edition-91621B"></a>
  <a href="https://thegoldenthread.garden/poems/"><img alt="Cycle · 13 poems" src="https://img.shields.io/badge/Cycle-13%20poems-285A48"></a>
  <a href="https://thegoldenthread.garden/poems/the-exile/"><img alt="I · The Exile" src="https://img.shields.io/badge/I-The%20Exile-35586B"></a>
  <a href="https://thegoldenthread.garden/poems/communion/"><img alt="XIII · Communion" src="https://img.shields.io/badge/XIII-Communion-882C44"></a>
</p>

<p align="center">
  <a href="https://thegoldenthread.garden/"><img width="300" src="project/images/favicon.png" alt="A white lotus encircled by fine golden tendrils on parchment"></a>
</p>

<p align="center"><strong><a href="https://thegoldenthread.garden/">Enter the garden</a> &nbsp; ✦ &nbsp; <a href="https://thegoldenthread.garden/poems/">All poems</a></strong></p>

> In the darkness of my soul, I found a lotus bud,<br>
> a glimmer of light in the shadows.
>
> — [*The Exile*](https://thegoldenthread.garden/poems/the-exile/)

The first poem opens with a man wandering far from his Lord’s table. The last begins with a prayer to meet Him there.

Between them, a white lotus takes root in the dark. A single flower becomes a garden. *The Golden Thread* traces a Christian journey of conversion and homecoming, from the loneliness of exile to the breaking of bread.

## Along the thread

As you scroll, a golden thread winds from flower to flower. Open an illustration to read, linger in [*The Rose Bower*](https://thegoldenthread.garden/poems/rose-bower/), or follow the path all the way to [*Communion*](https://thegoldenthread.garden/poems/communion/).

Use **←** and **→** to turn the page, or **Esc** to return to your flower. The garden remembers the last poem you opened in this browser. Each poem has a permanent link and a print layout.

<details>
<summary><strong>Growing the garden locally</strong></summary>

With Node.js 20.19+ or a current Node 22 or 24 release, run `npm ci` and `npm run dev`. To preview the published edition, run `npm run build` followed by `npm run preview`.

React and Vite prerender the garden, contents and individual poems so the whole cycle can be read without JavaScript. Sharp prepares the illustrated medallions and sharing cards.

`npm test` checks the [original cycle](src/data/poems.js). The build also verifies the published order, titles, epigraphs, verse lines, stanza breaks and canonical URLs. Pushes to `main` deploy through [GitHub Pages](.github/workflows/deploy.yml).

</details>
