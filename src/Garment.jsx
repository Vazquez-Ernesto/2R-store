import { COLORS } from './products.js'

// Maquetas de prendas dibujadas en SVG. Cuando una prenda tiene foto real
// (campo photos en products.js), ProductCard muestra la foto en vez de este dibujo.

// Estampas reales (public/estampas/<nombre>-<color>.png) y su tamaño de impresión en mm.
const ART_MM = {
  logo: [100, 82], 'thug-life': [297, 404], catarsis: [297, 344], piluso: [55, 48],
  inevitable: [297, 212], secuencias: [297, 205], gorra: [70, 28], jogger: [38, 300],
  disparen: [297, 362], escribo: [297, 321], 'primero-el-sonido': [297, 358],
}
// Dónde va cada estampa en el dibujo (unidades del viewBox de 200) y cuántos mm mide 1 unidad.
// (escala exagerada a propósito para que se lean en la tienda; la real es ~5.8 mm por unidad)
const ART_PLACE = {
  tee: { back: { top: 40 }, front: { top: 48 }, mm: 4.1 },
  tank: { back: { top: 52 }, front: { top: 66 }, mm: 4.4 },
  hoodie: { back: { top: 58 }, front: { top: 86 }, mm: 4.1 },
  bucket: { front: { top: 62 }, mm: 1.9 },
  cap: { front: { top: 72, x: 96 }, mm: 1.1 },
  beanie: { front: { top: 128 }, mm: 1.9 },
  jogger: { front: { top: 34, x: 64 }, mm: 3.3 },
}
const BASE = import.meta.env.BASE_URL

// Estampas dibujadas en el código (copiadas del Figma del Drop 001), en unidades del viewBox de 200.
// ink.accent = rojo 2R (negro sobre tela roja), ink.light = blanco (negro sobre tela gris).
const ART_SVG = {
  // Musculosa Thug Life, frente: THUG en el pecho, FOR LIFE al costado y franja con 2R en el ruedo.
  'thug-tank-front': ({ accent, light, band, clip }) => (
    <>
      <text x="102" y="92" className="g-drip" fontSize="13" fill={accent}>THUG</text>
      <text transform="translate(145 166) rotate(-90)" className="g-mono" fontSize="4.2" letterSpacing="1.2" fill={light}>FOR LIFE · FOR LIFE</text>
      <g clipPath={`url(#${clip})`}><rect x="40" y="170" width="120" height="8" fill={accent} /></g>
      <text x="100" y="176.6" textAnchor="middle" className="g-print" fontSize="6" fill={band}>2R</text>
    </>
  ),
  // Musculosa Thug Life, espalda: THUG / LIFE con chorreado, FOR LIFE, la frase y 2R, más la franja del ruedo.
  'thug-tank-back': ({ accent, light, clip }) => (
    <>
      <g transform="translate(62 52) scale(0.475)">
        <rect x="0" y="0" width="160" height="3" fill={accent} />
        <text x="80" y="54" textAnchor="middle" className="g-drip" fontSize="54" fill={light}>THUG</text>
        <text x="80" y="127" textAnchor="middle" className="g-drip" fontSize="69" fill={accent}>LIFE</text>
        <text x="83" y="158" textAnchor="middle" className="g-mono" fontSize="17.3" letterSpacing="6.9" fill={light}>FOR LIFE</text>
        <rect x="0" y="165" width="160" height="3" fill={accent} />
        <text x="80" y="181" textAnchor="middle" className="g-mono g-thin" fontSize="8.3" fill={light}>"SI VAN A MATARME, QUE DISPAREN"</text>
        <text x="80" y="206" textAnchor="middle" className="g-print" fontSize="20.7" fill={accent}>2R</text>
      </g>
      <g clipPath={`url(#${clip})`}><rect x="40" y="170" width="120" height="8" fill={accent} /></g>
    </>
  ),
}

