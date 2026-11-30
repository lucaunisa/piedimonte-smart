import { useMemo, useState } from 'react'
import { CalendarDays, Clock, Info, MapPin } from 'lucide-react'
import { CATEGORIE_EVENTI, eventi } from '../data/eventi.js'
import Scheda from '../components/Scheda.jsx'
import TitoloSezione from '../components/TitoloSezione.jsx'
import Filtri from '../components/Filtri.jsx'
import { dataBreve, daIso, inizioGiorno } from '../utils/date.js'

const OPZIONI_CATEGORIA = [
  { valore: 'tutte', etichetta: 'Tutti' },
  ...CATEGORIE_EVENTI.map((c) => ({ valore: c, etichetta: c })),
]

function periodo(evento) {
  if (!evento.dataFine || evento.dataFine === evento.data) return dataBreve(evento.data)
  return `Dal ${dataBreve(evento.data)} al ${dataBreve(evento.dataFine)}`
}

export default function Eventi() {
  const [categoria, setCategoria] = useState('tutte')

  // Mostra solo gli eventi non ancora conclusi, in ordine di data
  const prossimi = useMemo(() => {
    const oggi = inizioGiorno()
    return eventi
      .filter((e) => daIso(e.dataFine ?? e.data) >= oggi)
      .filter((e) => categoria === 'tutte' || e.categoria === categoria)
      .sort((a, b) => daIso(a.data) - daIso(b.data))
  }, [categoria])

  return (
    <div className="space-y-5">
      <TitoloSezione livello={1} Icona={CalendarDays} descrizione="Appuntamenti a Piedimonte e nel Parco del Matese.">
        Eventi
      </TitoloSezione>

      <p className="flex items-start gap-2 rounded-xl border-2 border-amber-700 bg-amber-50 p-3 text-base font-semibold">
        <Info size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
        Eventi d'esempio: la bacheca verrà collegata alle fonti ufficiali.
      </p>

      <Filtri etichetta="Filtra per categoria" opzioni={OPZIONI_CATEGORIA} valore={categoria} onCambia={setCategoria} />

      <ul className="space-y-3">
        {prossimi.map((e) => (
          <li key={e.id}>
            <Scheda>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-brand px-3 py-1 text-sm font-bold text-white">{e.categoria}</span>
                <span
                  className={`rounded-lg border-2 px-3 py-0.5 text-sm font-bold ${
                    e.gratuito ? 'border-green-800 text-green-900' : 'border-black text-black'
                  }`}
                >
                  {e.gratuito ? 'Ingresso libero' : 'A pagamento'}
                </span>
              </div>
              <h2 className="mt-3 text-xl leading-snug font-extrabold">{e.titolo}</h2>
              <ul className="mt-2 space-y-1">
                <li className="flex items-start gap-2 font-semibold">
                  <CalendarDays size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {periodo(e)}
                </li>
                <li className="flex items-start gap-2">
                  <Clock size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {e.ora}
                </li>
                <li className="flex items-start gap-2">
                  <MapPin size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {e.luogo}
                </li>
              </ul>
              <p className="mt-3 text-base text-gray-800">{e.descrizione}</p>
            </Scheda>
          </li>
        ))}
      </ul>

      {prossimi.length === 0 && (
        <Scheda className="text-center">
          <p className="text-lg font-semibold">Nessun evento in programma per questa categoria.</p>
        </Scheda>
      )}
    </div>
  )
}
