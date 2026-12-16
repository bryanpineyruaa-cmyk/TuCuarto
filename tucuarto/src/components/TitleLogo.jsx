import { useState } from 'react'

// Muestra el logo PNG del título; si el archivo no existe, usa el nombre en texto.
export default function TitleLogo({ title, as: Tag = 'h1', className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <Tag className={className}>{title.title}</Tag>
  return (
    <img className={`title-logo ${className}`} src={title.logo} alt={title.title}
      onError={() => setFailed(true)} />
  )
}