const SHAPES = {
  tee: {
    body: 'M70 30 L50 38 L16 64 L34 94 L52 82 L52 176 L148 176 L148 82 L166 94 L184 64 L150 38 L130 30 Q100 52 70 30 Z',
    extra: (view) => view !== 'back' && <path d="M70 30 Q100 52 130 30" className="g-line" />,
    print: { x: 100, y: 112 },
  },
  tank: {
    body: 'M64 20 L82 20 Q84 52 100 56 Q116 52 118 20 L136 20 Q138 62 152 76 L152 178 L48 178 L48 76 Q62 62 64 20 Z',
    extra: (view) => view !== 'back'
      ? <path d="M82 20 Q84 52 100 56 Q116 52 118 20" className="g-line" />
      : <path d="M82 20 Q86 34 100 36 Q114 34 118 20" className="g-line" />,
    print: { x: 100, y: 116 },
  },
  hoodie: {
    body: 'M68 38 L44 48 L12 124 L36 134 L54 94 L54 180 L146 180 L146 94 L164 134 L188 124 L156 48 L132 38 Q100 64 68 38 Z',
    extra: (view) => view === 'back' ? (
      <path d="M68 38 Q100 0 132 38 Q100 52 68 38 Z" className="g-part" />
    ) : (
      <>
        <path d="M68 38 Q100 2 132 38 Q100 64 68 38 Z" className="g-part" />
        <path d="M72 138 L128 138 L136 166 L64 166 Z" className="g-line" />
        <path d="M92 56 L90 84 M108 56 L110 84" className="g-line" />
      </>
    ),
    print: { x: 100, y: 110 },
  },
  cap: {
    body: 'M36 126 Q36 56 100 56 Q164 56 164 126 Z',
    extra: () => (
      <>
        <path d="M100 126 L164 126 Q192 130 196 148 Q150 134 100 136 Z" className="g-part" />
        <path d="M100 56 L100 126 M100 56 Q66 70 62 126" className="g-line" />
        <circle cx="100" cy="55" r="4" className="g-part" />
      </>
    ),
    print: { x: 128, y: 104, scale: 0.6 },
  },
  beanie: {
    body: 'M48 136 Q48 44 100 44 Q152 44 152 136 Z',
    extra: () => (
      <>
        <rect x="42" y="124" width="116" height="38" rx="6" className="g-part" />
        <path d="M70 60 L70 124 M100 46 L100 124 M130 60 L130 124" className="g-line" />
      </>
    ),
    print: { x: 100, y: 150, scale: 0.55 },
  },
  bucket: {
    body: 'M28 140 Q40 108 62 104 L138 104 Q160 108 172 140 Q100 158 28 140 Z',
    extra: () => (
      <>
        <path d="M62 110 Q60 54 100 54 Q140 54 138 110 Q100 120 62 110 Z" className="g-part" />
        <path d="M62 110 Q100 120 138 110 M40 128 Q100 142 160 128" className="g-line" />
      </>
    ),
    print: { x: 100, y: 88, scale: 0.6 },
  },
  jogger: {
    body: 'M60 22 L140 22 L152 172 L112 172 L100 74 L88 172 L48 172 Z',
    extra: () => (
      <>
        <path d="M60 34 L140 34" className="g-line" />
        <path d="M96 22 L94 48 M104 22 L106 48" className="g-line" />
        <rect x="46" y="170" width="44" height="10" rx="3" className="g-part" />
        <rect x="110" y="170" width="44" height="10" rx="3" className="g-part" />
      </>
    ),
    print: { x: 70, y: 70, scale: 0.4 },
  },
}

export default function Garment({ type, color, print, art, view = 'front' }) {
  const shape = SHAPES[type]
  const fill = COLORS[color].hex
  // la estampa contrasta con la tela
  const ink = color === 'negro' ? '#d0100c' : '#0d0d0d'
  const ink2 = color === 'rojo' ? '#f2f2f2' : color === 'negro' ? '#f2f2f2' : '#d0100c'
  const p = shape.print
  const clip = `clip-${type}`

  return (
    <svg viewBox="0 0 200 200" className="garment" role="img"
      aria-label={`Maqueta ${type} color ${COLORS[color].label}`}
      style={{ '--g-fill': fill }}>
      <defs>
        <clipPath id={clip}><path d={shape.body} /></clipPath>
      </defs>
      <path d={shape.body} className="g-body" />
      {!art && print === 'stripe' && (
        <g clipPath={`url(#${clip})`}>
          {type === 'jogger'
            ? <path d="M56 22 L44 172 M144 22 L156 172" stroke={ink2} strokeWidth="9" fill="none" />
            : <><rect x="0" y="96" width="200" height="16" fill={ink} /><rect x="0" y="116" width="200" height="5" fill={ink2} /></>}
        </g>
      )}
      {shape.extra(view)}
      {art && art[view] && (() => {
        const name = art[view]
        if (ART_SVG[name]) {
          const accent = color === 'rojo' ? '#0d0d0d' : '#d0100c'
          const light = color === 'gris' ? '#0d0d0d' : '#f2f2f2'
          const band = color === 'rojo' ? '#d0100c' : '#0d0d0d'
          return ART_SVG[name]({ accent, light, band, clip })
        }
        const place = ART_PLACE[type]
        const [wmm, hmm] = ART_MM[name]
        const w = wmm / place.mm, h = hmm / place.mm
        const x = place[view].x ?? 100
        return <image href={`${BASE}estampas/${name}-${color}.png`} x={x - w / 2} y={place[view].top} width={w} height={h} />
      })()}
      {!art && print === 'big' && (
        <text x={p.x} y={p.y + 26} textAnchor="middle" className="g-print" fontSize="62" fill={ink}>2R</text>
      )}
      {!art && print === 'logo' && (
        <g transform={`translate(${p.x} ${p.y}) scale(${p.scale || 1})`}>
          <rect x="-22" y="-16" width="44" height="30" fill={ink} />
          <text x="0" y="8" textAnchor="middle" className="g-print" fontSize="24" fill={fill}>2R</text>
        </g>
      )}
      {!art && print === 'stripe' && type !== 'jogger' && (
        <text x={p.x} y={p.y - 22} textAnchor="middle" className="g-print" fontSize="20" fill={ink2}>2R</text>
      )}
    </svg>
  )
}
