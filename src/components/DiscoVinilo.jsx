import { useEffect, useRef, useState } from 'react'
import imagenEdicionVinilo from '../assets/imagenes/Edición Vinilo 20.º Aniversario.webp'
import imagenCentroVinilo from '../assets/imagenes/centro del vinilo.webp'
import audioLlegoNavidad from '../assets/audios/llego-la-navidad.mp3'
import audioMiHumildeOracion from '../assets/audios/mi-humilde-oracion.mp3'
import audioSantaClaus from '../assets/audios/santa-claus-llego-a-la-ciudad.mp3'
import audioSonrie from '../assets/audios/sonrie.mp3'
import audioVaANevar from '../assets/audios/va-a-nevar.mp3'
import logoWarner from '../assets/iconos/Warner_Music_Latina.svg'

const PISTAS_AUDIO = [
  { identificador: 'santa-claus', nombre: 'Santa Claus Llegó A La Ciudad', archivo: audioSantaClaus },
  { identificador: 'mi-humilde-oracion', nombre: 'Mi humilde oración', archivo: audioMiHumildeOracion },
  { identificador: 'llego-la-navidad', nombre: 'Llegó La Navidad', archivo: audioLlegoNavidad },
  { identificador: 'sonrie', nombre: 'Sonríe', archivo: audioSonrie },
  { identificador: 'va-a-nevar', nombre: 'Va A Nevar', archivo: audioVaANevar },
]

const DURACION_FUNDIDO = 2
const NOTAS_MUSICALES = [
  { simbolo: '♪', posicionX: '33%', posicionY: '54%', desplazamientoX: '-42px', retraso: '0s', duracion: '2.9s' },
  { simbolo: '♫', posicionX: '44%', posicionY: '47%', desplazamientoX: '-24px', retraso: '-.8s', duracion: '3.4s' },
  { simbolo: '♪', posicionX: '53%', posicionY: '55%', desplazamientoX: '22px', retraso: '-1.5s', duracion: '3.1s' },
  { simbolo: '♬', posicionX: '63%', posicionY: '44%', desplazamientoX: '48px', retraso: '-2.2s', duracion: '3.7s' },
  { simbolo: '♫', posicionX: '71%', posicionY: '51%', desplazamientoX: '68px', retraso: '-2.9s', duracion: '3.3s' },
]

function barajarFisherYates(lista) {
  const mezcla = [...lista]
  for (let indice = mezcla.length - 1; indice > 0; indice -= 1) {
    const indiceAleatorio = Math.floor(Math.random() * (indice + 1))
    ;[mezcla[indice], mezcla[indiceAleatorio]] = [mezcla[indiceAleatorio], mezcla[indice]]
  }
  return mezcla
}

function crearColaPistas(idUltimaPista) {
  let mezcla = barajarFisherYates(PISTAS_AUDIO)
  while (mezcla.length > 1 && mezcla[0].identificador === idUltimaPista) {
    mezcla = barajarFisherYates(PISTAS_AUDIO)
  }
  return mezcla
}

