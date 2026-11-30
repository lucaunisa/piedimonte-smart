// Sceglie testo nero o bianco in base alla luminosità dello sfondo (WCAG)
export function testoSuSfondo(hex) {
  const c = hex.replace('#', '')
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(c.slice(i, i + 2), 16) / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  const luminanza = 0.2126 * r + 0.7152 * g + 0.0722 * b
  // Confronta il contrasto con il bianco e con il nero e sceglie il migliore
  return (1.05 / (luminanza + 0.05)) >= ((luminanza + 0.05) / 0.05) ? '#ffffff' : '#000000'
}
