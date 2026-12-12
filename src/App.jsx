import { SIZE_GUIDE, ONE_SIZE, HOW_TO, SIZE_TIP } from './sizes.js'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { ARTIST, BRAND, CITY, DROP, DROP_ACTIVO, EMAIL, PREVENTA, HANDLES, LINKS, PHRASES, TRACKS, WHATSAPP_NUMBER } from './config.js'
import { CATEGORIES, COLORS, PRODUCTS, formatARS } from './products.js'
import Garment from './Garment.jsx'

const BASE = import.meta.env.BASE_URL

// ─── Preventa ────────────────────────────────────────────────
const DROP_PRODUCTS = PRODUCTS.filter((p) => p.drop === DROP_ACTIVO)
const toDate = (s) => (s ? new Date(s.length <= 16 ? `${s}:00-03:00` : s) : null)
const APERTURA = toDate(PREVENTA.apertura)
const CIERRE = toDate(PREVENTA.cierre)
const fechaAR = (d) =>
  d.toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hour12: false })

function estadoPreventa(now) {
  if (APERTURA && now < APERTURA) return 'proximamente'
  if (CIERRE && now >= CIERRE) return 'cerrada'
  return 'abierta'
}

function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    if (!APERTURA && !CIERRE) return
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return now
}

function Countdown({ to, now }) {
  const ms = Math.max(0, to - now)
  const parts = [
    ['días', Math.floor(ms / 86400000)],
    ['hs', Math.floor(ms / 3600000) % 24],
    ['min', Math.floor(ms / 60000) % 60],
    ['seg', Math.floor(ms / 1000) % 60],
  ]
  return (
    <div className="countdown" role="timer">
      {parts.map(([l, v]) => (
        <div key={l}><b>{String(v).padStart(2, '0')}</b><span>{l}</span></div>
      ))}
    </div>
  )
}

function PreventaBanner({ estado, now }) {
  const title = { abierta: 'Preventa abierta', proximamente: 'Preventa próximamente', cerrada: 'Preventa cerrada' }[estado]
  return (
    <div className={`preventa pv-${estado}`}>
      <div className="pv-text">
        <p className="pv-kicker">{DROP} / {DROP_PRODUCTS.length} piezas</p>
        <h3>{title}</h3>
        <p>
          {estado === 'abierta' && (CIERRE ? `Pedís ahora, se produce cuando cierra. Cierra el ${fechaAR(CIERRE)}.` : 'Pedís ahora y se produce para vos.')}
          {estado === 'proximamente' && `Abre el ${fechaAR(APERTURA)}. Seguí ${HANDLES.instagram} para no perdértela.`}
          {estado === 'cerrada' && `Ya cerró el ${DROP}. El próximo se anuncia en ${HANDLES.instagram}.`}
        </p>
        {PREVENTA.entrega && estado !== 'cerrada' && <p className="pv-entrega">{PREVENTA.entrega}</p>}
      </div>
      {estado === 'abierta' && CIERRE && <Countdown to={CIERRE} now={now} />}
      {estado === 'proximamente' && <Countdown to={APERTURA} now={now} />}
    </div>
  )
}

const STORAGE_KEY = '2r-bolsa-v1'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function Marquee({ items, reverse, tone }) {
  const row = items.map((t, i) => <span key={i}>{t}<i aria-hidden="true">✦</i></span>)
  return (
    <div className={`marquee ${tone || ''}`} aria-hidden="true">
      <div className={`marquee-track ${reverse ? 'rev' : ''}`}>{row}{row}{row}{row}</div>
    </div>
  )
}

function Hero() {
  const ref = useRef(null)
  // El "2R" rojo se revela donde pasa el puntero
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--x', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--y', `${e.clientY - r.top}px`)
    ref.current.classList.add('tracking')
  }
  return (
    <header className="hero" ref={ref} onPointerMove={onMove} id="inicio">
      <div className="hero-meta">
        <span>{DROP} · Preventa</span><span>by {ARTIST}</span><span>{CITY} — AR</span><span>Hecho a pedido</span>
      </div>
      <div className="hero-word" aria-hidden="true">
        <span className="hw-outline">{BRAND}</span>
        <span className="hw-fill">{BRAND}</span>
      </div>
      <div className="hero-bottom">
        <h1>Ropa urbana<br />que sale de<br /><em>la música.</em></h1>
        <div className="hero-cta">
          <p>Negro, rojo y gris. No hay stock: cada prenda se hace cuando la pedís.</p>
          <a className="btn btn-red" href="#drop">Ver el {DROP.toLowerCase()} ↓</a>
          <div className="hero-social">
            <a href={LINKS.instagram} target="_blank" rel="noreferrer">IG {HANDLES.instagram} ↗</a>
            <a href={LINKS.youtube} target="_blank" rel="noreferrer">YT {HANDLES.youtube} ↗</a>
          </div>
        </div>
      </div>
    </header>
  )
}

