import { useState } from 'react'
import { Construction, Lightbulb, LocateFixed, Mail, Megaphone, MoreHorizontal, Trash2 } from 'lucide-react'
import TitoloSezione from '../components/TitoloSezione.jsx'
import { EMAIL_SEGNALAZIONI } from '../config.js'
import { creaMailto } from '../utils/mailto.js'

const TIPI = [
  { valore: 'Buca stradale', Icona: Construction },
  { valore: 'Lampione spento', Icona: Lightbulb },
  { valore: 'Rifiuti abbandonati', Icona: Trash2 },
  { valore: 'Altro problema', Icona: MoreHorizontal },
]

const MODULO_VUOTO = { tipo: '', luogo: '', descrizione: '', nome: '', coordinate: '' }

function componiCorpo(m) {
  const righe = [
    'Gentile Comune di Piedimonte Matese,',
    '',
    'desidero segnalare il seguente problema:',
    '',
    `Tipo: ${m.tipo}`,
    `Luogo: ${m.luogo}`,
  ]
  if (m.coordinate) righe.push(`Posizione GPS: https://www.google.com/maps?q=${m.coordinate}`)
  righe.push('', 'Descrizione:', m.descrizione, '', 'Cordiali saluti,', m.nome || 'Un cittadino')
  righe.push('', '(Segnalazione inviata tramite Piedimonte Smart)')
  return righe.join('\n')
}

const classeCampo =
  'min-h-12 w-full rounded-xl border-2 border-black bg-white px-3 py-2 text-lg placeholder:text-gray-600'

export default function Segnalazioni() {
  const [modulo, setModulo] = useState(MODULO_VUOTO)
  const [errori, setErrori] = useState({})
  const [statoGps, setStatoGps] = useState('')
  const [linkPronto, setLinkPronto] = useState('')

  const aggiorna = (campo) => (e) => setModulo((m) => ({ ...m, [campo]: e.target.value }))

  function rilevaPosizione() {
    if (!('geolocation' in navigator)) {
      setStatoGps('Il tuo telefono non permette di rilevare la posizione.')
      return
    }
    setStatoGps('Rilevamento in corso...')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const coordinate = `${coords.latitude.toFixed(6)},${coords.longitude.toFixed(6)}`
        setModulo((m) => ({ ...m, coordinate }))
        setStatoGps('Posizione aggiunta alla segnalazione.')
      },
      () => setStatoGps('Posizione non disponibile. Scrivi la via nel campo "Dove si trova".'),
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  function invia(e) {
    e.preventDefault()
    const nuoviErrori = {}
    if (!modulo.tipo) nuoviErrori.tipo = 'Scegli il tipo di problema.'
    if (!modulo.luogo.trim()) nuoviErrori.luogo = 'Indica dove si trova il problema.'
    if (!modulo.descrizione.trim()) nuoviErrori.descrizione = 'Descrivi brevemente il problema.'
    setErrori(nuoviErrori)
    if (Object.keys(nuoviErrori).length > 0) return

    const link = creaMailto({
      destinatario: EMAIL_SEGNALAZIONI,
      oggetto: `Segnalazione: ${modulo.tipo} - ${modulo.luogo.trim()}`,
      corpo: componiCorpo({ ...modulo, luogo: modulo.luogo.trim(), descrizione: modulo.descrizione.trim() }),
    })
    setLinkPronto(link)
    window.location.href = link
  }

  return (
    <div className="space-y-5">
      <TitoloSezione
        livello={1}
        Icona={Megaphone}
        descrizione="Compila i campi: si aprirà la tua app di posta con il messaggio già pronto da inviare."
      >
        Segnalazioni
      </TitoloSezione>

      <form onSubmit={invia} noValidate className="space-y-6">
        <fieldset>
          <legend className="mb-2 text-lg font-bold">Che problema vuoi segnalare?</legend>
          <div className="grid grid-cols-2 gap-3">
            {TIPI.map(({ valore, Icona }) => {
              const scelto = modulo.tipo === valore
              return (
                <label
                  key={valore}
                  className={`flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 p-3 text-center text-base font-bold has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-black ${
                    scelto ? 'border-black bg-brand text-white' : 'border-black bg-white text-black'
                  }`}
                >
                  <input
                    type="radio"
                    name="tipo"
                    value={valore}
                    checked={scelto}
                    onChange={aggiorna('tipo')}
                    className="sr-only"
                  />
                  <Icona size={32} aria-hidden="true" />
                  {valore}
                </label>
              )
            })}
          </div>
          {errori.tipo && <p className="mt-2 font-bold text-red-800">{errori.tipo}</p>}
        </fieldset>

        <div>
          <label htmlFor="luogo" className="mb-1 block text-lg font-bold">
            Dove si trova
          </label>
          <input
            id="luogo"
            type="text"
            value={modulo.luogo}
            onChange={aggiorna('luogo')}
            placeholder="Es. Via Matese, davanti al civico 10"
            aria-invalid={Boolean(errori.luogo)}
            aria-describedby={errori.luogo ? 'errore-luogo' : undefined}
            className={classeCampo}
          />
          {errori.luogo && (
            <p id="errore-luogo" className="mt-1 font-bold text-red-800">
              {errori.luogo}
            </p>
          )}
          <button
            type="button"
            onClick={rilevaPosizione}
            className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-black bg-white px-4 text-base font-bold hover:bg-gray-100"
          >
            <LocateFixed size={22} aria-hidden="true" />
            Aggiungi la mia posizione
          </button>
          {statoGps && (
            <p className="mt-2 text-base font-semibold" aria-live="polite">
              {statoGps}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="descrizione" className="mb-1 block text-lg font-bold">
            Descrizione
          </label>
          <textarea
            id="descrizione"
            rows={4}
            value={modulo.descrizione}
            onChange={aggiorna('descrizione')}
            placeholder="Es. Buca profonda sulla carreggiata, pericolosa per gli scooter"
            aria-invalid={Boolean(errori.descrizione)}
            aria-describedby={errori.descrizione ? 'errore-descrizione' : undefined}
            className={classeCampo}
          />
          {errori.descrizione && (
            <p id="errore-descrizione" className="mt-1 font-bold text-red-800">
              {errori.descrizione}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="nome" className="mb-1 block text-lg font-bold">
            Il tuo nome <span className="font-normal">(facoltativo)</span>
          </label>
          <input
            id="nome"
            type="text"
            autoComplete="name"
            value={modulo.nome}
            onChange={aggiorna('nome')}
            className={classeCampo}
          />
        </div>

        <button
          type="submit"
          className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-brand px-4 text-xl font-extrabold text-white hover:bg-black"
        >
          <Mail size={26} aria-hidden="true" />
          Prepara l'email
        </button>
      </form>

      {linkPronto && (
        <p className="rounded-xl border-2 border-black bg-brand-chiaro p-4 text-base" aria-live="polite">
          Se l'app di posta non si è aperta,{' '}
          <a href={linkPronto} className="font-bold underline underline-offset-4">
            tocca qui per riprovare
          </a>
          .{!EMAIL_SEGNALAZIONI && ' Ricorda di inserire l’indirizzo del Comune come destinatario.'}
          {EMAIL_SEGNALAZIONI && ` Destinatario: ${EMAIL_SEGNALAZIONI}.`}
        </p>
      )}

      <p className="text-base text-gray-800">
        Per pericoli immediati non usare questo modulo: chiama il <a href="tel:112" className="font-bold underline">112</a>.
      </p>
    </div>
  )
}
