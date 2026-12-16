import { useEffect, useState } from 'react'
import { titles } from '../data/catalog'

export default function Navbar({ profile, tab, tabs, onTab, onOpen, onSwitchProfile }) {
  const [scrolled, setScrolled] = useState(false)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const results = query.trim()
    ? titles.filter(t => t.title.toLowerCase().includes(query.trim().toLowerCase()))
    : []

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-left">
        <span className="logo">TuCuarto</span>
        <nav className="tabs">
          {tabs.map(t => (
            <button key={t} className={tab === t ? 'active' : ''} onClick={() => onTab(t)}>{t}</button>
          ))}
        </nav>
      </div>

      <div className="nav-right">
        <div className="search">
          <input
            type="search"
            placeholder="Títulos, personas, géneros"
            value={query}
            onChange={e => { setQuery(e.target.value); setOpen(true) }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            aria-label="Buscar"
          />
          {open && results.length > 0 && (
            <ul className="search-dropdown">
              {results.map(t => (
                <li key={t.id}>
                  <button onMouseDown={() => { onOpen(t); setQuery('') }}>
                    <span className="mini-dot" style={{ '--hue': t.hue }} />
                    {t.title} <small>{t.year} · {t.type === 'serie' ? 'Serie' : 'Película'}</small>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <button className="nav-avatar" style={{ background: profile.color }} onClick={onSwitchProfile}
          title={`Cambiar perfil (${profile.name})`}>{profile.emoji}</button>
      </div>
    </header>
  )
}
