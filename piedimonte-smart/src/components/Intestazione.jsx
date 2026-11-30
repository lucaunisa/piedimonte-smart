import { MapPin } from 'lucide-react'
import { NOME_APP } from '../config.js'
import { oggiEsteso } from '../utils/date.js'

export default function Intestazione() {
  return (
    <header className="sticky top-0 z-20 bg-brand text-white shadow-md pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-3">
        <div>
          <p className="text-xl font-extrabold leading-tight">{NOME_APP}</p>
          <p className="flex items-center gap-1 text-sm font-medium text-white/90">
            <MapPin size={16} aria-hidden="true" />
            Piedimonte Matese
          </p>
        </div>
        <p className="text-right text-sm font-semibold">{oggiEsteso()}</p>
      </div>
    </header>
  )
}
