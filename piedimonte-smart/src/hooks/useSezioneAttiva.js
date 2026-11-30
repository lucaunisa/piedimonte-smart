import { useCallback, useEffect, useState } from 'react'

const SEZIONI_VALIDE = ['oggi', 'trasporti', 'eventi', 'segnalazioni']
const PREDEFINITA = 'oggi'

function leggiDaHash() {
  const id = window.location.hash.replace('#', '')
  return SEZIONI_VALIDE.includes(id) ? id : PREDEFINITA
}

// Tiene la sezione attiva sincronizzata con l'URL (#trasporti, #eventi...),
// così il tasto "indietro" del telefono funziona e le sezioni si possono condividere.
export function useSezioneAttiva() {
  const [sezione, setSezione] = useState(leggiDaHash)

  useEffect(() => {
    const aggiorna = () => setSezione(leggiDaHash())
    window.addEventListener('hashchange', aggiorna)
    return () => window.removeEventListener('hashchange', aggiorna)
  }, [])

  const vaiA = useCallback((id) => {
    if (id === leggiDaHash()) return
    window.location.hash = id
    window.scrollTo({ top: 0 })
  }, [])

  return [sezione, vaiA]
}
