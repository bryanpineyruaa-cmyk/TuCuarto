import { useState } from 'react'

// En celular no hay hover: la tarjeta solo se abre al tocarla.
const CAN_HOVER = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches

// Al pasar el mouse, la tarjeta se expande y reproduce un mini-preview silenciado.
export default function MovieCard({ title, rank, onOpen, onPlay, inList, onToggleList }) {
  const [hover, setHover] = useState(false)

  return (
    <div className={`card ${hover ? 'expanded' : ''} ${rank ? 'with-rank' : ''}`}
      onMouseEnter={() => CAN_HOVER && setHover(true)} onMouseLeave={() => setHover(false)}>
      {rank && <span className="rank">{rank}</span>}
      <button className="card-poster" style={{ '--hue': title.hue }} onClick={() => onOpen(title)}>
        <span>{title.title}</span>
        {hover && (
          <video className="mini-preview" src={title.video} autoPlay muted loop playsInline />
        )}
      </button>
      {hover && (
        <div className="card-info">
          <div className="quick-controls">
            <button className="round" onClick={() => onPlay(title)} aria-label="Reproducir">▶</button>
            <button className="round" onClick={onToggleList} aria-label="Agregar a Mi lista">
              {inList ? '✓' : '+'}
            </button>
            <button className="round" onClick={() => onOpen(title)} aria-label="Más información">⌄</button>
          </div>
          <p className="meta">{title.match}% · {title.duration}</p>
          <p className="genre">{title.genre}</p>
        </div>
      )}
    </div>
  )
}
