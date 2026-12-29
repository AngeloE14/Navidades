import { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import imagenDestacadaAsset from './assets/imagenes/Luis Miguel.webp'
import {
  ArbolNavideno,
  CapaNieve,
  DetallesFestivos,
  GuirnaldaSeccion,
  GuirnaldaTransicion,
  LucesNavidenas,
  MarcadorMedios,
} from './components/ChristmasDecor'
import { SeccionMusical } from './components/MusicSection'
import { GeneradorPostales } from './components/PostcardGenerator'
import './styles.css'

const IMAGEN_DESTACADA = imagenDestacadaAsset

function rellenarNumero(numero) {
  return String(numero).padStart(2, '0')
}

function formatearFecha(fecha) {
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(fecha)
}

function Aplicacion() {
  const [ahora, establecerAhora] = useState(new Date())
  const [proximoAno] = useState(() => {
    const fechaActual = new Date()
    return new Date(fechaActual.getFullYear() + 1, 0, 1)
  })

  useEffect(() => {
    const temporizador = window.setInterval(() => establecerAhora(new Date()), 1000)
    return () => window.clearInterval(temporizador)
  }, [])

  const cuentaRegresiva = useMemo(() => {
    const segundosTotales = Math.max(0, Math.floor((proximoAno.getTime() - ahora.getTime()) / 1000))
    return {
      total: segundosTotales,
      dias: Math.floor(segundosTotales / 86400),
      horas: Math.floor((segundosTotales % 86400) / 3600),
      minutos: Math.floor((segundosTotales % 3600) / 60),
      segundos: segundosTotales % 60,
    }
  }, [proximoAno, ahora])

  return (
    <div className="app">
      <CapaNieve />
      <LucesNavidenas />

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Volver al inicio">
          <span className="brand-mark">NM</span>
          <span className="brand-copy"><strong>Navidades</strong><small>un homenaje de fan</small></span>
        </a>
      </header>

      <main>
        <section className="hero section-shell" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">Una celebración en clave de salón</p>
            <h1>Navidades<span className="title-period">.</span></h1>
            <p className="hero-intro">Que el último mes del año suene a orquesta, terciopelo y una copa levantada hacia lo que viene.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#musica">Entrar al salón <span aria-hidden="true">↘</span></a>
              <span className="hero-note">Luis Miguel · 2006</span>
            </div>
            <div className="hero-signature" aria-hidden="true">
              <span className="signature-line" />
              <span>Para celebrar juntos</span>
            </div>
          </div>

          <div className="featured-photo-wrap">
            <ArbolNavideno />
            <DetallesFestivos />
            <div className="featured-photo">
              {IMAGEN_DESTACADA ? (
                <img src={IMAGEN_DESTACADA} alt="Luis Miguel en tu fotografía destacada" />
              ) : (
                <MarcadorMedios titulo="Tu fotografía destacada" detalle="Añade una imagen en IMAGEN_DESTACADA" />
              )}
              <span className="photo-corner photo-corner-top" aria-hidden="true" />
              <span className="photo-corner photo-corner-bottom" aria-hidden="true" />
              <div className="featured-caption">
                <span>Luis Miguel</span>
                <span>Navidades</span>
              </div>
            </div>
            <span className="photo-side-label">Una noche para recordar</span>
          </div>
        </section>

        <section className="intro-ribbon" aria-label="Nota de la página">
          <span className="ribbon-symbol" aria-hidden="true">✦</span>
          <p>Una página hecha por un fan para celebrar el álbum <em>Navidades</em> y las fiestas de fin de año.</p>
          <span className="ribbon-symbol" aria-hidden="true">✦</span>
        </section>

        <section className="awards-section section-shell" id="premios">
          <GuirnaldaSeccion />
          <div className="awards-heading">
            <div>
              <p className="eyebrow">Reconocimientos</p>
              <h2>Un álbum<br /><em>premiado.</em></h2>
            </div>
            <p>El brillo de <em>Navidades</em> también quedó en sus reconocimientos.</p>
          </div>
          <div className="awards-list" aria-label="Premios obtenidos por el álbum Navidades">
            <article className="award-item">
              <span className="award-number">7</span>
              <span className="award-label">Discos<br /><strong>Platino</strong></span>
            </article>
            <article className="award-item">
              <span className="award-number">2</span>
              <span className="award-label">Discos<br /><strong>Oro</strong></span>
            </article>
          </div>
        </section>

        <section className="countdown-section" id="brindis">
          <div className="countdown-inner section-shell">
            <GuirnaldaSeccion sobreOscuro />
            <div className="countdown-copy">
              <p className="eyebrow eyebrow-light">El brindis</p>
              <h2>La cuenta atrás<br /><em>comienza aquí.</em></h2>
              <p>Nos vemos al otro lado de la medianoche.</p>
              <span className="countdown-date">{formatearFecha(proximoAno)}</span>
            </div>
            <div className="countdown-display" aria-live="polite">
              {cuentaRegresiva.total > 0 ? (
                <>
                  <div className="time-unit"><strong>{cuentaRegresiva.dias}</strong><span>días</span></div>
                  <span className="time-separator">:</span>
                  <div className="time-unit"><strong>{rellenarNumero(cuentaRegresiva.horas)}</strong><span>horas</span></div>
                  <span className="time-separator">:</span>
                  <div className="time-unit"><strong>{rellenarNumero(cuentaRegresiva.minutos)}</strong><span>minutos</span></div>
                  <span className="time-separator">:</span>
                  <div className="time-unit"><strong>{rellenarNumero(cuentaRegresiva.segundos)}</strong><span>segundos</span></div>
                </>
              ) : (
                <div className="celebration-message"><span aria-hidden="true">✦</span><strong>¡Feliz Año Nuevo!</strong><span>Que la música siga.</span></div>
              )}
            </div>
          </div>
        </section>

        <div className="gala-postcard-flow">
          <SeccionMusical />
          <GuirnaldaTransicion />
          <GeneradorPostales />
        </div>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<Aplicacion />)
