import { useEffect, useState } from 'react'
import imagenPortadaAlbum from '../assets/imagenes/Navidades Luis Miguel.webp'

const OCASIONES_POSTAL = [
  { identificador: 'navidad', etiqueta: 'Navidad', mensajeSugerido: 'Que esta Navidad se llene de amor, música y buenos deseos.' },
  { identificador: 'ano-nuevo', etiqueta: 'Año Nuevo', mensajeSugerido: 'Brindemos por un 2027 lleno de salud, alegría y sueños cumplidos.' },
  { identificador: 'felices-fiestas', etiqueta: 'Felices Fiestas', mensajeSugerido: 'Felices fiestas y un próspero Año Nuevo.' },
]

function envolverTextoCanvas(contexto, texto, posicionX, posicionY, anchoMaximo, altoLinea, maximoLineas = 4) {
  const palabras = texto.trim().split(/\s+/)
  const lineas = []
  let linea = ''
  palabras.forEach((palabra) => {
    const candidato = linea ? `${linea} ${palabra}` : palabra
    if (contexto.measureText(candidato).width > anchoMaximo && linea) {
      lineas.push(linea)
      linea = palabra
    } else {
      linea = candidato
    }
  })
  if (linea) lineas.push(linea)
  const lineasVisibles = lineas.slice(0, maximoLineas)
  lineasVisibles.forEach((textoLinea, indice) => contexto.fillText(textoLinea, posicionX, posicionY + indice * altoLinea))
}

function cargarImagen(origen) {
  return new Promise((resolver, rechazar) => {
    const imagen = new Image()
    imagen.crossOrigin = 'anonymous'
    imagen.onload = () => resolver(imagen)
    imagen.onerror = rechazar
    imagen.src = origen
  })
}

function dibujarArbolPostal(contexto, posicionX, posicionY, escala = 1) {
  contexto.save()
  contexto.translate(posicionX, posicionY)
  contexto.scale(escala, escala)
  contexto.fillStyle = '#b47b3d'
  contexto.fillRect(-16, 190, 32, 55)
  ;[
    { posicionY: 0, ancho: 72, alto: 110, color: '#2e5b43' },
    { posicionY: 58, ancho: 116, alto: 135, color: '#234c3a' },
    { posicionY: 125, ancho: 160, alto: 175, color: '#193c30' },
  ].forEach((capa) => {
    contexto.fillStyle = capa.color
    contexto.beginPath()
    contexto.moveTo(0, capa.posicionY)
    contexto.lineTo(capa.ancho, capa.posicionY + capa.alto)
    contexto.lineTo(-capa.ancho, capa.posicionY + capa.alto)
    contexto.closePath()
    contexto.fill()
  })
  contexto.fillStyle = '#e1bb73'
  contexto.font = '44px Georgia, serif'
  contexto.textAlign = 'center'
  contexto.fillText('★', 0, -15)
  ;[[0, 58, '#dca85a'], [-46, 143, '#b8434d'], [50, 156, '#e6d9b8'], [-69, 222, '#dca85a'], [62, 242, '#b8434d']].forEach(([esferaX, esferaY, color]) => {
    contexto.fillStyle = color
    contexto.beginPath()
    contexto.arc(esferaX, esferaY, 10, 0, Math.PI * 2)
    contexto.fill()
  })
  contexto.restore()
}

function dibujarFuegosArtificiales(contexto, posicionX, posicionY, radio, color) {
  contexto.save()
  contexto.strokeStyle = color
  contexto.globalAlpha = .68
  contexto.lineWidth = 3
  for (let indice = 0; indice < 12; indice += 1) {
    const angulo = (Math.PI * 2 * indice) / 12
    contexto.beginPath()
    contexto.moveTo(posicionX + Math.cos(angulo) * radio * .2, posicionY + Math.sin(angulo) * radio * .2)
    contexto.lineTo(posicionX + Math.cos(angulo) * radio, posicionY + Math.sin(angulo) * radio)
    contexto.stroke()
  }
  contexto.restore()
}

