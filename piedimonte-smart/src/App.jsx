import Intestazione from './components/Intestazione.jsx'
import BarraNavigazione from './components/BarraNavigazione.jsx'
import Oggi from './sections/Oggi.jsx'
import Trasporti from './sections/Trasporti.jsx'
import Eventi from './sections/Eventi.jsx'
import Segnalazioni from './sections/Segnalazioni.jsx'
import { useSezioneAttiva } from './hooks/useSezioneAttiva.js'

const SEZIONI = {
  oggi: Oggi,
  trasporti: Trasporti,
  eventi: Eventi,
  segnalazioni: Segnalazioni,
}

export default function App() {
  const [sezione, vaiA] = useSezioneAttiva()
  const Sezione = SEZIONI[sezione]

  return (
    <div className="min-h-dvh bg-white">
      {/* Pulsante e non link: l'hash dell'URL è usato per la navigazione tra sezioni */}
      <button
        type="button"
        onClick={() => document.getElementById('contenuto')?.focus()}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:text-white"
      >
        Vai al contenuto
      </button>
      <Intestazione />
      <main id="contenuto" tabIndex={-1} className="mx-auto max-w-2xl px-4 pt-5 pb-32">
        <Sezione />
      </main>
      <BarraNavigazione attiva={sezione} onCambia={vaiA} />
    </div>
  )
}
