import { useEffect, useState } from 'react'
import imagenPortadaAlbum from '../assets/imagenes/Navidades Luis Miguel.webp'

const OCASIONES_POSTAL = [
  { id: 'navidad', etiqueta: 'Navidad', mensajeSugerido: 'Que esta Navidad se llene de amor, música y buenos deseos.' },
  { id: 'ano-nuevo', etiqueta: 'Año Nuevo', mensajeSugerido: 'Brindemos por un 2027 lleno de salud, alegría y sueños cumplidos.' },
  { id: 'felices-fiestas', etiqueta: 'Felices Fiestas', mensajeSugerido: 'Felices fiestas y un próspero Año Nuevo.' },
]

function envolverTextoCanvas(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const words = text.trim().split(/\s+/)
  const lines = []
  let line = ''
  words.forEach((word) => {
    const candidate = line ? `${line} ${word}` : word
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = candidate
    }
  })
  if (line) lines.push(line)
  const visibleLines = lines.slice(0, maxLines)
  visibleLines.forEach((lineText, index) => ctx.fillText(lineText, x, y + index * lineHeight))
}

function cargarImagen(src) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = src
  })
}

function dibujarArbolPostal(ctx, x, y, scale = 1) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  ctx.fillStyle = '#b47b3d'
  ctx.fillRect(-16, 190, 32, 55)
  ;[
    { y: 0, width: 72, height: 110, color: '#2e5b43' },
    { y: 58, width: 116, height: 135, color: '#234c3a' },
    { y: 125, width: 160, height: 175, color: '#193c30' },
  ].forEach((layer) => {
    ctx.fillStyle = layer.color
    ctx.beginPath()
    ctx.moveTo(0, layer.y)
    ctx.lineTo(layer.width, layer.y + layer.height)
    ctx.lineTo(-layer.width, layer.y + layer.height)
    ctx.closePath()
    ctx.fill()
  })
  ctx.fillStyle = '#e1bb73'
  ctx.font = '44px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText('★', 0, -15)
  ;[[0, 58, '#dca85a'], [-46, 143, '#b8434d'], [50, 156, '#e6d9b8'], [-69, 222, '#dca85a'], [62, 242, '#b8434d']].forEach(([ornamentX, ornamentY, color]) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(ornamentX, ornamentY, 10, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.restore()
}

function dibujarFuegosArtificiales(ctx, x, y, radius, color) {
  ctx.save()
  ctx.strokeStyle = color
  ctx.globalAlpha = .68
  ctx.lineWidth = 3
  for (let index = 0; index < 12; index += 1) {
    const angle = (Math.PI * 2 * index) / 12
    ctx.beginPath()
    ctx.moveTo(x + Math.cos(angle) * radius * .2, y + Math.sin(angle) * radius * .2)
    ctx.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius)
    ctx.stroke()
  }
  ctx.restore()
}

function dibujarCopasChampana(ctx, x, y) {
  ctx.save()
  ctx.strokeStyle = '#e1bb73'
  ctx.fillStyle = 'rgba(225, 187, 115, .22)'
  ctx.lineWidth = 3
  ;[-1, 1].forEach((direction) => {
    const glassX = x + direction * 48
    ctx.beginPath()
    ctx.moveTo(glassX - 24, y)
    ctx.lineTo(glassX + 24, y)
    ctx.lineTo(glassX + 12, y + 55)
    ctx.lineTo(glassX - 12, y + 55)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(glassX, y + 55)
    ctx.lineTo(glassX, y + 110)
    ctx.moveTo(glassX - 24, y + 110)
    ctx.lineTo(glassX + 24, y + 110)
    ctx.stroke()
  })
  ctx.restore()
}

