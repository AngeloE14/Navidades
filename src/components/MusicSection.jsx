import imagenPortadaAlbum from '../assets/imagenes/Navidades Luis Miguel.webp'
import { GuirnaldaSeccion } from './ChristmasDecor'
import { DiscoVinilo } from './VinylRecord'

const ENLACE_ALBUM = 'https://luismiguel.lnk.to/NavidadesLuisMiguel'
const REPERTORIO_ALBUM = [
  'Santa Claus Llegó A La Ciudad',
  'Te Deseo Muy Felices Fiestas',
  'Frente a la Chimenea',
  'Blanca Navidad',
  'Navidad, Navidad',
  'Estaré En Mi Casa Esta Navidad',
  'Mi humilde oración',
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
          <div className="music-intro">
            <span className="music-staff" aria-hidden="true">♪ ♫ ♪</span>
            <p>Una noche de gala para escuchar el álbum y recorrer su repertorio.</p>
          </div>
        </div>
        <div className="gala-music-panel">
          <div className="gala-vinyl-column"><DiscoVinilo /></div>
          <div className="gala-program">
            <div className="program-heading">
              <p className="eyebrow eyebrow-light">El repertorio</p>
              <h3>Navidades · Luis Miguel</h3>
              <span>Programa de la noche</span>
            </div>
            <div className="album-tracklist" aria-label="Temas del álbum Navidades">
              <div className="tracklist-heading"><span>11 temas</span></div>
              <ol>{REPERTORIO_ALBUM.map((tema) => <li key={tema}><span>{tema}</span></li>)}</ol>
            </div>
            <a className="album-ticket" href={ENLACE_ALBUM} target="_blank" rel="noreferrer">
              <span className="ticket-cover"><img src={imagenPortadaAlbum} alt="Portada de Navidades" /></span>
              <span className="ticket-copy">
                <strong>Escuchar el álbum <span aria-hidden="true">↗</span></strong>
              </span>
              <span className="ticket-notch" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
