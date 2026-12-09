// Catálogo. Para sumar una prenda, copiá un objeto y cambiá los datos.
// ⚠️ Los precios son de EJEMPLO: ajustalos según lo que te cobre el taller.
//
// type:  'tee' | 'hoodie' | 'cap' | 'beanie' | 'bucket' | 'jogger'  (define el dibujo)
// print: 'logo' | 'big' | 'stripe'                        (define la estampa)
// art:   estampas reales { front, back } (archivos en public/estampas)
// drop:  en qué drop sale ('001' se ve ahora; '002' queda guardada para el próximo)

export const COLORS = {
  negro: { label: 'Negro', hex: '#0d0d0d' },
  rojo: { label: 'Rojo', hex: '#d0100c' },
  gris: { label: 'Gris', hex: '#8c8c8c' },
}

const ROPA = ['S', 'M', 'L', 'XL', 'XXL']

export const CATEGORIES = [
  { id: 'todo', label: 'Todo' },
  { id: 'remeras', label: 'Remeras' },
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'gorras', label: 'Gorras' },
  { id: 'pantalones', label: 'Pantalones' },
]

export const PRODUCTS = [
  { id: 'tee-clasica', drop: '001', art: { front: 'logo', back: 'thug-life' }, name: 'Remera Thug Life', category: 'remeras', type: 'tee', print: 'logo',
    price: 28000, sizes: ROPA, colors: ['negro', 'gris', 'rojo'], note: 'Oversize · algodón pesado' },
  { id: 'hoodie-heavy', drop: '001', art: { front: 'logo', back: 'catarsis' }, name: 'Hoodie Catarsis', category: 'hoodies', type: 'hoodie', print: 'big',
    price: 65000, sizes: ROPA, colors: ['negro', 'rojo', 'gris'], note: 'Frisa · capucha doble' },
  { id: 'tee-bloque', drop: '002', art: { front: 'logo', back: 'inevitable' }, name: 'Remera Inevitable', category: 'remeras', type: 'tee', print: 'big',
    price: 30000, sizes: ROPA, colors: ['rojo', 'negro', 'gris'], note: 'Oversize · estampa XL' },
  { id: 'gorra', drop: '002', art: { front: 'gorra' }, name: 'Gorra Bordada', category: 'gorras', type: 'cap', print: 'logo',
    price: 22000, sizes: ['Único'], colors: ['negro', 'rojo', 'gris'], note: 'Visera curva · bordado' },
  { id: 'jogger', drop: '002', art: { front: 'jogger' }, name: 'Jogger Línea', category: 'pantalones', type: 'jogger', print: 'stripe',
    price: 48000, sizes: ROPA, colors: ['gris', 'negro'], note: 'Frisa · puño elástico' },
  { id: 'hoodie-franja', drop: '002', art: { front: 'logo', back: 'secuencias' }, name: 'Hoodie Secuencias', category: 'hoodies', type: 'hoodie', print: 'stripe',
    price: 68000, sizes: ROPA, colors: ['gris', 'negro', 'rojo'], note: 'Frisa · corte boxy' },
  { id: 'beanie', drop: '002', art: { front: 'piluso' }, name: 'Beanie', category: 'gorras', type: 'beanie', print: 'logo',
    price: 16000, sizes: ['Único'], colors: ['rojo', 'negro', 'gris'], note: 'Tejido · doblez alto' },
  { id: 'piluso', drop: '001', art: { front: 'piluso' }, name: 'Piluso', category: 'gorras', type: 'bucket', print: 'logo',
    price: 24000, sizes: ['Único'], colors: ['negro', 'gris'], note: 'Gabardina · ala corta' },
  { id: 'cargo', drop: '002', name: 'Cargo Negro', category: 'pantalones', type: 'jogger', print: 'logo',
    price: 55000, sizes: ROPA, colors: ['negro', 'gris'], note: 'Gabardina · corte ancho' },
  // DROP 003: remeras de frase (oculto hasta que se active en config.js)
  { id: 'tee-disparen', drop: '003', art: { front: 'logo', back: 'disparen' }, name: 'Remera Disparen', category: 'remeras', type: 'tee', print: 'big',
    price: 28000, sizes: ROPA, colors: ['negro', 'rojo', 'gris'], note: 'Oversize · frase en la espalda' },
  { id: 'tee-escribo', drop: '003', art: { front: 'logo', back: 'escribo' }, name: 'Remera Escribo', category: 'remeras', type: 'tee', print: 'big',
    price: 28000, sizes: ROPA, colors: ['negro', 'gris', 'rojo'], note: 'Oversize · frase en la espalda' },
  { id: 'tee-sonido', drop: '003', art: { front: 'logo', back: 'primero-el-sonido' }, name: 'Remera Primero el Sonido', category: 'remeras', type: 'tee', print: 'big',
    price: 28000, sizes: ROPA, colors: ['gris', 'negro', 'rojo'], note: 'Oversize · frase en la espalda' },
]

export const formatARS = (n) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n)