function dibujarLucesFestivas(ctx) {
  ctx.save()
  ctx.strokeStyle = 'rgba(225, 187, 115, .62)'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(735, 145)
  ctx.bezierCurveTo(930, 220, 1190, 75, 1470, 170)
  ctx.stroke()
  ;[[790, 163, '#dfb56a'], [910, 171, '#b8434d'], [1065, 143, '#dfb56a'], [1215, 117, '#b8434d'], [1370, 143, '#dfb56a']].forEach(([lightX, lightY, color]) => {
    ctx.fillStyle = color
    ctx.shadowColor = color
    ctx.shadowBlur = 18
    ctx.beginPath()
    ctx.arc(lightX, lightY, 8, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.shadowBlur = 0
  ctx.restore()
}

function dibujarDecoracionesPostal(ctx, idOcasion) {
  if (idOcasion === 'navidad') {
    dibujarArbolPostal(ctx, 1390, 595, .7)
    ctx.fillStyle = 'rgba(244, 234, 211, .7)'
    ;[[760, 170], [820, 850], [1430, 355], [1500, 560], [1280, 840]].forEach(([x, y]) => {
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, Math.PI * 2)
      ctx.fill()
    })
  } else if (idOcasion === 'ano-nuevo') {
    dibujarFuegosArtificiales(ctx, 1300, 185, 95, '#e1bb73')
    dibujarFuegosArtificiales(ctx, 1490, 370, 62, '#b8434d')
    dibujarFuegosArtificiales(ctx, 1195, 810, 45, '#e1bb73')
    dibujarCopasChampana(ctx, 1390, 735)
    ctx.fillStyle = 'rgba(225, 187, 115, .86)'
    ctx.font = '600 72px Georgia, serif'
    ctx.fillText('2027', 1180, 650)
  } else {
    dibujarLucesFestivas(ctx)
    ctx.fillStyle = '#e1bb73'
    ctx.font = '42px Georgia, serif'
    ctx.fillText('✦', 1280, 760)
    ctx.font = '24px Georgia, serif'
    ctx.fillText('✦', 1460, 280)
    ctx.fillText('✦', 1180, 220)
  }
}

async function crearImagenPostal({ idOcasion, destinatario, mensaje, firma }) {
  const canvas = document.createElement('canvas')
  canvas.width = 1600
  canvas.height = 1000
  const ctx = canvas.getContext('2d')
  const ESTILOS_OCASION = {
    navidad: { inicio: '#35101d', medio: '#7b2639', final: '#122b25', acento: '#e1bb73', marco: '#d0a255' },
    'ano-nuevo': { inicio: '#08090e', medio: '#1e1a1d', final: '#6d4829', acento: '#e1bb73', marco: '#e1bb73' },
    'felices-fiestas': { inicio: '#401321', medio: '#78293a', final: '#201018', acento: '#e1bb73', marco: '#d0a255' },
  }
  const estilo = ESTILOS_OCASION[idOcasion] || ESTILOS_OCASION.navidad
  const background = ctx.createLinearGradient(0, 0, 1600, 1000)
  background.addColorStop(0, estilo.inicio)
  background.addColorStop(.56, estilo.medio)
  background.addColorStop(1, estilo.final)
  ctx.fillStyle = background
  ctx.fillRect(0, 0, 1600, 1000)
  ctx.fillStyle = 'rgba(245, 224, 176, .08)'
  ctx.beginPath()
  ctx.arc(1480, 95, 330, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(120, 930, 270, 0, Math.PI * 2)
  ctx.fill()
  dibujarDecoracionesPostal(ctx, idOcasion)

  ctx.strokeStyle = estilo.marco
  ctx.lineWidth = 5
  ctx.strokeRect(38, 38, 1524, 924)
  ctx.strokeStyle = 'rgba(244, 227, 181, .35)'
  ctx.lineWidth = 1
  ctx.strokeRect(55, 55, 1490, 890)
  ctx.fillStyle = estilo.acento
  ctx.font = '600 22px Arial, sans-serif'
  ctx.letterSpacing = '6px'
  ctx.fillText('NAVIDADES · 2006', 105, 125)
  ctx.letterSpacing = '0px'

  const artX = 105
  const artY = 180
  const artW = 500
  const artH = 650
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(artX, artY, artW, artH, 8)
  ctx.clip()
  try {
    const image = await cargarImagen(imagenPortadaAlbum)
    const ratio = Math.max(artW / image.width, artH / image.height)
    const imageW = image.width * ratio
    const imageH = image.height * ratio
    ctx.drawImage(image, artX + (artW - imageW) / 2, artY + (artH - imageH) / 2, imageW, imageH)
    ctx.fillStyle = 'rgba(48, 14, 25, .15)'
    ctx.fillRect(artX, artY, artW, artH)
  } catch {
    const artBackground = ctx.createLinearGradient(artX, artY, artX + artW, artY + artH)
    artBackground.addColorStop(0, '#9c5b49')
    artBackground.addColorStop(.5, '#d2a45f')
    artBackground.addColorStop(1, '#4c1725')
    ctx.fillStyle = artBackground
    ctx.fillRect(artX, artY, artW, artH)
    ctx.fillStyle = '#f5e7bf'
    ctx.textAlign = 'center'
    ctx.font = '600 25px Georgia, serif'
    ctx.fillText('NAVIDADES', artX + artW / 2, artY + artH / 2 + 8)
    ctx.textAlign = 'left'
  }
  ctx.restore()

  ctx.fillStyle = '#f5e7bf'
  ctx.font = 'italic 42px Georgia, serif'
  ctx.fillText('Para', 735, 255)
  ctx.font = '600 62px Georgia, serif'
  envolverTextoCanvas(ctx, destinatario || 'Alguien especial', 735, 330, 690, 76, 2)
  ctx.fillStyle = estilo.acento
  ctx.fillRect(735, 410, 100, 3)
  ctx.fillStyle = '#f5e7bf'
  ctx.font = '31px Arial, sans-serif'
  envolverTextoCanvas(ctx, mensaje || 'Que esta noche llegue llena de luz, música y buenos deseos.', 735, 505, 650, 48, 5)
  ctx.fillStyle = '#d8ae60'
  ctx.font = 'italic 38px Georgia, serif'
  envolverTextoCanvas(ctx, firma || 'Con cariño', 735, 765, 650, 48, 2)
  ctx.fillStyle = 'rgba(245, 231, 191, .72)'
  ctx.font = '18px Arial, sans-serif'
  ctx.fillText('FAN MADE · NO OFICIAL', 735, 875)
  return canvas.toDataURL('image/png')
}

export function GeneradorPostales() {
  const [idOcasion, establecerIdOcasion] = useState('navidad')
  const [destinatario, establecerDestinatario] = useState('')
  const [mensaje, establecerMensaje] = useState(OCASIONES_POSTAL[0].mensajeSugerido)
  const [ultimoMensajeSugerido, establecerUltimoMensajeSugerido] = useState(OCASIONES_POSTAL[0].mensajeSugerido)
  const [firma, establecerFirma] = useState('Con cariño')
  const [imagenVistaPrevia, establecerImagenVistaPrevia] = useState('')
  const [estaExportando, establecerEstaExportando] = useState(false)
  const [estadoCompartir, establecerEstadoCompartir] = useState('')
  const ocasionActiva = OCASIONES_POSTAL.find((ocasion) => ocasion.id === idOcasion) || OCASIONES_POSTAL[0]

  const cambiarOcasion = (proximoIdOcasion) => {
    const proximaOcasion = OCASIONES_POSTAL.find((ocasion) => ocasion.id === proximoIdOcasion) || OCASIONES_POSTAL[0]
    establecerIdOcasion(proximaOcasion.id)
    establecerMensaje((mensajeActual) => mensajeActual.trim() === '' || mensajeActual === ultimoMensajeSugerido ? proximaOcasion.mensajeSugerido : mensajeActual)
    establecerUltimoMensajeSugerido(proximaOcasion.mensajeSugerido)
    establecerEstadoCompartir('')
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

  const compartirPostal = async () => {
    establecerEstadoCompartir('')
    if (!navigator.share) {
      establecerEstadoCompartir('Tu navegador no permite compartir directamente. Puedes descargar la postal.')
      return
    }
    establecerEstaExportando(true)
    try {
      const urlDatos = await renderizarPostalActual()
      const respuesta = await fetch(urlDatos)
      const archivoBinario = await respuesta.blob()
      const archivo = new File([archivoBinario], `postal-${idOcasion}.png`, { type: 'image/png' })
      if (navigator.canShare && !navigator.canShare({ files: [archivo] })) {
        establecerEstadoCompartir('Este navegador no permite compartir imágenes directamente.')
        return
      }
      await navigator.share({ title: 'Postal Navidades', text: 'Una postal hecha por un fan.', files: [archivo] })
    } catch (error) {
      if (error?.name !== 'AbortError') establecerEstadoCompartir('No fue posible compartir la postal en este momento.')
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
            <button type="button" className={`occasion-button occasion-${ocasion.id} ${idOcasion === ocasion.id ? 'is-active' : ''}`} aria-pressed={idOcasion === ocasion.id} key={ocasion.id} onClick={() => cambiarOcasion(ocasion.id)}>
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
            <div className={`postcard-preview postcard-preview-${ocasionActiva.id}`} aria-label={`Vista previa de postal de ${ocasionActiva.etiqueta}`} aria-busy={!imagenVistaPrevia}>
              {imagenVistaPrevia ? <img className="postcard-render" src={imagenVistaPrevia} alt={`Postal de ${ocasionActiva.etiqueta} para ${destinatario || 'alguien especial'}`} /> : <div className="postcard-loading">Preparando tu postal…</div>}
            </div>
            <div className="postcard-actions">
              <button type="button" className="button button-gold" onClick={descargarPostal} disabled={estaExportando}><span aria-hidden="true">↓</span> Descargar postal</button>
              <button type="button" className="button button-share" onClick={compartirPostal} disabled={estaExportando}><span aria-hidden="true">↗</span> Compartir</button>
            </div>
            {estadoCompartir && <p className="share-status" role="status">{estadoCompartir}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
