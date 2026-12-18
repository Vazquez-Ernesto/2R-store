// Catálogo. Para sumar una prenda, copiá un objeto y cambiá los datos.
//
// Precios de venta (ARS). Costo de referencia = cotización de Estampame del 10/12, sin IVA:
//   remera con 2 estampas $24.000 · buzo canguro con 2 estampas $35.000 · gorra estampada $8.000-10.000.
//   Remera a $32.000 ya decidido. Buzo y gorra siguen con el precio que tenían: revisalos cuando llegue el total.
//
// type:   'tee' | 'tank' | 'hoodie' | 'cap' | 'beanie' | 'bucket' | 'jogger'  (define el dibujo)
// print:  'logo' | 'big' | 'stripe'                        (define la estampa)
// art:    estampas reales { front, back } (archivos en public/estampas)
// photos: fotos reales por color, { negro: { back: 'remera-thug-life-negro-espalda.jpg', front: '...' } }
// views: vistas propias, ej. [['front','Frente'],['side','Costado']]; si falta, Espalda/Frente cuando hay art.back
//         (archivos en public/fotos). Si hay foto para ese color y vista, se muestra la foto en vez del dibujo.
// drop:   en qué drop sale ('001' se ve ahora; '002' queda guardada para el próximo; 'pausa' = oculta, sin borrar)

export const COLORS = {
  negro: { label: 'Negro', hex: '#0d0d0d' },
  rojo: { label: 'Rojo', hex: '#d0100c' },
  gris: { label: 'Gris', hex: '#8c8c8c' },
}

const ROPA = ['S', 'M', 'L', 'XL', 'XXL']

export const CATEGORIES = [
  { id: 'todo', label: 'Todo' },
  { id: 'remeras', label: 'Remeras' },
  { id: 'hoodies', label: 'Buzos' },
  { id: 'gorras', label: 'Gorras' },
  { id: 'pantalones', label: 'Pantalones' },
  { id: 'mujer', label: 'Mujer' },
]

