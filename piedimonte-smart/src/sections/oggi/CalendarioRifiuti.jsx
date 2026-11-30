import { ChevronDown, Trash2 } from 'lucide-react'
import rifiuti from '../../data/rifiuti.json'
import PulsanteChiamata from '../../components/PulsanteChiamata.jsx'

const { calendarioSettimanale, infoIsolaEcologica } = rifiuti

// Ordine lunedì → domenica, più naturale da leggere
const ORDINE = [1, 2, 3, 4, 5, 6, 0]

export default function CalendarioRifiuti({ giornoOggi }) {
  const settimana = ORDINE.map((id) => calendarioSettimanale.find((c) => c.giornoId === id)).filter(Boolean)

  return (
    <details className="group rounded-2xl border-2 border-black bg-white">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-2 p-4 text-lg font-bold">
        <span className="flex items-center gap-2">
          <Trash2 size={24} aria-hidden="true" />
          Calendario della settimana
        </span>
        <ChevronDown size={26} className="transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>

      <div className="border-t-2 border-black p-4">
        <ul className="divide-y divide-gray-300">
          {settimana.map((c) => (
            <li
              key={c.giornoId}
              className={`flex items-start gap-3 py-3 ${c.giornoId === giornoOggi ? 'font-bold' : ''}`}
            >
              <span
                className="mt-1 inline-block h-5 w-5 shrink-0 rounded-full border-2 border-black"
                style={{ backgroundColor: c.colore }}
                aria-hidden="true"
              />
              <span>
                <span className="block text-base">
                  {c.giorno}
                  {c.giornoId === giornoOggi && ' · oggi'}
                </span>
                <span className="block text-lg">{c.rifiuto}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 space-y-2 rounded-xl bg-brand-chiaro p-4">
          <p className="text-lg font-bold">Isola ecologica</p>
          <p>{infoIsolaEcologica.indirizzo}</p>
          <p>
            <span className="font-semibold">Ritiro sacchetti: </span>
            {infoIsolaEcologica.ritiroSacchetti}
          </p>
          <PulsanteChiamata numero={infoIsolaEcologica.numeroVerde} etichetta="Numero verde rifiuti" />
        </div>
      </div>
    </details>
  )
}
