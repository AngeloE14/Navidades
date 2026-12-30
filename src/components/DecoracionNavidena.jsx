const COPOS_NIEVE = [
  { posicionX: 4, retraso: -2, duracion: 13, tamano: 8, desplazamiento: 18 },
  { posicionX: 10, retraso: -8, duracion: 16, tamano: 5, desplazamiento: -12 },
  { posicionX: 16, retraso: -4, duracion: 12, tamano: 4, desplazamiento: 22 },
  { posicionX: 23, retraso: -11, duracion: 18, tamano: 7, desplazamiento: -18 },
  { posicionX: 30, retraso: -1, duracion: 15, tamano: 5, desplazamiento: 14 },
  { posicionX: 37, retraso: -6, duracion: 13, tamano: 4, desplazamiento: -20 },
  { posicionX: 44, retraso: -9, duracion: 19, tamano: 8, desplazamiento: 12 },
  { posicionX: 51, retraso: -3, duracion: 14, tamano: 6, desplazamiento: -14 },
  { posicionX: 58, retraso: -14, duracion: 17, tamano: 5, desplazamiento: 20 },
  { posicionX: 66, retraso: -5, duracion: 12, tamano: 4, desplazamiento: -16 },
  { posicionX: 73, retraso: -10, duracion: 18, tamano: 7, desplazamiento: 15 },
  { posicionX: 81, retraso: -7, duracion: 14, tamano: 5, desplazamiento: -22 },
  { posicionX: 89, retraso: -12, duracion: 16, tamano: 6, desplazamiento: 14 },
  { posicionX: 96, retraso: -2, duracion: 13, tamano: 4, desplazamiento: -12 },
]

const COLORES_LUCES_PRINCIPALES = ['gold', 'red', 'green', 'gold', 'red', 'green', 'gold', 'red', 'green', 'gold', 'red', 'green']
const COLORES_LUCES_SECUNDARIAS = ['red', 'gold', 'green', 'red', 'gold', 'green', 'red', 'gold', 'green', 'red', 'gold', 'green']
const COLORES_GUIRNALDA = ['gold', 'red', 'green', 'gold', 'red', 'green', 'gold']

export function CapaNieve() {
  return (
    <div className="snow-layer" aria-hidden="true">
      {COPOS_NIEVE.map((copo, indice) => (
        <span className="snowflake" key={indice} style={{
          '--snow-x': `${copo.posicionX}%`,
          '--snow-delay': `${copo.retraso}s`,
          '--snow-duration': `${copo.duracion}s`,
          '--snow-size': `${copo.tamano}px`,
          '--snow-drift': `${copo.desplazamiento}px`,
        }} />
      ))}
    </div>
  )
}

export function LucesNavidenas() {
  return (
    <div className="lights-system" aria-hidden="true">
      <div className="lights-garland lights-garland-main">
        <span className="garland-wire" />
        {COLORES_LUCES_PRINCIPALES.map((color, indice) => <span className={`light-bulb light-${color}`} key={indice} style={{ '--light-index': indice }} />)}
      </div>
      <div className="lights-garland lights-garland-secondary">
        <span className="garland-wire" />
        {COLORES_LUCES_SECUNDARIAS.map((color, indice) => <span className={`light-bulb light-${color}`} key={indice} style={{ '--light-index': indice }} />)}
      </div>
    </div>
  )
}

export function Nochebuenas() {
  return (
    <div className="nochebuenas-layer" aria-hidden="true">
      <div className="nochebuena nochebuena-left">
        {[0, 1, 2, 3, 4, 5].map((indice) => <span className="nochebuena-petal" key={indice} />)}
        <span className="nochebuena-center" />
        <span className="nochebuena-leaf nochebuena-leaf-left" />
      </div>
      <div className="nochebuena nochebuena-right">
        {[0, 1, 2, 3, 4, 5].map((indice) => <span className="nochebuena-petal" key={indice} />)}
        <span className="nochebuena-center" />
        <span className="nochebuena-leaf nochebuena-leaf-right" />
      </div>
    </div>
  )
}

export function GuirnaldaSeccion({ sobreOscuro = false }) {
  return (
    <div className={`section-garland ${sobreOscuro ? 'section-garland-dark' : ''}`} aria-hidden="true">
      <span className="section-garland-wire" />
      {COLORES_GUIRNALDA.map((color, indice) => <span className={`section-light-bulb section-light-${color}`} key={indice} style={{ '--section-index': indice }} />)}
    </div>
  )
}

export function GuirnaldaTransicion() {
  const posiciones = [4, 15, 28, 42, 56, 70, 84, 96]
  const alturas = [14, 21, 29, 34, 34, 29, 21, 14]
  const colores = ['gold', 'red', 'green', 'gold', 'red', 'green', 'gold', 'red']

  return (
    <div className="transition-garland" aria-hidden="true">
      <span className="transition-garland-wire" />
      {posiciones.map((posicion, indice) => (
        <span className={`transition-light transition-light-${colores[indice]}`} key={posicion} style={{ '--transition-x': `${posicion}%`, '--transition-y': `${alturas[indice]}px`, '--transition-index': indice }} />
      ))}
    </div>
  )
}

export function ArbolNavideno() {
  const esferas = ['gold', 'red', 'cream', 'gold', 'red', 'cream', 'gold', 'red']

  return (
    <div className="christmas-tree-wrap" aria-hidden="true">
      <span className="tree-star">★</span>
      <div className="christmas-tree">
        <span className="tree-layer tree-layer-top" />
        <span className="tree-layer tree-layer-middle" />
        <span className="tree-layer tree-layer-bottom" />
        <span className="tree-garland tree-garland-one" />
        <span className="tree-garland tree-garland-two" />
        <span className="tree-bulb tree-bulb-one" />
        <span className="tree-bulb tree-bulb-two" />
        <span className="tree-bulb tree-bulb-three" />
        <span className="tree-bulb tree-bulb-four" />
        {esferas.map((color, indice) => <span className={`tree-ornament ornament-${color} ornament-position-${indice + 1}`} key={indice} />)}
      </div>
      <span className="tree-trunk" />
      <span className="tree-skirt" />
      <div className="tree-gifts">
        <span className="gift gift-wine" />
        <span className="gift gift-gold" />
        <span className="gift gift-pine" />
      </div>
    </div>
  )
}

export function DetallesFestivos() {
  return (
    <div className="holiday-details" aria-hidden="true">
      <span className="holiday-candle" />
      <span className="holiday-bow" />
      <span className="holiday-candy" />
    </div>
  )
}

export function MarcadorMedios({ titulo, detalle, compacto = false }) {
  return (
    <div className={`media-placeholder ${compacto ? 'is-compact' : ''}`}>
      <span className="placeholder-star" aria-hidden="true">✦</span>
      <strong>{titulo}</strong>
      <span>{detalle}</span>
    </div>
  )
}
