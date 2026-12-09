// ─────────────────────────────────────────────────────────────
//  CONFIGURACIÓN DE LA TIENDA — editá este archivo y listo.
// ─────────────────────────────────────────────────────────────

export const BRAND = '2R'

// Tu número de WhatsApp en formato internacional, sin "+" ni espacios.
// Argentina celular: 54 + 9 + código de área + número  (3704824222 -> 5493704824222)
export const WHATSAPP_NUMBER = '5493704824222'

export const ARTIST = 'Skermo'
export const EMAIL = 'skermooficial28@gmail.com'

// Temas que aparecen en la cinta animada
export const TRACKS = ['Thug Life', 'Si van a matarme', 'Catarsis', 'Inevitable', 'Secuencias Inesperadas', 'Beef']

export const LINKS = {
  youtube: 'https://www.youtube.com/@Skermooficial',
  instagram: 'https://www.instagram.com/skermo2r/',
}

// Cómo se muestran tus cuentas
export const HANDLES = { youtube: '@Skermooficial', instagram: '@skermo2r' }

// Frases que aparecen en grande en la página
export const PHRASES = ['Si van a matarme, que disparen', 'Thug Life For Life']

export const CITY = 'CABA'

// ─── DROP Y PREVENTA ─────────────────────────────────────────
// Qué drop se muestra en la tienda (las prendas tienen drop: '001', '002'...).
export const DROP_ACTIVO = '001'
export const DROP = `DROP ${DROP_ACTIVO}`

// Preventa. Fechas en formato 'AAAA-MM-DDTHH:MM' hora de Argentina; null = sin fecha.
//  - apertura: antes de esta fecha la tienda muestra "Abre en..." y no toma pedidos.
//  - cierre:   aparece la cuenta regresiva; después de esta fecha no toma más pedidos.
//  - entrega:  texto libre que se muestra y va en el mensaje de WhatsApp (o null).
export const PREVENTA = {
  apertura: '2027-01-04T20:00',
  cierre: '2027-01-17T23:59',
  entrega: 'Entregas desde el 1 de febrero',
}
