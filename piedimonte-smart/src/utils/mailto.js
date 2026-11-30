// Costruisce un link mailto: con oggetto e corpo già compilati
export function creaMailto({ destinatario = '', oggetto, corpo }) {
  const parametri = [
    `subject=${encodeURIComponent(oggetto)}`,
    `body=${encodeURIComponent(corpo)}`,
  ].join('&')
  return `mailto:${destinatario}?${parametri}`
}