function dibujarCopasChampana(contexto, posicionX, posicionY) {
  contexto.save()
  contexto.strokeStyle = '#e1bb73'
  contexto.fillStyle = 'rgba(225, 187, 115, .22)'
  contexto.lineWidth = 3
  ;[-1, 1].forEach((direccion) => {
    const copaX = posicionX + direccion * 48
    contexto.beginPath()
    contexto.moveTo(copaX - 24, posicionY)
    contexto.lineTo(copaX + 24, posicionY)
    contexto.lineTo(copaX + 12, posicionY + 55)
    contexto.lineTo(copaX - 12, posicionY + 55)
    contexto.closePath()
    contexto.fill()
    contexto.stroke()
    contexto.beginPath()
    contexto.moveTo(copaX, posicionY + 55)
    contexto.lineTo(copaX, posicionY + 110)
    contexto.moveTo(copaX - 24, posicionY + 110)
    contexto.lineTo(copaX + 24, posicionY + 110)
    contexto.stroke()
  })
  contexto.restore()
}

function dibujarLucesFestivas(contexto) {
  contexto.save()
  contexto.strokeStyle = 'rgba(225, 187, 115, .62)'
  contexto.lineWidth = 3
  contexto.beginPath()
  contexto.moveTo(735, 145)
  contexto.bezierCurveTo(930, 220, 1190, 75, 1470, 170)
  contexto.stroke()
  ;[[790, 163, '#dfb56a'], [910, 171, '#b8434d'], [1065, 143, '#dfb56a'], [1215, 117, '#b8434d'], [1370, 143, '#dfb56a']].forEach(([luzX, luzY, color]) => {
    contexto.fillStyle = color
    contexto.shadowColor = color
    contexto.shadowBlur = 18
    contexto.beginPath()
    contexto.arc(luzX, luzY, 8, 0, Math.PI * 2)
    contexto.fill()
  })
  contexto.shadowBlur = 0
  contexto.restore()
}

function dibujarDecoracionesPostal(contexto, idOcasion) {
  if (idOcasion === 'navidad') {
    dibujarArbolPostal(contexto, 1390, 595, .7)
    contexto.fillStyle = 'rgba(244, 234, 211, .7)'
    ;[[760, 170], [820, 850], [1430, 355], [1500, 560], [1280, 840]].forEach(([posicionX, posicionY]) => {
      contexto.beginPath()
      contexto.arc(posicionX, posicionY, 4, 0, Math.PI * 2)
      contexto.fill()
    })
  } else if (idOcasion === 'ano-nuevo') {
    dibujarFuegosArtificiales(contexto, 1300, 185, 95, '#e1bb73')
    dibujarFuegosArtificiales(contexto, 1490, 370, 62, '#b8434d')
    dibujarFuegosArtificiales(contexto, 1195, 810, 45, '#e1bb73')
    dibujarCopasChampana(contexto, 1390, 735)
    contexto.fillStyle = 'rgba(225, 187, 115, .86)'
    contexto.font = '600 72px Georgia, serif'
    contexto.fillText('2027', 1180, 650)
  } else {
    dibujarLucesFestivas(contexto)
    contexto.fillStyle = '#e1bb73'
    contexto.font = '42px Georgia, serif'
    contexto.fillText('✦', 1280, 760)
    contexto.font = '24px Georgia, serif'
    contexto.fillText('✦', 1460, 280)
    contexto.fillText('✦', 1180, 220)
  }
}

