import { useCallback, useEffect, useRef, useState } from 'react'
import { song } from './content.js'

/**
 * One looping track with two possible sources: our own file if it exists,
 * otherwise the artist's official YouTube upload, mounted into `slot`.
 */
export function useSong() {
  const slot = useRef(null)
  const player = useRef(null)
  const wanted = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [source, setSource] = useState('file') // 'file' | 'youtube'
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = new Audio(song.file)
    el.loop = true
    el.preload = 'auto'
    el.volume = song.volume / 100
    const ok = () => setReady(true)
    const missing = () => { player.current = null; setSource('youtube') }
    el.addEventListener('canplay', ok)
    el.addEventListener('error', missing)
    player.current = {
      play: () => el.play().then(() => setPlaying(true)).catch(() => setPlaying(false)),
      pause: () => { el.pause(); setPlaying(false) },
    }
    return () => {
      el.removeEventListener('canplay', ok)
      el.removeEventListener('error', missing)
      el.pause()
    }
  }, [])

  useEffect(() => {
    if (source !== 'youtube') return
    window.onYouTubeIframeAPIReady = () => {
      const { Player, PlayerState } = window.YT
      const mount = slot.current.appendChild(document.createElement('div'))
      const yt = new Player(mount, {
        videoId: song.youtube,
        host: 'https://www.youtube-nocookie.com',
        width: '100%',
        height: '100%',
        playerVars: { playsinline: 1, rel: 0, origin: location.origin },
        events: {
          onReady: () => {
            yt.setVolume(song.volume)
            player.current = { play: () => yt.playVideo(), pause: () => yt.pauseVideo() }
            setReady(true)
            if (wanted.current) yt.playVideo()
          },
          onStateChange: ({ data }) => {
            if (data === PlayerState.PLAYING) setPlaying(true)
            if (data === PlayerState.PAUSED) setPlaying(false)
            if (data === PlayerState.ENDED) yt.playVideo()
          },
        },
      })
    }
    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    script.async = true
    document.body.append(script)
  }, [source])

  // First called from her tap on the envelope: phones block sound otherwise.
  const play = useCallback(() => { wanted.current = true; player.current?.play() }, [])
  const pause = useCallback(() => { wanted.current = false; player.current?.pause() }, [])

  // Go quiet when she leaves the tab, and pick up again when she returns.
  const heard = useRef(false)
  useEffect(() => {
    const onChange = () => {
      if (document.hidden) { heard.current = playing; if (playing) pause() }
      else if (heard.current) play()
    }
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [playing, play, pause])

  return { playing, ready, source, slot, play, pause }
}

/** Calls back with 0..1 as an element passes through the viewport. */
export function useScrollProgress(ref, measure, onProgress) {
  const cb = useRef(onProgress)
  cb.current = onProgress
  useEffect(() => {
    let frame = 0
    const run = () => {
      frame = 0
      cb.current(Math.min(1, Math.max(0, measure(ref.current.getBoundingClientRect(), window.innerHeight))))
    }
    const queue = () => { frame ||= requestAnimationFrame(run) }
    run()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
    }
  }, [ref, measure])
}
