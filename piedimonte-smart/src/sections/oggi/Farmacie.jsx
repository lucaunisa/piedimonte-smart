import { Clock, ExternalLink, MapPin, MoonStar, Pill } from 'lucide-react'
import dati from '../../data/numeri_farmacie.json'
import Scheda from '../../components/Scheda.jsx'
import TitoloSezione from '../../components/TitoloSezione.jsx'
import PulsanteChiamata from '../../components/PulsanteChiamata.jsx'
import { URL_TURNI_FARMACIE } from '../../config.js'

export default function Farmacie() {
  return (
    <section aria-labelledby="titolo-farmacie">
      <TitoloSezione id="titolo-farmacie" Icona={Pill} descrizione="Orari standard di apertura. Per la notte e i festivi controlla i turni.">
        Farmacie
      </TitoloSezione>

      <a
        href={URL_TURNI_FARMACIE}
        target="_blank"
        rel="noopener noreferrer"
        className="mb-5 flex min-h-16 items-center gap-3 rounded-2xl bg-brand px-4 py-3 text-white shadow-[4px_4px_0_#000] hover:bg-black"
      >
        <MoonStar size={30} className="shrink-0 text-accento" aria-hidden="true" />
        <span className="flex-1">
          <span className="block text-lg font-extrabold leading-tight">Farmacie di turno</span>
          <span className="block text-base text-white/90">Aperte di notte e nei giorni festivi</span>
        </span>
        <ExternalLink size={22} className="shrink-0" aria-hidden="true" />
        <span className="sr-only">(si apre in una nuova scheda)</span>
      </a>

      <ul className="space-y-3">
        {dati.farmacie.map((f) => (
          <li key={f.nome}>
            <Scheda>
              <h3 className="text-xl font-extrabold">{f.nome}</h3>
              <p className="mt-2 flex items-start gap-2">
                <MapPin size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
                {f.indirizzo}
              </p>
              <p className="mt-1 flex items-start gap-2">
                <Clock size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
                {f.orarioStandard}
              </p>
              <div className="mt-3">
                <PulsanteChiamata numero={f.telefono} etichetta={f.nome} />
              </div>
            </Scheda>
          </li>
        ))}
      </ul>
    </section>
  )
}
