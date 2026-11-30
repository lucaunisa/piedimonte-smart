// Contenitore a scheda con bordo marcato, base grafica comune a tutte le sezioni
export default function Scheda({ as: Tag = 'article', className = '', children, ...props }) {
  return (
    <Tag className={`rounded-2xl border-2 border-black bg-white p-4 ${className}`} {...props}>
      {children}
    </Tag>
  )
}
