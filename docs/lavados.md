# Lavados y suciedad

## Registro
- Se anota con el botón de la gota, en «Añadir» o en la sección «Lavado». Fecha de hoy por defecto; no admite fechas futuras.
- Coche: `lavado-fuera`, `lavado-dentro` (superficial) y `lavado-fondo`, cada uno con su última fecha. Se pueden anotar varios a la vez. Moto: `lavado-fuera`.
- Se guardan en «Revisiones» (`docs/datos.md`) y se sincronizan como las demás fichas. En una versión antigua de la página se verían en «Otros».
- Aviso: un mes natural después del último lavado por fuera (31 de enero: 28 o 29 de febrero). Lo calcula `avisos()`; no se guarda.

## Suciedad (`mugre.js`)
- `grado(días)`: 0 recién lavado, 0,55 al mes, 1 a los 90 días. Crece deprisa al principio para que se note cada semana.
- Capas: polvo (más en lo horizontal), chorretones, salpicaduras tras las ruedas, barro que sube desde abajo, mosquitos en el morro y, desde unos 35 días, «LÁVAME» en el lado derecho. En el parabrisas del coche queda limpio lo que barren los limpiaparabrisas.
- Se añade a los materiales con `onBeforeCompile`. El ruido y el letrero se dibujan en un lienzo al abrir: no hay imágenes.
- `FUERA` dice qué nodos se ensucian; `MED`, las medidas y dónde va el letrero. Si cambia un modelo, revisarlas.
- Limpieza: espuma, agua de delante atrás y gotas, unos 4 segundos. Con «reducir movimiento», el cambio es inmediato.
- Sin WebGL 2 se ve la foto, sin suciedad; el registro, la tira de días y el aviso funcionan igual.
