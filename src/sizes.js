// Guía de talles 2R: medidas en cm, con la prenda apoyada plana.
// Son de referencia: Estampame trabaja corte clásico (no oversize). Cuando pasen su tabla en cm, se cambian acá.
export const SIZE_GUIDE = {
  tee: {
    title: 'Remeras',
    cols: ['Ancho de pecho', 'Largo', 'Manga'],
    rows: { S: [54, 70, 22], M: [57, 72, 23], L: [60, 74, 24], XL: [63, 76, 25], XXL: [66, 78, 26] },
  },
  tank: {
    title: 'Musculosas',
    cols: ['Ancho de pecho', 'Largo'],
    rows: { S: [50, 68], M: [53, 70], L: [56, 72], XL: [59, 74], XXL: [62, 76] },
  },
  hoodie: {
    title: 'Buzos / hoodies',
    cols: ['Ancho de pecho', 'Largo', 'Manga'],
    rows: { S: [58, 68, 58], M: [61, 70, 59], L: [64, 72, 60], XL: [67, 74, 61], XXL: [70, 76, 62] },
  },
  jogger: {
    title: 'Joggers / pantalones',
    cols: ['Cintura en plano', 'Largo', 'Tiro'],
    rows: { S: [34, 98, 28], M: [36, 100, 29], L: [38, 102, 30], XL: [40, 104, 31], XXL: [42, 106, 32] },
  },
}

// Accesorios de talle único: contorno de cabeza que les va bien
export const ONE_SIZE = {
  bucket: 'Contorno de cabeza 57–59 cm · ala 5 cm',
  cap: 'Regulable atrás: 55–61 cm',
  beanie: 'Elastizado: 54–60 cm',
}

export const HOW_TO = [
  ['Ancho de pecho', 'De axila a axila, con la prenda apoyada plana.'],
  ['Largo', 'Desde el punto más alto del hombro hasta el borde de abajo.'],
  ['Manga', 'Desde la costura del hombro hasta el puño.'],
  ['Cintura en plano', 'De lado a lado del elástico, sin estirar. Multiplicado por 2 da el contorno.'],
]

export const SIZE_TIP = 'Agarrá una prenda tuya que te quede como te gusta, apoyala plana y medila: elegí el talle con el número más parecido. Medidas con ±2 cm de tolerancia.'
