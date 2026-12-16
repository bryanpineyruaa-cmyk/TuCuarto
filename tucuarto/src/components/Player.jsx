import { useEffect, useRef, useState } from 'react'

const fmt = (s) => {
  if (!isFinite(s)) return '0:00'
  const m = Math.floor(s / 60), r = Math.floor(s % 60)
  return `${m}:${String(r).padStart(2, '0')}`
}

export default function Player({ title, onBack }) {
  const wrapRef = useRef(null)
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onBack()
      if (e.key === ' ') { e.preventDefault(); togglePlay() }
    }
    window.addEventListener('keydown', onKey)
    videoRef.current?.play().catch(() => {})
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const togglePlay = () => {
    const v = videoRef.current
    v.paused ? v.play() : v.pause()
  }
  const seek = (e) => { videoRef.current.currentTime = Number(e.target.value) }
  const changeVolume = (e) => {
    const v = Number(e.target.value)
    setVolume(v)
    videoRef.current.volume = v
  }
  const fullscreen = () => {
    document.fullscreenElement ? document.exitFullscreen() : wrapRef.current.requestFullscreen()
  }

  return (
    <div className="player" ref={wrapRef}>
      <video
        ref={videoRef}
        src={title.video}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={e => setTime(e.target.currentTime)}
        onLoadedMetadata={e => setDuration(e.target.duration)}
        onClick={togglePlay}
        onEnded={() => setPlaying(false)}
      />
      <button className="player-back" onClick={onBack}>← Volver</button>

      <div className="player-controls">
        <input className="progress" type="range" min="0" max={duration || 0} step="0.1"
          value={time} onChange={seek} aria-label="Progreso" />
        <div className="controls-row">
          <button onClick={togglePlay} aria-label={playing ? 'Pausar' : 'Reproducir'}>
            {playing ? '❚❚' : '▶'}
          </button>
          <span className="time">{fmt(time)} / {fmt(duration)}</span>
          <span className="title-small">{title.title}</span>
          <div className="volume">
            <span>{volume === 0 ? '🔇' : '🔊'}</span>
            <input type="range" min="0" max="1" step="0.05" value={volume}
              onChange={changeVolume} aria-label="Volumen" />
          </div>
          <button onClick={fullscreen} aria-label="Pantalla completa">⛶</button>
        </div>
      </div>
    </div>
  )
}