async function crearImagenPostal({ idOcasion, destinatario, mensaje, firma }) {
  const lienzo = document.createElement('canvas')
  lienzo.width = 1600
  lienzo.height = 1000
  const contexto = lienzo.getContext('2d')
  const ESTILOS_OCASION = {
    navidad: { inicio: '#35101d', medio: '#7b2639', final: '#122b25', acento: '#e1bb73', marco: '#d0a255' },
    'ano-nuevo': { inicio: '#08090e', medio: '#1e1a1d', final: '#6d4829', acento: '#e1bb73', marco: '#e1bb73' },
    'felices-fiestas': { inicio: '#401321', medio: '#78293a', final: '#201018', acento: '#e1bb73', marco: '#d0a255' },
  }
  const estilo = ESTILOS_OCASION[idOcasion] || ESTILOS_OCASION.navidad
  const fondo = contexto.createLinearGradient(0, 0, 1600, 1000)
  fondo.addColorStop(0, estilo.inicio)
  fondo.addColorStop(.56, estilo.medio)
  fondo.addColorStop(1, estilo.final)
  contexto.fillStyle = fondo
  contexto.fillRect(0, 0, 1600, 1000)
  contexto.fillStyle = 'rgba(245, 224, 176, .08)'
  contexto.beginPath()
  contexto.arc(1480, 95, 330, 0, Math.PI * 2)
  contexto.fill()
  contexto.beginPath()
  contexto.arc(120, 930, 270, 0, Math.PI * 2)
  contexto.fill()
  dibujarDecoracionesPostal(contexto, idOcasion)

  contexto.strokeStyle = estilo.marco
  contexto.lineWidth = 5
  contexto.strokeRect(38, 38, 1524, 924)
  contexto.strokeStyle = 'rgba(244, 227, 181, .35)'
  contexto.lineWidth = 1
  contexto.strokeRect(55, 55, 1490, 890)
  contexto.fillStyle = estilo.acento
  contexto.font = '600 22px Arial, sans-serif'
  contexto.letterSpacing = '6px'
  contexto.fillText('NAVIDADES · 2006', 105, 125)
  contexto.letterSpacing = '0px'

  const arteX = 105
  const arteY = 180
  const arteAncho = 500
  const arteAlto = 650
  contexto.save()
  contexto.beginPath()
  contexto.roundRect(arteX, arteY, arteAncho, arteAlto, 8)
  contexto.clip()
  try {
    const imagen = await cargarImagen(imagenPortadaAlbum)
    const proporcion = Math.max(arteAncho / imagen.width, arteAlto / imagen.height)
    const imagenAncho = imagen.width * proporcion
    const imagenAlto = imagen.height * proporcion
    contexto.drawImage(imagen, arteX + (arteAncho - imagenAncho) / 2, arteY + (arteAlto - imagenAlto) / 2, imagenAncho, imagenAlto)
    contexto.fillStyle = 'rgba(48, 14, 25, .15)'
    contexto.fillRect(arteX, arteY, arteAncho, arteAlto)
  } catch {
    const fondoArte = contexto.createLinearGradient(arteX, arteY, arteX + arteAncho, arteY + arteAlto)
    fondoArte.addColorStop(0, '#9c5b49')
    fondoArte.addColorStop(.5, '#d2a45f')
    fondoArte.addColorStop(1, '#4c1725')
    contexto.fillStyle = fondoArte
    contexto.fillRect(arteX, arteY, arteAncho, arteAlto)
    contexto.fillStyle = '#f5e7bf'
    contexto.textAlign = 'center'
    contexto.font = '600 25px Georgia, serif'
    contexto.fillText('NAVIDADES', arteX + arteAncho / 2, arteY + arteAlto / 2 + 8)
    contexto.textAlign = 'left'
  }
  contexto.restore()

  contexto.fillStyle = '#f5e7bf'
  contexto.font = 'italic 42px Georgia, serif'
  contexto.fillText('Para', 735, 255)
  contexto.font = '600 62px Georgia, serif'
  envolverTextoCanvas(contexto, destinatario || 'Alguien especial', 735, 330, 690, 76, 2)
  contexto.fillStyle = estilo.acento
  contexto.fillRect(735, 410, 100, 3)
  contexto.fillStyle = '#f5e7bf'
  contexto.font = '31px Arial, sans-serif'
  envolverTextoCanvas(contexto, mensaje || 'Que esta noche llegue llena de luz, música y buenos deseos.', 735, 505, 650, 48, 5)
  contexto.fillStyle = '#d8ae60'
  contexto.font = 'italic 38px Georgia, serif'
  envolverTextoCanvas(contexto, firma || 'Con cariño', 735, 765, 650, 48, 2)
  contexto.fillStyle = 'rgba(245, 231, 191, .72)'
  contexto.font = '18px Arial, sans-serif'
  contexto.fillText('FAN MADE · NO OFICIAL', 735, 875)
  return lienzo.toDataURL('image/png')
}

