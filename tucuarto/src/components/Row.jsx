import { useRef } from 'react'
import MovieCard from './MovieCard'

export default function Row({ title, items, top, onOpen, onPlay, myList, onToggleList }) {
  const trackRef = useRef(null)
  const scroll = (dir) => {
    const el = trackRef.current
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  return (
    <section className="row">
      <h2>{title}</h2>
      <div className="row-wrap">
        <button className="arrow left" onClick={() => scroll(-1)} aria-label="Anterior">‹</button>
        <div className={`track ${top ? 'top' : ''}`} ref={trackRef}>
          {items.map((t, i) => (
            <MovieCard key={t.id} title={t} rank={top ? i + 1 : null}
              onOpen={onOpen} onPlay={onPlay}
              inList={myList.includes(t.id)} onToggleList={() => onToggleList(t.id)} />
          ))}
        </div>
        <button className="arrow right" onClick={() => scroll(1)} aria-label="Siguiente">›</button>
      </div>
    </section>
  )
}
