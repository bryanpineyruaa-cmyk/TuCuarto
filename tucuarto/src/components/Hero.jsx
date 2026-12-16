import { useRef, useState } from 'react'
import { titles } from '../data/catalog'
import TitleLogo from './TitleLogo'

export default function Hero({ onPlay, onInfo }) {
  const featured = titles.find(t => t.featured) || titles[2]
  const [muted, setMuted] = useState(true)
  const videoRef = useRef(null)

  const toggleSound = () => {
    setMuted(m => {
      if (videoRef.current) videoRef.current.muted = !m
      return !m
    })
  }

  return (
    <section className="hero" style={{ '--hue': featured.hue }}>
      <video ref={videoRef} className="hero-video" src={featured.video}
        autoPlay loop muted={muted} playsInline />
      <div className="hero-shade" />
      <div className="hero-content">
        <span className="hero-badge">Nueva temporada</span>
        <TitleLogo title={featured} />
        <p className="hero-meta">{featured.match}% para ti · {featured.year} · {featured.duration}</p>
        <p className="hero-synopsis">{featured.synopsis}</p>
        <div className="hero-actions">
          <button className="btn primary" onClick={() => onPlay(featured)}>▶ Reproducir</button>
          <button className="btn ghost" onClick={() => onInfo(featured)}>ⓘ Más información</button>
        </div>
      </div>
      <button className="sound-btn" onClick={toggleSound} aria-label="Sonido">
        {muted ? '🔇' : '🔊'}
      </button>
    </section>
  )
}
