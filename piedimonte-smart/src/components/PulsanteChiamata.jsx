import { Phone } from 'lucide-react'
import { formattaTelefono, linkTelefono } from '../utils/telefono.js'

const VARIANTI = {
  normale: 'bg-brand text-white hover:bg-black',
  emergenza: 'bg-red-700 text-white hover:bg-red-900',
}

export default function PulsanteChiamata({ numero, etichetta, variante = 'normale' }) {
  return (
    <a
      href={linkTelefono(numero)}
      aria-label={`Chiama ${etichetta ?? ''} al numero ${formattaTelefono(numero)}`}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 py-2 text-lg font-bold ${VARIANTI[variante]}`}
    >
      <Phone size={22} aria-hidden="true" />
      {formattaTelefono(numero)}
    </a>
  )
}
