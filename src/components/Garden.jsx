import { useEffect, useRef, useState } from 'react'
import { POEMS } from '../data/poems.js'
import { author, poemPath } from '../publication.js'
import Sprig from './Sprig.jsx'

export default function Garden() {
  const list = useRef(null)
  const [last, setLast] = useState()
  useEffect(() => {
    function resume() {
      try {
        setLast(POEMS.find((p) => p.id === localStorage.getItem('thread-place')))
      } catch {}
    }
    resume()
    window.addEventListener('pageshow', resume)
    const paths = [...list.current.querySelectorAll('.gold')]
    let frame
    function draw() {
      frame = null
      const { top, height } = list.current.getBoundingClientRect()
      const progress = ((innerHeight * 0.56 - top) * POEMS.length) / height - 0.37
      paths.forEach((path, i) => {
        const value = String(1 - Math.max(0, Math.min(1, progress - i)))
        if (path.style.strokeDashoffset !== value) path.style.strokeDashoffset = value
      })
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    draw()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('pageshow', resume)
    }
  }, [])
  return (
    <main id="top">
      <header className="hero">
        <div className="crest">
          <Sprig />
          <span>✦</span>
        </div>
        <p className="small">
          A poetic cycle by <span>{author}</span>
        </p>
        <h1>
          The Golden
          <br />
          <em>Thread</em>
        </h1>
        <p className="invitation">Thirteen poems. One journey.</p>
        <a className="begin" href="#the-exile">
          Follow the thread <span aria-hidden="true">↓</span>
        </a>
        <a href="/poems/">All poems</a>
        <div className="resume">{last && <a href={poemPath(last)}>Resume · {last.title}</a>}</div>
      </header>
      <ol className="garden" aria-label="The thirteen poems" ref={list}>
        {POEMS.map((p, i) => {
          const final = i === POEMS.length - 1
          const x = final ? 50 : i % 2 ? 71 : 29
          const next = i === 11 ? 50 : 100 - x
          const curve = `M${x} 0 C${x === 29 ? 91 : 9} 8 ${x === 29 ? 44 : 56} 85 ${next} 100`
          return (
            <li key={p.id} style={{ '--x': x + '%', '--wash': p.palette.wash }}>
              {!final && (
                <svg
                  className="thread"
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <path d={curve} stroke="#b79a64" />
                  <path className="gold" d={curve} pathLength="1" stroke="#b4791c" strokeWidth=".38" />
                </svg>
              )}
              <a className="flower" id={p.id} href={poemPath(p)}>
                <div className="portrait">
                  <Sprig stage={Math.floor(i / 2)} />
                  <img
                    loading="lazy"
                    width="160"
                    height="160"
                    src={'/images/' + p.id + '.webp'}
                    alt=""
                  />
                </div>
                <span className="small">{String(i + 1).padStart(2, '0')}</span>
                <span className="caption">{p.title}</span>
              </a>
            </li>
          )
        })}
      </ol>
      <footer className="coda">
        <span aria-hidden="true">✦</span>
        <blockquote>
          Home, at last,
          <br />
          an exile no more.
        </blockquote>
        <cite>— The Exile</cite>
        <a href="#top">↑ Return to the beginning</a>
        <a href="/poems/">All poems</a>
      </footer>
    </main>
  )
}
