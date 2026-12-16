import { useEffect, useMemo, useState } from 'react'
import { titles, rows, TABS } from './data/catalog'
import Profiles, { DEFAULT_PROFILES } from './components/Profiles'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Row from './components/Row'
import DetailModal from './components/DetailModal'
import Player from './components/Player'

export default function App() {
  const [profiles, setProfiles] = useState(DEFAULT_PROFILES)
  const [profile, setProfile] = useState(null)
  const [tab, setTab] = useState('Inicio')
  const [myList, setMyList] = useState([])
  const [detail, setDetail] = useState(null)
  const [playing, setPlaying] = useState(null)

  const toggleList = (id) =>
    setMyList(list => (list.includes(id) ? list.filter(x => x !== id) : [...list, id]))

  // Filtro por pestaña de navegación
  const filtered = useMemo(() => {
    switch (tab) {
      case 'Series': return titles.filter(t => t.type === 'serie')
      case 'Películas': return titles.filter(t => t.type === 'movie')
      case 'Novedades populares': return titles.filter(t => t.new).sort((a, b) => b.popularity - a.popularity)
      case 'Mi lista': return titles.filter(t => myList.includes(t.id))
      default: return null // Inicio muestra carruseles
    }
  }, [tab, myList])

  // Botón atrás del sistema Android (solo existe en la app nativa)
  useEffect(() => {
    let remove
    import('@capacitor/app').then(({ App: CapApp }) => {
      CapApp.addListener('backButton', () => {
        if (playing) setPlaying(null)
        else if (detail) setDetail(null)
        else CapApp.exitApp()
      }).then(h => { remove = h.remove })
    }).catch(() => {}) // en el navegador no hay Capacitor: se ignora
    return () => { remove && remove() }
  }, [playing, detail])

  if (!profile) {
    return <Profiles profiles={profiles} setProfiles={setProfiles} onPick={setProfile} />
  }

  return (
    <div className="app fade-in">
      <Navbar
        profile={profile}
        tab={tab}
        tabs={TABS}
        onTab={setTab}
        onOpen={setDetail}
        onSwitchProfile={() => setProfile(null)}
      />

      <main>
        {tab === 'Inicio' && (
          <>
            <Hero onPlay={setPlaying} onInfo={setDetail} />
            <div className="rows">
              {rows.map(r => (
                <Row key={r.title} {...r} onOpen={setDetail} onPlay={setPlaying}
                  myList={myList} onToggleList={toggleList} />
              ))}
            </div>
          </>
        )}

        {tab !== 'Inicio' && (
          <section className="grid-page">
            <h1 className="page-title">{tab}</h1>
            {filtered.length === 0 && <p className="empty">Tu lista está vacía. Agrega títulos con el botón +.</p>}
            <div className="grid">
              {filtered.map(t => (
                <button key={t.id} className="grid-item" onClick={() => setDetail(t)}>
                  <span className="poster" style={{ '--hue': t.hue }}>{t.title}</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

      {detail && (
        <DetailModal
          title={detail}
          inList={myList.includes(detail.id)}
          onToggleList={() => toggleList(detail.id)}
          onPlay={(t) => { setDetail(null); setPlaying(t) }}
          onClose={() => setDetail(null)}
        />
      )}

      {playing && <Player title={playing} onBack={() => setPlaying(null)} />}
    </div>
  )
}
