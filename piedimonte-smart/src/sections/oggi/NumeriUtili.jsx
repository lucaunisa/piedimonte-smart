import { PhoneCall } from 'lucide-react'
import dati from '../../data/numeri_farmacie.json'
import TitoloSezione from '../../components/TitoloSezione.jsx'
import PulsanteChiamata from '../../components/PulsanteChiamata.jsx'

export default function NumeriUtili() {
  return (
    <section aria-labelledby="titolo-numeri">
      <TitoloSezione id="titolo-numeri" Icona={PhoneCall} descrizione="Tocca il numero per chiamare subito.">
        Numeri utili
      </TitoloSezione>
      <ul className="space-y-3">
        {dati.numeriUtili.map((n) => {
          const emergenza = n.categoria === 'Emergenza'
          return (
            <li
              key={n.numero}
              className={`rounded-2xl border-2 p-4 ${emergenza ? 'border-red-700 bg-red-50' : 'border-black bg-white'}`}
            >
              <p className={`text-sm font-bold uppercase tracking-wide ${emergenza ? 'text-red-800' : 'text-gray-800'}`}>
                {n.categoria}
              </p>
              <h3 className="text-lg font-extrabold leading-snug">{n.ente}</h3>
              {n.indirizzo && <p className="text-base text-gray-800">{n.indirizzo}</p>}
              <div className="mt-3">
                <PulsanteChiamata
                  numero={n.numero}
                  etichetta={n.ente}
                  variante={emergenza ? 'emergenza' : 'normale'}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