function ProductCard({ product, index, onAdd, abierta, closedLabel }) {
  const [color, setColor] = useState(product.colors[0])
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : null)
  const [warn, setWarn] = useState(false)
  const [added, setAdded] = useState(false)
  const views = product.views || (product.art?.back ? [['back', 'Espalda'], ['front', 'Frente']] : null)
  const [view, setView] = useState(views ? views[0][0] : 'front')

  const add = () => {
    if (!size) { setWarn(true); return }
    onAdd({ id: product.id, name: product.name, price: product.price, color, size })
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="card">
      <div className={`card-art tone-${color}`}>
        <span className="card-num">{String(index + 1).padStart(2, '0')}</span>
        <span className="card-tag">A pedido</span>
        {product.photos?.[color]?.[view]
          ? <img className="garment photo" src={`${BASE}fotos/${product.photos[color][view]}`}
              alt={`${product.name} ${COLORS[color].label}, ${(views?.find(([v]) => v === view)?.[1] || 'Frente').toLowerCase()}`} loading="lazy" />
          : <Garment type={product.type} color={color} print={product.print} art={product.art} view={view} />}
        {product.photos?.[color]?.[view] && <span className="photo-note">Imagen ilustrativa</span>}
        {views && (
          <div className="view-toggle" role="group" aria-label="Vista">
            {views.map(([v, l]) => (
              <button key={v} type="button" className={view === v ? 'on' : ''} aria-pressed={view === v} onClick={() => setView(v)}>{l}</button>
            ))}
          </div>
        )}
      </div>
      <div className="card-info">
        <div className="card-head">
          <h3>{product.name}</h3>
          <strong>{formatARS(product.price)}</strong>
        </div>
        <p className="card-note">{product.note}</p>

        <div className="card-row">
          <div className="swatches" role="group" aria-label="Color">
            {product.colors.map((c) => (
              <button key={c} type="button" className={`swatch ${c === color ? 'on' : ''}`}
                style={{ '--sw': COLORS[c].hex }} aria-label={COLORS[c].label}
                aria-pressed={c === color} onClick={() => setColor(c)} />
            ))}
            <span className="swatch-name">{COLORS[color].label}</span>
          </div>
        </div>

        <div className={`sizes ${warn && !size ? 'warn' : ''}`} role="group" aria-label="Talle">
          {product.sizes.map((s) => (
            <button key={s} type="button" className={`size ${s === size ? 'on' : ''}`}
              aria-pressed={s === size} onClick={() => { setSize(s); setWarn(false) }}>{s}</button>
          ))}
        </div>
        {warn && !size && <p className="warn-text">Elegí un talle</p>}
        <SizeInfo type={product.type} selected={size} />

        <button type="button" className={`btn btn-add ${added ? 'done' : ''}`} onClick={add} disabled={!abierta}>
          {!abierta ? closedLabel : added ? 'En la bolsa ✓' : 'Reservar en preventa +'}
        </button>
      </div>
    </article>
  )
}