export const PRODUCTS = [
  { id: 'tee-clasica', drop: '001', art: { front: 'logo', back: 'thug-life' }, name: 'Remera Thug Life', category: 'remeras', type: 'tee', print: 'logo',
    price: 42000, sizes: ROPA, colors: ['negro', 'gris', 'rojo'], note: 'Corte clásico unisex · algodón 30/1 · logo pecho + espalda',
    photos: { negro: { front: 'remera-thug-life-negro-frente.jpg', back: 'remera-thug-life-negro-espalda.jpg' }, gris: { front: 'remera-thug-life-gris-frente.jpg', back: 'remera-thug-life-gris-espalda.jpg' }, rojo: { front: 'remera-thug-life-rojo-frente.jpg', back: 'remera-thug-life-rojo-espalda.jpg' } } },
  { id: 'hoodie-heavy', drop: '001', art: { front: 'logo', back: 'catarsis' }, name: 'Buzo Catarsis', category: 'hoodies', type: 'hoodie', print: 'big',
    price: 65000, sizes: ROPA, colors: ['negro', 'rojo', 'gris'], note: 'Canguro con capucha · logo pecho + espalda',
    photos: { negro: { front: 'buzo-catarsis-negro-frente.jpg', back: 'buzo-catarsis-negro-espalda.jpg' }, gris: { front: 'buzo-catarsis-gris-frente.jpg', back: 'buzo-catarsis-gris-espalda.jpg' }, rojo: { front: 'buzo-catarsis-rojo-frente.jpg', back: 'buzo-catarsis-rojo-espalda.jpg' } } },
  { id: 'musculosa-thug-life', drop: '001', art: { front: 'thug-tank-front', back: 'thug-tank-back' }, name: 'Musculosa Thug Life', category: 'remeras', type: 'tank', print: 'big',
    price: 40000, sizes: ROPA, colors: ['negro'], note: 'Musculosa para el verano · THUG en el pecho y Thug Life en la espalda',
    photos: { negro: { front: 'musculosa-thug-life-negro-frente.jpg', back: 'musculosa-thug-life-negro-espalda.jpg' } } },
  { id: 'tee-bloque', drop: '002', art: { front: 'logo', back: 'inevitable' }, name: 'Remera Inevitable', category: 'remeras', type: 'tee', print: 'big',
    price: 42000, sizes: ROPA, colors: ['rojo', 'negro', 'gris'], note: 'Corte clásico unisex · estampa grande en la espalda' },
  { id: 'gorra', drop: 'pausa', art: { front: 'gorra' }, name: 'Gorra Skermo', category: 'gorras', type: 'cap', print: 'logo',
    price: 22000, sizes: ['Único'], colors: ['negro', 'rojo', 'gris'], note: 'Visera curva · cerrada atrás · carita al frente, SKERMO al costado',
    views: [['front', 'Frente'], ['side', 'Costado']],
    photos: {
      negro: { front: 'gorra-carita-negro-frente.jpg', side: 'gorra-skermo-negro-costado.jpg' },
      gris: { front: 'gorra-carita-gris-frente.jpg', side: 'gorra-skermo-gris-costado.jpg' },
      rojo: { front: 'gorra-carita-rojo-frente.jpg', side: 'gorra-skermo-rojo-costado.jpg' },
    } },
  { id: 'gorra-ninja', drop: '001', art: { front: 'gorra' }, name: 'Gorra Ninja 2R', category: 'gorras', type: 'cap', print: 'logo',
    price: 22000, sizes: ['Único'], colors: ['negro'], note: 'Visera curva · ninja 2R bordado al frente, SKERMO 2R al costado',
    views: [['front', 'Frente'], ['side', 'Costado']],
    photos: { negro: { front: 'gorra-ninja-negro-frente.jpg', side: 'gorra-ninja-negro-costado.jpg' } } },
  { id: 'piluso-ninja', drop: '001', art: { front: 'piluso' }, name: 'Piluso Ninja 2R', category: 'gorras', type: 'bucket', print: 'logo',
    price: 24000, sizes: ['Único'], colors: ['negro'], note: 'Ninja 2R bordado al frente · SKERMO 2R al costado',
    views: [['front', 'Frente'], ['side', 'Costado']],
    photos: { negro: { front: 'piluso-ninja-negro-frente.jpg', side: 'piluso-ninja-negro-costado.jpg' } } },
  { id: 'conjunto-ninja', drop: 'pausa', art: { front: 'logo' }, name: 'Conjunto Ninja 2R', category: 'mujer', type: 'tank', print: 'logo',
    price: 38000, sizes: ['XS', 'S', 'M', 'L'], colors: ['negro', 'gris'], note: 'Conjunto de mujer · musculosa corta de breteles con el ninja 2R + short con ninjas, katanas y 2R',
    views: [['set', 'Conjunto'], ['top', 'Top'], ['short', 'Short']],
    photos: {
      negro: { set: 'conjunto-ninja-negro-conjunto.jpg', top: 'conjunto-ninja-negro-top.jpg', short: 'conjunto-ninja-negro-short.jpg' },
      gris: { set: 'conjunto-ninja-gris-conjunto.jpg', top: 'conjunto-ninja-gris-top.jpg', short: 'conjunto-ninja-gris-short.jpg' },
    } },
  { id: 'jogger', drop: '002', art: { front: 'jogger' }, name: 'Jogger Línea', category: 'pantalones', type: 'jogger', print: 'stripe',
    price: 48000, sizes: ROPA, colors: ['gris', 'negro'], note: 'Frisa · puño elástico' },
  { id: 'hoodie-franja', drop: '002', art: { front: 'logo', back: 'secuencias' }, name: 'Buzo Secuencias', category: 'hoodies', type: 'hoodie', print: 'stripe',
    price: 68000, sizes: ROPA, colors: ['gris', 'negro', 'rojo'], note: 'Canguro con capucha · logo pecho + espalda' },
  { id: 'beanie', drop: '002', art: { front: 'piluso' }, name: 'Beanie', category: 'gorras', type: 'beanie', print: 'logo',
    price: 16000, sizes: ['Único'], colors: ['rojo', 'negro', 'gris'], note: 'Tejido · doblez alto' },
  { id: 'piluso', drop: '002', art: { front: 'piluso' }, name: 'Piluso', category: 'gorras', type: 'bucket', print: 'logo',
    price: 24000, sizes: ['Único'], colors: ['negro', 'gris'], note: 'Gabardina · ala corta' },
  { id: 'cargo', drop: '002', name: 'Cargo Negro', category: 'pantalones', type: 'jogger', print: 'logo',
    price: 55000, sizes: ROPA, colors: ['negro', 'gris'], note: 'Gabardina · corte ancho' },
  // DROP 003: remeras de frase (oculto hasta que se active en config.js)
  { id: 'tee-disparen', drop: '003', art: { front: 'logo', back: 'disparen' }, name: 'Remera Disparen', category: 'remeras', type: 'tee', print: 'big',
    price: 42000, sizes: ROPA, colors: ['negro', 'rojo', 'gris'], note: 'Corte clásico unisex · frase en la espalda' },
  { id: 'tee-escribo', drop: '003', art: { front: 'logo', back: 'escribo' }, name: 'Remera Escribo', category: 'remeras', type: 'tee', print: 'big',
    price: 42000, sizes: ROPA, colors: ['negro', 'gris', 'rojo'], note: 'Corte clásico unisex · frase en la espalda' },
  { id: 'tee-sonido', drop: '003', art: { front: 'logo', back: 'primero-el-sonido' }, name: 'Remera Primero el Sonido', category: 'remeras', type: 'tee', print: 'big',
    price: 42000, sizes: ROPA, colors: ['gris', 'negro', 'rojo'], note: 'Corte clásico unisex · frase en la espalda' },
]

export const formatARS = (n) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n)
