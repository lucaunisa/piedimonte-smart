import RifiutoStasera from './oggi/RifiutoStasera.jsx'
import CalendarioRifiuti from './oggi/CalendarioRifiuti.jsx'
import Farmacie from './oggi/Farmacie.jsx'
import NumeriUtili from './oggi/NumeriUtili.jsx'

export default function Oggi() {
  const adesso = new Date()

  return (
    <div className="space-y-8">
      <h1 className="sr-only">Oggi a Piedimonte Matese</h1>
      <div className="space-y-3">
        <RifiutoStasera data={adesso} />
        <CalendarioRifiuti giornoOggi={adesso.getDay()} />
      </div>
      <Farmacie />
      <NumeriUtili />
    </div>
  )
}
