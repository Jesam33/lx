import { useEffect, useRef, useState } from 'react'
import Envelope from './Envelope.jsx'
import Tree from './Tree.jsx'
import { useScrollProgress, useSong } from './hooks.js'
import { frames, letter, signature, song } from './content.js'

const readingLine = (r, h) => (h * 0.82 - r.top) / (r.height + h * 0.18)
const pinned = (r, h) => -r.top / (r.height - h)

/** The ink comes up word by word as she reads down the page. */
function Letter() {
  const body = useRef(null)
  useScrollProgress(body, readingLine, p => {
    const words = body.current.querySelectorAll('span')
    const lit = p * (words.length + 12)
    words.forEach((w, i) => { w.style.opacity = Math.min(1, Math.max(0.16, (lit - i) / 12)) })
  })
  return (
    <section className="letter">
      <div ref={body}>
        <p className="hail"><span>My babe,</span></p>
        {letter.map(text => <p key={text}>{text.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>)}
        <p className="hail"><span>I love you.</span></p>
      </div>
    </section>
  )
}

/** Six frames of one laugh. Scrolling is the projector. */
function Laugh() {
  const section = useRef(null)
  const [at, setAt] = useState(0)
  useScrollProgress(section, pinned, p => {
    const x = Math.min(frames.length - 1, p * (frames.length - 0.4))
    section.current.querySelectorAll('img').forEach((img, i) => {
      img.style.opacity = i === 0 ? 1 : Math.min(1, Math.max(0, x - i + 1))
      img.style.transform = `scale(${1 + x * 0.012})`
    })
    setAt(Math.round(x))
  })
  return (
    <section className="laugh" ref={section}>
      <div className="screen">
        {frames.map(f => <img key={f.src} src={`media/${f.src}.jpg`} alt="" />)}
        <p key={frames[at].line}>{frames[at].line}</p>
      </div>
    </section>
  )
}

function Dance({ onPlay, onStop }) {
  const video = useRef(null)
  const [on, setOn] = useState(false)
  const toggle = () => (video.current.paused ? video.current.play() : video.current.pause())
  return (
    <section className="dance">
      <header><h2>Best show <em>on earth</em></h2><p>Headphones on, nobody watching. Save me a dance.</p></header>
      <div className={`film${on ? ' on' : ''}`}>
        <video ref={video} src="media/dance.mp4" poster="media/dance.jpg" playsInline preload="none"
          onPlay={() => { setOn(true); onPlay() }} onPause={() => { setOn(false); onStop() }} />
        <button onClick={toggle} aria-label={on ? 'Pause her video' : 'Play her video'}>
          <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="39" /><path d="M33 26v28l22-14z" /></svg>
        </button>
      </div>
    </section>
  )
}

export default function App() {
  const [opened, setOpened] = useState(false)
  const music = useSong()
  const resume = useRef(false)

  useEffect(() => { document.documentElement.classList.toggle('sealed', !opened) }, [opened])

  return (
    <>
      <Envelope onFirstTouch={music.play} onOpen={() => setOpened(true)} />
      <main inert={!opened}>
        <section className={`hero${opened ? ' in' : ''}`}>
          <img src="media/26.jpg" alt="Alexandra, looking into the camera" />
          <h1>Merry Christmas, <span>Alexandra</span></h1>
        </section>
        {music.source === 'youtube' && (
          <section className="track"><p>{music.playing ? 'This one’s for you.' : 'Press play, then read slowly.'}</p><div ref={music.slot} /></section>
        )}
        <Letter />
        <Laugh />
        <section className="calls">
          <h2>I’d trade every call for one Christmas in the <em>same room.</em></h2>
          <figure>
            <img src="media/16.jpg" loading="lazy" alt="A lock screen at 05:44 with Alexandra as the wallpaper" />
            <figcaption><b>05:44</b>Before the day gets a word in, there’s you.</figcaption>
          </figure>
          <figure>
            <img src="media/21.jpg" loading="lazy" alt="A video call at 03:37, both smiling with their eyes closed" />
            <figcaption><b>03:37</b>Look at us. Neither one hanging up.</figcaption>
          </figure>
        </section>
        <Tree />
        <Dance
          onPlay={() => { resume.current = music.playing; music.pause() }}
          onStop={() => { if (resume.current) music.play() }} />
        <section className="bye">
          <video src="media/look.mp4" poster="media/look.jpg" autoPlay muted loop playsInline aria-label="Alexandra looking into the camera" />
          <div>
            <h2>Merry Christmas, <em>my love.</em></h2>
            <p className="sign">{signature}</p>
            <p className="credit">{song.link
              ? <a href={song.link} target="_blank" rel="noreferrer">{song.title}, by {song.artist}</a>
              : `${song.title}, by ${song.artist}`}</p>
          </div>
        </section>
      </main>
      {opened && music.ready && (
        <button className={`sound${music.playing ? ' on' : ''}`} onClick={music.playing ? music.pause : music.play}
          aria-label={music.playing ? 'Pause the music' : 'Play the music'}><i /><i /><i /><i /></button>
      )}
    </>
  )
}
