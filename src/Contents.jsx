import { POEMS } from './data/poems.js'
import { author, poemPath } from './publication.js'
import Sprig from './components/Sprig.jsx'

export default function Contents() {
  return (
    <main className="contents">
      <a href="/">← The garden</a>
      <div className="crest">
        <Sprig />
        <span>✦</span>
      </div>
      <h1>All poems</h1>
      <p>
        The Golden Thread · <span>{author}</span>
      </p>
      <ol>
        {POEMS.map((p, i) => (
          <li key={p.id}>
            <a href={poemPath(p)}>
              <span className="small">{String(i + 1).padStart(2, '0')}</span>
              <img alt="" loading="lazy" src={'/images/' + p.id + '.webp'} width="52" height="52" />
              {p.title}
            </a>
          </li>
        ))}
      </ol>
      <a href="/">Return to the garden</a>
    </main>
  )
}
