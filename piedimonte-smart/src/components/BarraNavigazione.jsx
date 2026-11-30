import { Bus, CalendarDays, Home, Megaphone } from 'lucide-react'

export const VOCI_MENU = [
  { id: 'oggi', etichetta: 'Oggi', Icona: Home },
  { id: 'trasporti', etichetta: 'Trasporti', Icona: Bus },
  { id: 'eventi', etichetta: 'Eventi', Icona: CalendarDays },
  { id: 'segnalazioni', etichetta: 'Segnala', Icona: Megaphone },
]

export default function BarraNavigazione({ attiva, onCambia }) {
  return (
    <nav
      aria-label="Menu principale"
      className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-black bg-white pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="mx-auto grid max-w-2xl grid-cols-4">
        {VOCI_MENU.map(({ id, etichetta, Icona }) => {
          const selezionata = id === attiva
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => onCambia(id)}
                aria-current={selezionata ? 'page' : undefined}
                className={`flex min-h-16 w-full flex-col items-center justify-center gap-1 py-2 text-sm font-bold transition-colors ${
                  selezionata ? 'bg-brand text-white' : 'text-black hover:bg-gray-100'
                }`}
              >
                <Icona size={26} strokeWidth={selezionata ? 2.75 : 2.25} aria-hidden="true" />
                {etichetta}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
