import imagenEdicionVinilo from '../assets/imagenes/Edición Vinilo 20.º Aniversario.webp'
import imagenCentroVinilo from '../assets/imagenes/centro del vinilo.webp'
import logoWarner from '../assets/iconos/Warner_Music_Latina.svg'

export function DiscoVinilo() {
  return (
    <div className="vinyl-stage" aria-label="Disco de vinilo decorativo con la etiqueta de la Edición Vinilo 20.º Aniversario; no reproduce audio">
      <img className="vinyl-edition-art" src={imagenEdicionVinilo} alt="Edición Vinilo 20.º Aniversario" />
      <div className="vinyl-record" aria-hidden="true">
        <div className="vinyl-label">
          <img src={imagenCentroVinilo} alt="" />
          <span className="vinyl-label-hole" />
        </div>
      </div>
      <span className="vinyl-reflection vinyl-reflection-wide" aria-hidden="true" />
      <p className="vinyl-note">
        <span>6 de noviembre de 2006</span>
        <span className="vinyl-copyright">© 2006 Wea International Inc. Manufactured and Distributed by Warner Music Latina Inc. A Warner Music Group Company. All Rights Reserved.</span>
        <img className="warner-logo" src={logoWarner} alt="Warner Music Latina" />
      </p>
    </div>
  )
}
