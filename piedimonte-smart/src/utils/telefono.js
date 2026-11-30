// Pulisce il numero per il link tel: (solo cifre e +)
export function linkTelefono(numero) {
  return `tel:${String(numero).replace(/[^\d+]/g, '')}`
}

// Rende leggibile un numero italiano: 0823911261 -> 0823 911261, 800993982 -> 800 993 982
export function formattaTelefono(numero) {
  const n = String(numero).replace(/\D/g, '')
  if (n.length <= 4) return n
  if (/^80[0-3]/.test(n)) return `${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6)}`
  if (n.startsWith('0')) return `${n.slice(0, 4)} ${n.slice(4)}`
  return n
}
