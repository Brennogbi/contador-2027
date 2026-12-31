import { useState, useEffect } from "react"
import "./App.css"

const anoNovo = new Date(2027, 0, 1)

export default function App(){

  const [agora, setAgora] = useState(new Date())

  useEffect(() => {
    const relogio = setInterval(() => {
      setAgora(new Date())
    }, 200)

    return () => clearInterval(relogio)
  }, [])

  const falta = Math.max(anoNovo - agora, 0)
  const total = Math.ceil(falta / 1000)
  const horas = Math.floor(total / 3600)
  const minutos = Math.floor(total / 60) % 60
  const segundos = total % 60
  const chegou = falta === 0
  const contagemFinal = total <= 10 && !chegou

  return(
    <main>
      {chegou ? (
        <>
          <video src="/anonovo.mp4" autoPlay playsInline loop />
          <h1 className="feliz">FELIZ 2027! 🎆</h1>
        </>
      ) : contagemFinal ? (
        <span key={total} className="numero">{total}</span>
      ) : (
        <>
          <h1>CONTAGEM  PARA 2027</h1>
          <p>{agora.toLocaleTimeString()}</p>
          <p>Faltam {horas}h {minutos}min {segundos}s</p>
        </>
      )}
    </main>
  )
}