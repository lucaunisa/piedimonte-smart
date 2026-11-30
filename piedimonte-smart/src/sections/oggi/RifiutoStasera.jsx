import { Ban, Recycle } from 'lucide-react'
import rifiuti from '../../data/rifiuti.json'
import { testoSuSfondo } from '../../utils/colori.js'

const { calendarioSettimanale } = rifiuti

function conferimentoDelGiorno(giornoId) {
  return calendarioSettimanale.find((c) => c.giornoId === giornoId)
}

// Il calendario usa giornoId come Date.getDay(): 0 = domenica ... 6 = sabato
export default function RifiutoStasera({ data = new Date() }) {
  const oggi = conferimentoDelGiorno(data.getDay())
  const domani = conferimentoDelGiorno((data.getDay() + 1) % 7)
  if (!oggi) return null

  const nessunRitiro = oggi.rifiuto.toLowerCase().startsWith('nessun')
  const coloreTesto = testoSuSfondo(oggi.colore)
  const Icona = nessunRitiro ? Ban : Recycle

  return (
    <section aria-labelledby="titolo-rifiuto" className="space-y-3">
      <div
        className="rounded-2xl border-2 border-black p-5 shadow-[4px_4px_0_#000]"
        style={{ backgroundColor: oggi.colore, color: coloreTesto }}
      >
        <p id="titolo-rifiuto" className="text-lg font-bold uppercase tracking-wide">
          Stasera esponi
        </p>
        <p className="mt-1 flex items-start gap-3 text-3xl font-extrabold leading-tight">
          <Icona size={40} className="mt-0.5 shrink-0" aria-hidden="true" />
          {oggi.rifiuto}
        </p>
        <p className="mt-3 text-lg font-semibold">{oggi.nota}</p>
      </div>

      {domani && (
        <p className="flex flex-wrap items-center gap-2 text-base">
          <span className="font-bold">Domani sera:</span>
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block h-4 w-4 shrink-0 rounded-full border-2 border-black"
              style={{ backgroundColor: domani.colore }}
              aria-hidden="true"
            />
            {domani.rifiuto}
          </span>
        </p>
      )}
    </section>
  )
}
