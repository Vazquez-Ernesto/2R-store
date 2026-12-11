# Fotos reales de las prendas

Cuando lleguen las muestras, sacá las fotos y dejalas acá.

1. Una foto por color y por lado, cuadrada (1:1), mínimo 1000 × 1000 px, en .jpg.
2. Nombre sugerido: `prenda-color-lado.jpg`, por ejemplo `remera-thug-life-negro-espalda.jpg`.
3. En `src/products.js`, agregale a la prenda el campo `photos`:

```js
photos: {
  negro: { back: 'remera-thug-life-negro-espalda.jpg', front: 'remera-thug-life-negro-frente.jpg' },
},
```

Los colores sin foto siguen mostrando el dibujo con la estampa.
