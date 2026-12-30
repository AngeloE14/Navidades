import imagenPortadaOriginal from '../assets/imagenes/Navidades Luis Miguel.webp'
import imagenLetrasNavidades from '../assets/imagenes/letras-navidades-nitidas.webp'
import { GuirnaldaSeccion } from './DecoracionNavidena'
import { DiscoVinilo } from './DiscoVinilo'

const ENLACE_ALBUM = 'https://luismiguel.lnk.to/NavidadesLuisMiguel'
const REPERTORIO_ALBUM = [
  'Santa Claus Llegó A La Ciudad',
  'Te Deseo Muy Felices Fiestas',
  'Frente a la Chimenea',
  'Blanca Navidad',
  'Navidad, Navidad',
  'Estaré En Mi Casa Esta Navidad',
  'Mi Humilde Oración',
  'Va A Nevar',
  'Sonríe',
  'Llegó La Navidad',
  'Noche De Paz',
]

export function SeccionMusical() {
  return (
    <section className="music-section" id="musica">
      <GuirnaldaSeccion />
      <div className="section-shell music-section-inner">
        <div className="section-heading music-heading">
          <div>
            <p className="eyebrow">Momentos musicales</p>
            <h2>La banda sonora<br /><em>de diciembre.</em></h2>
          </div>
        </div>
        <div className="gala-music-panel">
          <div className="gala-vinyl-column"><DiscoVinilo /></div>
          <div className="gala-program">
            <div className="program-heading">
              <img className="program-lettering" src={imagenLetrasNavidades} alt="Navidades · Luis Miguel" />
            </div>
            <div className="album-tracklist" aria-label="Canciones del álbum Navidades">
              <div className="tracklist-heading"><span>11 canciones</span></div>
              <ol>
                {REPERTORIO_ALBUM.map((tema) => (
                  <li key={tema}>
                    <span className="track-name">{tema}</span>
                  </li>
                ))}
              </ol>
            </div>
            <a className="album-ticket" href={ENLACE_ALBUM} target="_blank" rel="noreferrer">
              <span className="ticket-cover"><img src={imagenPortadaOriginal} alt="Portada de Navidades" /></span>
              <span className="ticket-copy">
                <strong>Escuchar el álbum</strong>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
