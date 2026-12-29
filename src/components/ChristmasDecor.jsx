const COPOS_NIEVE = [
  { x: 4, delay: -2, duration: 13, size: 8, drift: 18 },
  { x: 10, delay: -8, duration: 16, size: 5, drift: -12 },
  { x: 16, delay: -4, duration: 12, size: 4, drift: 22 },
  { x: 23, delay: -11, duration: 18, size: 7, drift: -18 },
  { x: 30, delay: -1, duration: 15, size: 5, drift: 14 },
  { x: 37, delay: -6, duration: 13, size: 4, drift: -20 },
  { x: 44, delay: -9, duration: 19, size: 8, drift: 12 },
  { x: 51, delay: -3, duration: 14, size: 6, drift: -14 },
  { x: 58, delay: -14, duration: 17, size: 5, drift: 20 },
  { x: 66, delay: -5, duration: 12, size: 4, drift: -16 },
  { x: 73, delay: -10, duration: 18, size: 7, drift: 15 },
  { x: 81, delay: -7, duration: 14, size: 5, drift: -22 },
  { x: 89, delay: -12, duration: 16, size: 6, drift: 14 },
  { x: 96, delay: -2, duration: 13, size: 4, drift: -12 },
]

const LUCES = ['gold', 'red', 'green', 'gold', 'red', 'green', 'gold', 'red', 'green', 'gold', 'red', 'green']
const LUCES_GUIRNALDA = ['gold', 'red', 'green', 'gold', 'red', 'green', 'gold']

export function CapaNieve() {
  return (
    <div className="snow-layer" aria-hidden="true">
      {COPOS_NIEVE.map((copo, indice) => (
        <span className="snowflake" key={indice} style={{
          '--snow-x': `${copo.x}%`,
          '--snow-delay': `${copo.delay}s`,
          '--snow-duration': `${copo.duration}s`,
          '--snow-size': `${copo.size}px`,
          '--snow-drift': `${copo.drift}px`,
        }} />
      ))}
    </div>
  )
}

export function LucesNavidenas() {
  return (
    <div className="lights-garland" aria-hidden="true">
      <span className="garland-wire" />
      {LUCES.map((color, indice) => <span className={`light-bulb light-${color}`} key={indice} style={{ '--light-index': indice }} />)}
    </div>
  )
}

export function GuirnaldaSeccion({ sobreOscuro = false }) {
  return (
    <div className={`section-garland ${sobreOscuro ? 'section-garland-dark' : ''}`} aria-hidden="true">
      <span className="section-garland-wire" />
      {LUCES_GUIRNALDA.map((color, indice) => <span className={`section-light-bulb section-light-${color}`} key={indice} style={{ '--section-index': indice }} />)}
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
