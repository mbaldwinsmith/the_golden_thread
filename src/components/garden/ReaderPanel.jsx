import { useEffect, useRef, useState } from 'react'
import { author, poemPath, neighbour, followLink } from '../../publication.js'

export default function ReaderPanel({ poem, index, total }) {
  const ref = useRef(null)
  const [share, setShare] = useState('')
  const [ready, setReady] = useState(false)
  const back = '/#' + poem.id
  const first = index === 0,
    last = index === total - 1
  const prev = neighbour(index, -1),
    next = neighbour(index, 1)
  function go(p) {
    history.pushState(null, '', poemPath(p))
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
  useEffect(() => {
    setReady(true)
    setShare('')
    try {
      localStorage.setItem('thread-place', poem.id)
    } catch {}
    ref.current.scrollTop = 0
    ref.current.focus({ preventScroll: true })
    function key(e) {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.repeat ||
        (e.key !== 'Escape' && !window.getSelection().isCollapsed)
      )
        return
      if (e.key === 'Escape') location.assign(back)
      if (e.key === 'ArrowLeft') go(prev)
      if (e.key === 'ArrowRight') go(next)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [poem])
  async function copy() {
    const url = location.origin + poemPath(poem)
    try {
      await navigator.clipboard.writeText(url)
      setShare('Link copied')
    } catch {
      setShare(url)
    }
  }
  return (
    <main
      className="reader-panel"
      tabIndex={-1}
      ref={ref}
      aria-labelledby="poem-title"
      style={{ '--wash': poem.palette.wash, '--ink': poem.palette.ink }}
    >
      <nav className="bar" aria-label="Collection">
        <a href={back}>← Garden</a>
        <span>
          {index + 1} / {total}
        </span>
        <a href="/poems/">All poems</a>
      </nav>
      <article key={poem.id}>
        <img className="seal" src={'/images/' + poem.id + '.webp'} width="120" height="120" alt="" />
        <div className="small">{poem.label}</div>
        <h1 id="poem-title">{poem.title}</h1>
        <div className="credit">
          <span>{author}</span> · <a href="/poems/">The Golden Thread</a>
        </div>
        <p className="epigraph">{poem.epigraph}</p>
        <div className="rule" aria-hidden="true">
          ✦
        </div>
        <div className="reader-body">
          {poem.body.split(/\r?\n\r?\n/).map((stanza, i) => (
            <p key={i}>
              {stanza.split(/\r?\n/).map((line, j) => (
                <span key={j}>{line}</span>
              ))}
            </p>
          ))}
        </div>
        <div className="rule" aria-hidden="true">
          ✦
        </div>
        {last && (
          <a className="home" href={back}>
            Return to the garden
          </a>
        )}
        <nav className="adjacent" aria-label="Poem navigation">
          <a href={poemPath(prev)} onClick={(e) => followLink(e, () => go(prev))}>
            <small>{first ? '← Last poem' : '← Previous'}</small>
            {prev.title}
          </a>
          <a href={poemPath(next)} onClick={(e) => followLink(e, () => go(next))}>
            <small>{last ? 'Begin anew →' : 'Next →'}</small>
            {next.title}
          </a>
        </nav>
        {ready && <button onClick={copy}>Copy poem link</button>}
        <div role="status">{share}</div>
      </article>
    </main>
  )
}
