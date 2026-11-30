const formatoGiorno = new Intl.DateTimeFormat('it-IT', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

const formatoData = new Intl.DateTimeFormat('it-IT', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function oggiEsteso(data = new Date()) {
  const testo = formatoGiorno.format(data)
  return testo.charAt(0).toUpperCase() + testo.slice(1)
}

// Converte "2026-12-08" in una Date locale (senza slittamenti di fuso orario)
export function daIso(iso) {
  const [a, m, g] = iso.split('-').map(Number)
  return new Date(a, m - 1, g)
}

export function dataBreve(iso) {
  return formatoData.format(daIso(iso))
}

export function inizioGiorno(data = new Date()) {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate())
}
