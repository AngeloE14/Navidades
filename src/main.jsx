import { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import imagenDestacada from './assets/imagenes/Luis Miguel.webp'
import imagenPortadaReconocimientos from './assets/imagenes/Navidades Luis Miguel.webp'
import imagenNavidadesCaligrafia from './assets/imagenes/Navidades caligrafia.webp'
import {
  ArbolNavideno,
  CapaNieve,
  DetallesFestivos,
  GuirnaldaSeccion,
  GuirnaldaTransicion,
  LucesNavidenas,
  MarcadorMedios,
  Nochebuenas,
} from './components/DecoracionNavidena'
import { SeccionMusical } from './components/SeccionMusical'
import { GeneradorPostales } from './components/GeneradorPostales'
import './styles.css'

const imagenDestacadaPrincipal = imagenDestacada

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

function obtenerProximoAno(fecha) {
  return new Date(fecha.getFullYear() + 1, 0, 1)
}

function Aplicacion() {
  const [ahora, establecerAhora] = useState(new Date())

  useEffect(() => {
    const temporizador = window.setInterval(() => establecerAhora(new Date()), 1000)
    return () => window.clearInterval(temporizador)
  }, [])

  const proximoAno = useMemo(() => obtenerProximoAno(ahora), [ahora])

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
      <Nochebuenas />

      <main>
        <section className="hero section-shell" id="inicio">
          <div className="hero-copy">
            <div className="hero-title" aria-label="Navidades">
              <img className="hero-title-lettering" src={imagenNavidadesCaligrafia} alt="Navidades" />
            </div>
            <p className="hero-intro">Que el último mes del año suene a orquesta, terciopelo y una copa levantada hacia lo que viene.</p>
            <div className="hero-actions">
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
              {imagenDestacadaPrincipal ? (
                <img src={imagenDestacadaPrincipal} alt="Luis Miguel en tu fotografía destacada" />
              ) : (
                <MarcadorMedios titulo="Tu fotografía destacada" detalle="Añade una imagen destacada" />
              )}
              <span className="photo-corner photo-corner-top" aria-hidden="true" />
              <span className="photo-corner photo-corner-bottom" aria-hidden="true" />
            </div>
            <span className="photo-side-label">Una noche para recordar</span>
          </div>
        </section>

        <section className="intro-ribbon" aria-label="Nota de la página">
          <span className="ribbon-symbol" aria-hidden="true">✦</span>
          <p>Una página hecha por un fan para celebrar el álbum <em>Navidades</em> y las fiestas de fin de año.</p>
          <span className="ribbon-symbol" aria-hidden="true">✦</span>
        </section>

        <section className="awards-section" id="premios">
          <div className="section-shell awards-section-inner">
            <GuirnaldaSeccion />
            <div className="awards-heading">
              <div>
                <p className="eyebrow">Reconocimientos</p>
                <h2>Un álbum<br /><em>premiado.</em></h2>
              </div>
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
              <div className="awards-story">
                <div className="awards-story-copy">
                  <h3>NAVIDADES LUIS MIGUEL</h3>
                  <p className="awards-story-lead">EL ÁLBUM NAVIDEÑO MÁS VENDIDO EN LA HISTORIA DE LA MÚSICA EN ESPAÑOL</p>
                  <p>“Navidades Luis Miguel” se consolida como el disco navideño en español más vendido del mundo.</p>
                  <p>Certificado multiplatino en Estados Unidos, el álbum debutó en el puesto N.º 1 del ranking <em>Billboard Top Latin Albums en 2006</em> y mantiene el récord histórico como el álbum navideño en español más vendido de todos los tiempos, tanto en formato físico como digital.</p>
                  <p>Lanzado con 11 adaptaciones al español de clásicos navideños, el disco también fue nominado al Grammy en la categoría <em>“Mejor Álbum de Pop Latino”</em> en la 50.ª edición de los premios.</p>
                  <p className="awards-source">Fuente: Warner Music México</p>
                </div>
                <figure className="awards-cover">
                  <img src={imagenPortadaReconocimientos} alt="Portada del álbum Navidades de Luis Miguel" />
                </figure>
              </div>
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