export function GeneradorPostales() {
  const [idOcasion, establecerIdOcasion] = useState('navidad')
  const [destinatario, establecerDestinatario] = useState('')
  const [mensaje, establecerMensaje] = useState(OCASIONES_POSTAL[0].mensajeSugerido)
  const [ultimoMensajeSugerido, establecerUltimoMensajeSugerido] = useState(OCASIONES_POSTAL[0].mensajeSugerido)
  const [firma, establecerFirma] = useState('Con cariño')
  const [imagenVistaPrevia, establecerImagenVistaPrevia] = useState('')
  const [estaExportando, establecerEstaExportando] = useState(false)
  const ocasionActiva = OCASIONES_POSTAL.find((ocasion) => ocasion.identificador === idOcasion) || OCASIONES_POSTAL[0]

  const cambiarOcasion = (proximoIdOcasion) => {
    const proximaOcasion = OCASIONES_POSTAL.find((ocasion) => ocasion.identificador === proximoIdOcasion) || OCASIONES_POSTAL[0]
    establecerIdOcasion(proximaOcasion.identificador)
    establecerMensaje((mensajeActual) => mensajeActual.trim() === '' || mensajeActual === ultimoMensajeSugerido ? proximaOcasion.mensajeSugerido : mensajeActual)
    establecerUltimoMensajeSugerido(proximaOcasion.mensajeSugerido)
  }

  useEffect(() => {
    let cancelado = false
    crearImagenPostal({ idOcasion, destinatario, mensaje, firma }).then((urlDatos) => {
      if (!cancelado) establecerImagenVistaPrevia(urlDatos)
    })
    return () => { cancelado = true }
  }, [idOcasion, destinatario, mensaje, firma])

  const renderizarPostalActual = async () => {
    const urlDatos = await crearImagenPostal({ idOcasion, destinatario, mensaje, firma })
    establecerImagenVistaPrevia(urlDatos)
    return urlDatos
  }

  const descargarPostal = async () => {
    establecerEstaExportando(true)
    try {
      const urlDatos = await renderizarPostalActual()
      const enlace = document.createElement('a')
      enlace.download = `postal-${idOcasion}.png`
      enlace.href = urlDatos
      enlace.click()
    } finally {
      establecerEstaExportando(false)
    }
  }

  return (
    <section className="postcard-section" id="postal">
      <div className="section-shell postcard-inner">
        <div className="section-heading postcard-heading">
          <p className="eyebrow eyebrow-light">El recuerdo</p>
          <h2>Una postal para<br /><em>celebrar las fiestas.</em></h2>
          <p>Elige la ocasión, escribe tus deseos y compártelos.</p>
        </div>
        <div className="occasion-picker" role="group" aria-label="Elige la ocasión de la postal">
          {OCASIONES_POSTAL.map((ocasion) => (
            <button type="button" className={`occasion-button occasion-${ocasion.identificador} ${idOcasion === ocasion.identificador ? 'is-active' : ''}`} aria-pressed={idOcasion === ocasion.identificador} key={ocasion.identificador} onClick={() => cambiarOcasion(ocasion.identificador)}>
              {ocasion.etiqueta}
            </button>
          ))}
        </div>
        <div className="postcard-workbench">
          <div className="postcard-form">
            <div className="form-field"><label htmlFor="recipient">Para</label><input id="recipient" type="text" placeholder="Nombre de quien recibe" value={destinatario} onChange={(evento) => establecerDestinatario(evento.target.value)} /></div>
            <div className="form-field"><label htmlFor="message">Mensaje</label><textarea id="message" rows="4" value={mensaje} onChange={(evento) => establecerMensaje(evento.target.value)} /></div>
            <div className="form-field"><label htmlFor="signature">Firma</label><input id="signature" type="text" value={firma} onChange={(evento) => establecerFirma(evento.target.value)} /></div>
            <p className="form-note">La postal se genera en tu navegador y no sube tus datos a ningún servidor.</p>
          </div>
          <div className="postcard-preview-column">
            <div className={`postcard-preview postcard-preview-${ocasionActiva.identificador}`} aria-label={`Vista previa de postal de ${ocasionActiva.etiqueta}`} aria-busy={!imagenVistaPrevia}>
              {imagenVistaPrevia ? <img className="postcard-render" src={imagenVistaPrevia} alt={`Postal de ${ocasionActiva.etiqueta} para ${destinatario || 'alguien especial'}`} /> : <div className="postcard-loading">Preparando tu postal…</div>}
            </div>
            <div className="postcard-actions">
              <button type="button" className="button button-gold" onClick={descargarPostal} disabled={estaExportando}><span aria-hidden="true">↓</span> Descargar postal</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
