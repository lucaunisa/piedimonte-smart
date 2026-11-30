// Titolo con icona: livello 1 per il titolo della sezione, 2 per i blocchi interni
export default function TitoloSezione({ id, livello = 2, Icona, children, descrizione }) {
  const Tag = `h${livello}`
  const dimensione = livello === 1 ? 'text-3xl' : 'text-2xl'

  return (
    <div className="mb-3">
      <Tag id={id} className={`flex items-center gap-2 font-extrabold ${dimensione}`}>
        {Icona && <Icona size={livello === 1 ? 32 : 28} aria-hidden="true" />}
        {children}
      </Tag>
      {descrizione && <p className="mt-1 text-base text-gray-800">{descrizione}</p>}
    </div>
  )
}
