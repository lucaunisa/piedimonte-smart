// Gruppo di pulsanti filtro grandi e facili da toccare
export default function Filtri({ opzioni, valore, onCambia, etichetta }) {
  return (
    <div role="group" aria-label={etichetta} className="flex flex-wrap gap-2">
      {opzioni.map((op) => {
        const attivo = op.valore === valore
        return (
          <button
            key={op.valore}
            type="button"
            aria-pressed={attivo}
            onClick={() => onCambia(op.valore)}
            className={`min-h-12 rounded-full border-2 border-black px-4 text-base font-bold ${
              attivo ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-100'
            }`}
          >
            {op.etichetta}
          </button>
        )
      })}
    </div>
  )
}
