import { ExternalLink } from 'lucide-react'

// Pulsante per i link esterni (portali ufficiali): si apre in una nuova scheda
export default function PulsanteLink({ href, children, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-black bg-white px-4 py-2 text-base font-bold text-black hover:bg-gray-100 ${className}`}
    >
      {children}
      <ExternalLink size={20} aria-hidden="true" />
      <span className="sr-only">(si apre in una nuova scheda)</span>
    </a>
  )
}
