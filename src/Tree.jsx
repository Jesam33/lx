import { useEffect, useRef, useState } from 'react'
import Lights from './Lights.jsx'
import { tree } from './content.js'

const prints = tree.flat()

/** A strand of lights hung under each row, sagging between its ends. */
function Strand({ flip }) {
  const bulbs = Array.from({ length: 11 }, (_, i) => i / 10)
  return (
    <svg className="strand" viewBox="0 0 200 22" style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden="true">
      <path d="M0 3Q110 34 200 6" />
      {bulbs.map((t, i) => (
        <circle key={t} r="1.5" style={{ animationDelay: `${-i * 1.7}s` }}
          cx={2 * t * (1 - t) * 110 + t * t * 200} cy={(1 - t) ** 2 * 3 + 2 * t * (1 - t) * 34 + t * t * 6} />
      ))}
    </svg>
  )
}

function Lightbox({ start, onClose }) {
  const dialog = useRef(null)
  const reel = useRef(null)
  useEffect(() => {
    dialog.current.showModal()
    reel.current.scrollLeft = start * reel.current.clientWidth
  }, [start])
  const step = d => reel.current.scrollBy({ left: d * reel.current.clientWidth, behavior: 'smooth' })
  const onKey = e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) }
  }
  return (
    <dialog ref={dialog} onClose={onClose} onKeyDown={onKey} aria-label="Photographs">
      <div className="reel" ref={reel}>
        {prints.map(([id, note], i) => (
          <figure key={id}>
            <img src={`media/${id}.jpg`} alt="Alexandra" loading={Math.abs(i - start) < 2 ? 'eager' : 'lazy'} />
            <figcaption>{note}</figcaption>
          </figure>
        ))}
      </div>
      <nav>
        <button onClick={() => step(-1)}>Previous</button>
        <button onClick={() => dialog.current.close()}>Close</button>
        <button onClick={() => step(1)}>Next</button>
      </nav>
    </dialog>
  )
}

export default function Tree() {
  const [open, setOpen] = useState(null)
  return (
    <section className="tree">
      <Lights />
      <header><h2>I trimmed the tree <em>with you</em></h2><p>Each one opens. There’s a note behind every picture.</p></header>
      <div className="boughs">
        {tree.map((row, r) => (
          <div className="bough" key={r} style={{ '--n': row.length }}>
            {row.map(([id, note]) => (
              <button key={id} onClick={() => setOpen(prints.findIndex(p => p[0] === id))} aria-label={`Open photograph: ${note}`}>
                <img src={`media/t${id}.jpg`} alt="" loading="lazy" />
              </button>
            ))}
            <Strand flip={r % 2 === 1} />
          </div>
        ))}
      </div>
      {open !== null && <Lightbox start={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