function SizeTable({ guide, selected }) {
  return (
    <table className="size-table">
      <thead><tr><th>Talle</th>{guide.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>
        {Object.entries(guide.rows).map(([t, v]) => (
          <tr key={t} className={t === selected ? 'on' : ''}><td>{t}</td>{v.map((n, i) => <td key={i}>{n}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}

function SizeInfo({ type, selected }) {
  if (ONE_SIZE[type]) return <p className="size-one">Talle único · {ONE_SIZE[type]}</p>
  const guide = SIZE_GUIDE[type]
  if (!guide) return null
  return (
    <details className="size-info">
      <summary>Medidas en cm</summary>
      <SizeTable guide={guide} selected={selected} />
      <a href="#talles">Cómo medir ↓</a>
    </details>
  )
}

function SizeGuide() {
  return (
    <section className="talles" id="talles">
      <p className="kicker">Medidas reales, en centímetros</p>
      <h2>Guía de<br />talles</h2>
      <p className="talles-tip">{SIZE_TIP}</p>
      <div className="talles-grid">
        {Object.entries(SIZE_GUIDE).map(([k, g]) => (
          <div key={k} className="talles-card">
            <h3>{g.title}</h3>
            <SizeTable guide={g} />
          </div>
        ))}
        <div className="talles-card">
          <h3>Accesorios</h3>
          <ul className="talles-one">
            <li><b>Piluso</b>{ONE_SIZE.bucket}</li>
            <li><b>Gorra</b>{ONE_SIZE.cap}</li>
            <li><b>Beanie</b>{ONE_SIZE.beanie}</li>
          </ul>
        </div>
      </div>
      <dl className="talles-how">
        {HOW_TO.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
      </dl>
    </section>
  )
}

function buildWhatsAppUrl(cart, total) {
  const lines = cart.map(
    (i) => `• ${i.qty}x ${i.name} — Talle ${i.size} — ${COLORS[i.color].label} — ${formatARS(i.price * i.qty)}`
  )
  const msg = [
    `Hola ${BRAND}! Quiero hacer este pedido de la preventa ${DROP}:`,
    '',
    ...lines,
    '',
    `Total estimado: ${formatARS(total)}`,
    ...(PREVENTA.entrega ? [PREVENTA.entrega] : []),
    '',
    'Mi nombre: ',
    'Zona de entrega: ',
  ].join('\n')
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
}

function Cart({ open, onClose, cart, setQty, remove, abierta, closedLabel }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <>
      <div className={`scrim ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`cart ${open ? 'open' : ''}`} aria-hidden={!open} aria-label="Bolsa de compra">
        <div className="cart-top">
          <h2>Bolsa</h2>
          <button type="button" className="link" onClick={onClose}>Cerrar ✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p className="big">Vacía.</p>
            <p>Sumá algo del drop y armamos tu pedido.</p>
          </div>
        ) : (
          <ul className="cart-list">
            {cart.map((i) => (
              <li key={i.key}>
                <span className="dot" style={{ background: COLORS[i.color].hex }} />
                <div className="ci-main">
                  <strong>{i.name}</strong>
                  <span>{COLORS[i.color].label} · Talle {i.size}</span>
                  <div className="qty">
                    <button type="button" aria-label="Restar" onClick={() => setQty(i.key, i.qty - 1)}>−</button>
                    <span>{i.qty}</span>
                    <button type="button" aria-label="Sumar" onClick={() => setQty(i.key, i.qty + 1)}>+</button>
                    <button type="button" className="link rm" onClick={() => remove(i.key)}>Quitar</button>
                  </div>
                </div>
                <span className="ci-price">{formatARS(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
        )}

        {cart.length > 0 && (
          <div className="cart-bottom">
            <div className="total"><span>Total estimado</span><strong>{formatARS(total)}</strong></div>
            {abierta ? (
              <a className="btn btn-red btn-wa" href={buildWhatsAppUrl(cart, total)} target="_blank" rel="noreferrer">
                Pedir por WhatsApp →
              </a>
            ) : (
              <span className="btn btn-wa btn-off">{closedLabel}</span>
            )}
            <p className="fine">Se abre WhatsApp con tu pedido ya escrito. Ahí coordinamos pago, plazo y envío; se produce cuando confirmás el pago.</p>
          </div>
        )}
      </aside>
    </>
  )
}

const STEPS = [
  ['Elegís', 'Armás tu bolsa con prenda, color y talle.'],
  ['Pedís', 'Un toque y el pedido nos llega por WhatsApp.'],
  ['Se produce', 'Tu prenda se hace para vos. Nada de stock parado.'],
  ['Te llega', 'Coordinamos entrega o envío a donde estés.'],
]

const FAQ = [
  ['¿Cuánto tarda?', 'Cada prenda se produce cuando la pedís. El plazo te lo confirmamos por WhatsApp al cerrar el pedido.'],
  ['¿Cómo pago?', 'Lo coordinamos por WhatsApp una vez que confirmamos tu pedido.'],
  ['¿Hacen envíos?', `Estamos en ${CITY}. Entrega y envíos se arreglan al momento de pedir.`],
  ['¿Y si no sé mi talle?', 'Escribinos y te pasamos las medidas de cada prenda antes de producirla.'],
]

// Acceso interno: 5 toques seguidos sobre el "2R" grande del pie llevan a /proveedores/
let taps = 0, tapTimer
function secretTap() {
  taps += 1
  clearTimeout(tapTimer)
  tapTimer = setTimeout(() => { taps = 0 }, 1500)
  if (taps >= 5) { taps = 0; window.location.href = '/proveedores/' }
}

export default function App() {
  const [cart, setCart] = useState(loadCart)
  const [open, setOpen] = useState(false)
  const [cat, setCat] = useState('todo')

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)) } catch { /* sin storage: sigue andando */ }
  }, [cart])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const now = useNow()
  const estado = estadoPreventa(now)
  const abierta = estado === 'abierta'
  const closedLabel = estado === 'proximamente' ? 'Abre pronto' : 'Preventa cerrada'

  // si quedaron en la bolsa prendas que no son de este drop, se sacan
  useEffect(() => {
    setCart((prev) => prev.filter((i) => DROP_PRODUCTS.some((p) => p.id === i.id)))
  }, [])

  const count = cart.reduce((s, i) => s + i.qty, 0)
  const cats = CATEGORIES.filter((c) => c.id === 'todo' || DROP_PRODUCTS.some((p) => p.category === c.id))
  const visible = useMemo(
    () => DROP_PRODUCTS.filter((p) => cat === 'todo' || p.category === cat),
    [cat]
  )

  const add = (item) => {
    const key = `${item.id}-${item.color}-${item.size}`
    setCart((prev) => {
      const found = prev.find((i) => i.key === key)
      return found
        ? prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...item, key, qty: 1 }]
    })
  }
  const setQty = (key, qty) =>
    setCart((prev) => (qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i))))
  const remove = (key) => setCart((prev) => prev.filter((i) => i.key !== key))

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <nav className="nav">
        <a href="#inicio" className="logo">{BRAND}<small>by {ARTIST}</small></a>
        <div className="nav-links">
          <a href="#drop">Drop</a>
          <a href="#talles">Talles</a>
          <a href="#proceso">Cómo funciona</a>
          <a href="#sonido">{ARTIST}</a>
          <a href={LINKS.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href={LINKS.youtube} target="_blank" rel="noreferrer">YouTube ↗</a>
        </div>
        <button type="button" className="bag" onClick={() => setOpen(true)}>
          Bolsa <b>{count}</b>
        </button>
      </nav>

      <Hero />
      <Marquee items={[ARTIST, 'Hecho a pedido', BRAND, 'Negro', 'Rojo', 'Gris', ARTIST, DROP]} tone="red" />

      <main>
        <section className="drop" id="drop">
          <div className="section-head">
            <h2>{DROP}</h2>
            <PreventaBanner estado={estado} now={now} />
            {cats.length > 2 && <div className="filters" role="group" aria-label="Filtrar por categoría">
              {cats.map((c) => (
                <button key={c.id} type="button" className={`chip ${cat === c.id ? 'on' : ''}`}
                  aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</button>
              ))}
            </div>}
          </div>
          <div className="grid">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} index={DROP_PRODUCTS.indexOf(p)} onAdd={add} abierta={abierta} closedLabel={closedLabel} />
            ))}
          </div>
        </section>

        <section className="phrases" aria-label={`Frases de ${ARTIST}`}>
          {PHRASES.map((f, i) => (
            <blockquote key={f} className={i % 2 ? 'alt' : ''}>
              <p style={{ textWrap: "balance" }}>“{f}”</p>
              <cite>— {ARTIST}</cite>
            </blockquote>
          ))}
        </section>

        <SizeGuide />

        <section className="process" id="proceso">
          <p className="kicker">Sin stock / sin sobrantes</p>
          <h2>Cómo<br />funciona</h2>
          <ol className="steps">
            {STEPS.map(([t, d], i) => (
              <li key={t}>
                <span className="step-n">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <Marquee items={TRACKS} reverse tone="drip" />

        <section className="sound" id="sonido">
          <div className="sound-text">
            <p className="kicker">{ARTIST} / {BRAND}</p>
            <h2><em>{ARTIST}</em></h2>
            <p className="sound-sub">Primero el sonido. Después la ropa.</p>
          </div>
          <div className="sound-side">
            <p>{BRAND} es la ropa de {ARTIST}. Blanco y negro, grano, cadena y capucha: la misma estética de los temas, llevada a lo que te ponés.</p>
            <a className="big-link" href={LINKS.youtube} target="_blank" rel="noreferrer">
              <span>YouTube<small>{HANDLES.youtube}</small></span><span>↗</span>
            </a>
            <a className="big-link" href={LINKS.instagram} target="_blank" rel="noreferrer">
              <span>Instagram<small>{HANDLES.instagram}</small></span><span>↗</span>
            </a>
          </div>
        </section>

        <section className="faq">
          <h2>Dudas</h2>
          <div className="faq-list">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}<span aria-hidden="true">+</span></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-word" aria-hidden="true" onClick={secretTap}>{BRAND}</div>
        <div className="footer-row">
          <span>© {new Date().getFullYear()} {BRAND} by {ARTIST} — {CITY}, Argentina</span>
          <span>{EMAIL}</span>
          <span>
            <a href={LINKS.instagram} target="_blank" rel="noreferrer">Instagram</a>
            {' · '}
            <a href={LINKS.youtube} target="_blank" rel="noreferrer">YouTube</a>
          </span>
        </div>
      </footer>

      <Cart open={open} onClose={() => setOpen(false)} cart={cart} setQty={setQty} remove={remove} abierta={abierta} closedLabel={closedLabel} />
      <Analytics />
    </>
  )
}
