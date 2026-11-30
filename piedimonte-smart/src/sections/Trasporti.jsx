import { useMemo, useState } from 'react'
import { Bus, MapPin, Search, Train } from 'lucide-react'
import trasporti from '../data/trasporti.json'
import Scheda from '../components/Scheda.jsx'
import TitoloSezione from '../components/TitoloSezione.jsx'
import PulsanteLink from '../components/PulsanteLink.jsx'
import Filtri from '../components/Filtri.jsx'

const { linkUfficiali, lineePrincipali } = trasporti

const OPZIONI_MEZZO = [
  { valore: 'tutti', etichetta: 'Tutti' },
  { valore: 'Treno', etichetta: 'Treni EAV' },
  { valore: 'Bus', etichetta: 'Bus AIR' },
]

// Collega ogni linea al portale ufficiale del suo operatore
function portaleOperatore(linea) {
  if (linea.operatore.startsWith('EAV')) return { href: linkUfficiali.orariTreniEAV, nome: 'EAV' }
  if (linea.operatore.startsWith('AIR')) return { href: linkUfficiali.orariBusAIR, nome: 'AIR Campania' }
  return null
}

function normalizza(testo) {
  return testo.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
}

export default function Trasporti() {
  const [mezzo, setMezzo] = useState('tutti')
  const [ricerca, setRicerca] = useState('')

  const linee = useMemo(() => {
    const q = normalizza(ricerca.trim())
    return lineePrincipali.filter((l) => {
      const okMezzo = mezzo === 'tutti' || l.mezzo === mezzo
      const okRicerca = !q || normalizza(`${l.id} ${l.tratta} ${l.fermataPartenza}`).includes(q)
      return okMezzo && okRicerca
    })
  }, [mezzo, ricerca])

  return (
    <div className="space-y-5">
      <TitoloSezione
        livello={1}
        Icona={Bus}
        descrizione="Linee principali da Piedimonte Matese. Gli orari aggiornati sono sui portali ufficiali."
      >
        Trasporti
      </TitoloSezione>

      <div className="space-y-3">
        <Filtri etichetta="Filtra per mezzo" opzioni={OPZIONI_MEZZO} valore={mezzo} onCambia={setMezzo} />
        <label className="block">
          <span className="mb-1 block text-base font-bold">Cerca una destinazione</span>
          <span className="relative block">
            <Search size={22} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={ricerca}
              onChange={(e) => setRicerca(e.target.value)}
              placeholder="Es. Caserta, Napoli, Benevento"
              className="min-h-12 w-full rounded-xl border-2 border-black bg-white py-2 pr-3 pl-11 text-lg placeholder:text-gray-600"
            />
          </span>
        </label>
      </div>

      <p className="text-base font-semibold" aria-live="polite">
        {linee.length === 1 ? '1 linea trovata' : `${linee.length} linee trovate`}
      </p>

      <ul className="space-y-3">
        {linee.map((l) => {
          const portale = portaleOperatore(l)
          const Icona = l.mezzo === 'Treno' ? Train : Bus
          return (
            <li key={l.id}>
              <Scheda>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-black px-3 py-1 text-base font-extrabold text-white">
                    <Icona size={20} aria-hidden="true" />
                    {l.id}
                  </span>
                  <span className="text-base font-semibold text-gray-800">{l.operatore}</span>
                </div>
                <h2 className="mt-3 text-xl leading-snug font-extrabold">{l.tratta}</h2>
                <p className="mt-2 flex items-start gap-2">
                  <MapPin size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="font-semibold">Partenza: </span>
                    {l.fermataPartenza}
                  </span>
                </p>
                {l.note && <p className="mt-2 text-base text-gray-800">{l.note}</p>}
                {portale && (
                  <PulsanteLink href={portale.href} className="mt-4 w-full">
                    Orari ufficiali {portale.nome}
                  </PulsanteLink>
                )}
              </Scheda>
            </li>
          )
        })}
      </ul>

      {linee.length === 0 && (
        <Scheda className="text-center">
          <p className="text-lg font-semibold">Nessuna linea corrisponde alla ricerca.</p>
        </Scheda>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <PulsanteLink href={linkUfficiali.orariTreniEAV}>Portale EAV (treni)</PulsanteLink>
        <PulsanteLink href={linkUfficiali.orariBusAIR}>Portale AIR Campania (bus)</PulsanteLink>
      </div>
    </div>
  )
}