export function DiscoVinilo() {
  const [pistaActiva, establecerPistaActiva] = useState(null)
  const [reproduciendo, establecerReproduciendo] = useState(false)
  const estadoAudioRef = useRef({
    contexto: null,
    canales: [],
    indiceActivo: 0,
    pistaActiva: null,
    cola: [],
    identificadorUltimaPista: null,
    cruzando: false,
    iniciando: false,
    temporizadorCruce: null,
  })

  const obtenerSiguientePista = () => {
    const estadoAudio = estadoAudioRef.current
    if (!estadoAudio.cola.length) {
      estadoAudio.cola = crearColaPistas(estadoAudio.identificadorUltimaPista)
    }
    const siguientePista = estadoAudio.cola.shift()
    estadoAudio.identificadorUltimaPista = siguientePista.identificador
    return siguientePista
  }

  const prepararCanales = () => {
    const estadoAudio = estadoAudioRef.current
    if (estadoAudio.contexto) return estadoAudio

    const ConstructorAudio = window.AudioContext || window.webkitAudioContext
    if (!ConstructorAudio) return null

    const contexto = new ConstructorAudio()
    estadoAudio.contexto = contexto
    estadoAudio.canales = [0, 1].map(() => {
      const elementoAudio = new Audio()
      elementoAudio.preload = 'auto'
      const fuente = contexto.createMediaElementSource(elementoAudio)
      const ganancia = contexto.createGain()
      ganancia.gain.value = 0
      fuente.connect(ganancia).connect(contexto.destination)
      return {
        elementoAudio,
        fuente,
        ganancia,
        pista: null,
        manejarTiempo: null,
        manejarFinal: null,
      }
    })
    return estadoAudio
  }

  const cargarPistaEnCanal = (canal, pista) => {
    canal.elementoAudio.pause()
    canal.elementoAudio.src = pista.archivo
    canal.elementoAudio.currentTime = 0
    canal.elementoAudio.load()
    canal.pista = pista
  }

  const reproducirEnCanal = async (canal, pista, iniciarEnSilencio) => {
    const estadoAudio = estadoAudioRef.current
    cargarPistaEnCanal(canal, pista)
    const tiempoActual = estadoAudio.contexto.currentTime
    canal.ganancia.gain.cancelScheduledValues(tiempoActual)
    canal.ganancia.gain.setValueAtTime(iniciarEnSilencio ? 0 : 1, tiempoActual)
    await estadoAudio.contexto.resume()
    await canal.elementoAudio.play()

    if (iniciarEnSilencio) {
      const inicioFundido = estadoAudio.contexto.currentTime
      canal.ganancia.gain.setValueAtTime(0, inicioFundido)
      canal.ganancia.gain.linearRampToValueAtTime(1, inicioFundido + DURACION_FUNDIDO)
    }
  }

  const avanzarPista = async () => {
    const estadoAudio = estadoAudioRef.current
    if (!estadoAudio.contexto || !estadoAudio.pistaActiva || estadoAudio.cruzando) return

    const canalActual = estadoAudio.canales[estadoAudio.indiceActivo]
    const indiceSiguiente = estadoAudio.indiceActivo === 0 ? 1 : 0
    const canalSiguiente = estadoAudio.canales[indiceSiguiente]
    const siguientePista = obtenerSiguientePista()
    estadoAudio.cruzando = true

    try {
      await reproducirEnCanal(canalSiguiente, siguientePista, true)
      const inicioFundido = estadoAudio.contexto.currentTime
      canalActual.ganancia.gain.cancelScheduledValues(inicioFundido)
      canalActual.ganancia.gain.setValueAtTime(canalActual.ganancia.gain.value, inicioFundido)
      canalActual.ganancia.gain.linearRampToValueAtTime(0, inicioFundido + DURACION_FUNDIDO)

      estadoAudio.indiceActivo = indiceSiguiente
      estadoAudio.pistaActiva = siguientePista
      establecerPistaActiva(siguientePista)
      establecerReproduciendo(true)

      estadoAudio.temporizadorCruce = window.setTimeout(() => {
        canalActual.elementoAudio.pause()
        canalActual.elementoAudio.currentTime = 0
        canalActual.pista = null
        estadoAudio.cruzando = false
      }, DURACION_FUNDIDO * 1000 + 150)
    } catch {
      canalSiguiente.elementoAudio.pause()
      canalSiguiente.pista = null
      estadoAudio.cruzando = false
    }
  }

  const conectarEventosCanal = (canal, indiceCanal) => {
    const manejarTiempo = () => {
      const estadoAudio = estadoAudioRef.current
      const elementoAudio = canal.elementoAudio
      const tiempoRestante = elementoAudio.duration - elementoAudio.currentTime
      if (
        estadoAudio.indiceActivo === indiceCanal
        && !estadoAudio.cruzando
        && Number.isFinite(tiempoRestante)
        && tiempoRestante > 0
        && tiempoRestante <= DURACION_FUNDIDO
      ) {
        avanzarPista()
      }
    }

    const manejarFinal = () => {
      const estadoAudio = estadoAudioRef.current
      if (estadoAudio.indiceActivo === indiceCanal && !estadoAudio.cruzando) avanzarPista()
    }

    canal.manejarTiempo = manejarTiempo
    canal.manejarFinal = manejarFinal
    canal.elementoAudio.addEventListener('timeupdate', manejarTiempo)
    canal.elementoAudio.addEventListener('ended', manejarFinal)
  }

  const iniciarReproduccion = async () => {
    const estadoAudio = prepararCanales()
    if (!estadoAudio || estadoAudio.iniciando) return
    estadoAudio.iniciando = true

    try {
      const primeraPista = obtenerSiguientePista()
      const canalInicial = estadoAudio.canales[0]
      conectarEventosCanal(canalInicial, 0)
      conectarEventosCanal(estadoAudio.canales[1], 1)
      await reproducirEnCanal(canalInicial, primeraPista, false)
      estadoAudio.indiceActivo = 0
      estadoAudio.pistaActiva = primeraPista
      establecerPistaActiva(primeraPista)
      establecerReproduciendo(true)
    } catch {
      establecerReproduciendo(false)
    } finally {
      estadoAudio.iniciando = false
    }
  }

  const alternarReproduccion = async () => {
    const estadoAudio = estadoAudioRef.current
    if (!estadoAudio.contexto || !estadoAudio.pistaActiva) {
      await iniciarReproduccion()
      return
    }

    await estadoAudio.contexto.resume()
    const hayAudioActivo = estadoAudio.canales.some((canal) => !canal.elementoAudio.paused)
    if (hayAudioActivo) {
      estadoAudio.canales.forEach((canal) => canal.elementoAudio.pause())
      establecerReproduciendo(false)
      return
    }

    try {
      await Promise.all(
        estadoAudio.canales
          .filter((canal) => canal.pista)
          .map((canal) => canal.elementoAudio.play()),
      )
      establecerReproduciendo(true)
    } catch {
      establecerReproduciendo(false)
    }
  }

  const manejarTecladoVinilo = (evento) => {
    if (evento.key === 'Enter' || evento.key === ' ') {
      evento.preventDefault()
      alternarReproduccion()
    }
    if (evento.key === 'ArrowRight') {
      evento.preventDefault()
      avanzarPista()
    }
  }

  useEffect(() => () => {
    const estadoAudio = estadoAudioRef.current
    if (estadoAudio.temporizadorCruce) window.clearTimeout(estadoAudio.temporizadorCruce)
    estadoAudio.canales.forEach((canal) => {
      canal.elementoAudio.removeEventListener('timeupdate', canal.manejarTiempo)
      canal.elementoAudio.removeEventListener('ended', canal.manejarFinal)
      canal.elementoAudio.pause()
      canal.elementoAudio.src = ''
    })
    if (estadoAudio.contexto && estadoAudio.contexto.state !== 'closed') estadoAudio.contexto.close()
  }, [])

  return (
    <div className="vinyl-stage" aria-label="Vinilo rojo interactivo">
      <img className="vinyl-edition-art" src={imagenEdicionVinilo} alt="Edición Vinilo 20.º Aniversario" />
      <button
        type="button"
        className="vinyl-record vinyl-player-button"
        aria-label={reproduciendo ? `Pausar ${pistaActiva?.nombre || 'la música'}` : 'Toca el vinilo para reproducir'}
        aria-pressed={reproduciendo}
        aria-keyshortcuts="Enter Space ArrowRight"
        onClick={alternarReproduccion}
        onKeyDown={manejarTecladoVinilo}
      >
        <div className="vinyl-label">
          <img src={imagenCentroVinilo} alt="" />
          <span className="vinyl-label-hole" />
        </div>
      </button>
      {reproduciendo && (
        <div className="vinyl-musical-notes" aria-hidden="true">
          {NOTAS_MUSICALES.map((nota, indice) => (
            <span
              className="vinyl-musical-note"
              key={`${nota.simbolo}-${indice}`}
              style={{
                '--nota-x': nota.posicionX,
                '--nota-y': nota.posicionY,
                '--nota-desplazamiento': nota.desplazamientoX,
                '--nota-retraso': nota.retraso,
                '--nota-duracion': nota.duracion,
              }}
            >
              {nota.simbolo}
            </span>
          ))}
        </div>
      )}
      <span className="vinyl-reflection vinyl-reflection-wide" aria-hidden="true" />
      <div className="vinyl-player-status" aria-live="polite">
        <strong>{pistaActiva?.nombre || 'Toca el vinilo'}</strong>
        <span>{reproduciendo ? 'Toca el vinilo para pausar' : 'Toca el vinilo para continuar'}</span>
      </div>
      <p className="vinyl-note">
        <span>6 de noviembre de 2006</span>
        <span className="vinyl-copyright">© 2006 Wea International Inc. Manufactured and Distributed by Warner Music Latina Inc. A Warner Music Group Company. All Rights Reserved.</span>
        <img className="warner-logo" src={logoWarner} alt="Warner Music Latina" />
      </p>
    </div>
  )
}
