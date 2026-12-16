import { useState } from 'react'

export const DEFAULT_PROFILES = [
  { id: 1, name: 'Ana', emoji: '🦊', color: '#c8553d' },
  { id: 2, name: 'Mateo', emoji: '🐻', color: '#3d7ea6' },
  { id: 3, name: 'Niños', emoji: '🐼', color: '#6a994e' },
]
const EMOJIS = ['🦊', '🐻', '🐼', '🦉', '🐙', '🦄', '🐸', '🐯']
const COLORS = ['#c8553d', '#3d7ea6', '#6a994e', '#8e6bbf', '#d19a2e']

export default function Profiles({ profiles, setProfiles, onPick }) {
  const [editing, setEditing] = useState(false)
  const [editId, setEditId] = useState(null)

  const update = (id, patch) =>
    setProfiles(ps => ps.map(p => (p.id === id ? { ...p, ...patch } : p)))

  const current = profiles.find(p => p.id === editId)

  return (
    <div className="profiles fade-in">
      <h1 className="profiles-title">¿Quién está viendo ahora?</h1>
      <div className="profile-list">
        {profiles.map(p => (
          <div key={p.id} className="profile-item">
            <button
              className="avatar"
              style={{ background: p.color }}
              onClick={() => (editing ? setEditId(p.id) : onPick(p))}
              aria-label={`Entrar como ${p.name}`}
            >
              <span>{p.emoji}</span>
              {editing && <span className="avatar-edit">✎</span>}
            </button>
            <span className="profile-name">{p.name}</span>
          </div>
        ))}
      </div>

      <button className="ghost-btn" onClick={() => { setEditing(e => !e); setEditId(null) }}>
        {editing ? 'Listo' : 'Editar perfiles'}
      </button>

      {current && (
        <div className="profile-editor fade-in">
          <input
            value={current.name}
            maxLength={14}
            onChange={e => update(current.id, { name: e.target.value })}
            aria-label="Nombre del perfil"
          />
          <div className="swatch-row">
            {EMOJIS.map(em => (
              <button key={em} className={`swatch ${current.emoji === em ? 'on' : ''}`}
                onClick={() => update(current.id, { emoji: em })}>{em}</button>
            ))}
          </div>
          <div className="swatch-row">
            {COLORS.map(c => (
              <button key={c} className={`dot ${current.color === c ? 'on' : ''}`}
                style={{ background: c }} onClick={() => update(current.id, { color: c })}
                aria-label={`Color ${c}`} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
