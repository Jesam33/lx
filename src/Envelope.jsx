import { useEffect, useRef, useState } from 'react'
import Lights from './Lights.jsx'

const COPY = {
  front: ['Stop.', 'Turn it over'],
  back: ['Wait a minute.', 'Break the seal'],
}

/** front -> back -> open -> leaving -> gone */
export default function Envelope({ onFirstTouch, onOpen }) {
  const [phase, setPhase] = useState('front')
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const advance = () => {
    if (phase === 'front') {
      onFirstTouch()
      setPhase('back')
    } else if (phase === 'back') {
      setPhase('open')
      timers.current = [
        setTimeout(() => { setPhase('leaving'); onOpen() }, 3300),
        setTimeout(() => setPhase('gone'), 4900),
      ]
    }
  }
  if (phase === 'gone') return null
  const [line, hint] = COPY[phase] ?? COPY.back

  return (
    <div className={`desk is-${phase}`}>
      <Lights />
      <div className="envelope" aria-hidden="true">
        <div className="side address">
          <span className="name">Alexandra</span>
          <div className="stamp"><img src="media/12.jpg" alt="" /></div>
          <svg className="postmark" viewBox="0 0 150 70">
            <circle cx="35" cy="35" r="31" /><circle cx="35" cy="35" r="21" />
            <text x="35" y="33">25 DEC</text><text x="35" y="43">2026</text>
            <path d="M66 18q10-6 20 0t20 0 20 0 20 0M69 29q10-6 20 0t20 0 20 0 17 0M69 40q10-6 20 0t20 0 20 0 17 0M66 51q10-6 20 0t20 0 20 0 20 0" />
          </svg>
        </div>
        <div className="side reverse">
          <div className="inside" />
          <div className="flap-in"><i /></div>
          <div className="card"><img src="media/26.jpg" alt="" /></div>
          <div className="pocket"><i className="left" /><i className="right" /><i className="base" /></div>
          <div className="flap"><i /></div>
          <div className="seal"><img src="media/seal.webp" alt="" /><img src="media/seal.webp" alt="" /></div>
        </div>
      </div>
      <p className="cue"><em key={line}>{line}</em><span>{hint}</span></p>
      <button className="hit" onClick={advance} aria-label={`${line} ${hint}`} />
    </div>
  )
}
