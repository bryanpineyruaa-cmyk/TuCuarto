import TitleLogo from './TitleLogo'

export default function DetailModal({ title, inList, onToggleList, onPlay, onClose }) {
  return (
    <div className="modal-backdrop fade-in" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Cerrar">✕</button>
        <div className="modal-hero" style={{ '--hue': title.hue }}>
          <TitleLogo title={title} as="h2" />
        </div>
        <div className="modal-body">
          <div className="modal-actions">
            <button className="btn primary" onClick={() => onPlay(title)}>▶ Reproducir</button>
            <button className="btn ghost" onClick={onToggleList}>{inList ? '✓ En Mi lista' : '+ Mi lista'}</button>
          </div>
          <p className="meta">
            <span className="match">{title.match}% coincidencia</span> · {title.year} · {title.duration} · {title.genre}
          </p>
          <p>{title.synopsis}</p>
          <p className="cast"><strong>Reparto:</strong> {title.cast.join(', ')}</p>

          {title.episodes && (
            <div className="episodes">
              <h3>Episodios</h3>
              <ol>
                {title.episodes.map((ep, i) => (
                  <li key={ep}>
                    <button onClick={() => onPlay(title)}>
                      <span>{i + 1}. {ep}</span>
                      <small>{45 + (i % 3) * 4} min</small>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
