# 2R — tienda a pedido

Tienda de ropa urbana (React + Vite). Sin backend: el carrito arma el pedido y lo manda por WhatsApp.

## Correr en tu máquina

```bash
npm install
npm run dev
```

## Qué editar

| Archivo | Para qué |
| --- | --- |
| `src/config.js` | Número de WhatsApp, mail, temas, links de YouTube/Instagram, nombre del drop |
| `src/products.js` | Catálogo: prendas, precios, talles, colores |
| `src/Garment.jsx` | Maquetas SVG de las prendas (reemplazables por fotos) |
| `src/styles.css` | Colores y tipografías (variables arriba de todo) |

## Deploy en Vercel

Subí la carpeta a un repo de GitHub, importalo en Vercel y listo: detecta Vite solo
(build `npm run build`, salida `dist`).
