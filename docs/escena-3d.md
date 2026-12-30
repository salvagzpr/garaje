# Escena 3D

- `escena.js` usa three.js, empaquetado en `vendor/three.min.js` solo con lo necesario (`fuente/three.mjs`).
- Cada modelo es un archivo `.glb` con nodos por pieza (`aceite`, `tapa`, `correa`…) y materiales por nombre. Los materiales de verdad se definen en `MAT`, en `escena.js`: ahí se cambian el celeste (`pintura`) y el azul (`azul`).
- `mecanica.js` dice, para cada pieza, el punto (`a`), la cámara (`c`: giro, altura, distancia), qué se abre (`abre`) y qué se ilumina (`n`).
  - `capo`, `asiento`: giran sobre su bisagra. `fantasma`: vuelve transparente la carrocería.
  - `q-nodo`: aparta y difumina ese nodo según `quita`. Con un cuarto valor `1`, lo aparta sin difuminarlo.
- Ejes en metros: x hacia la izquierda del vehículo, y hacia arriba, z hacia delante.
- La cámara respira y gira despacio. Se detiene la animación cuando la página no se ve o con «reducir movimiento».
- Si el dispositivo va lento, baja la resolución de dibujo.
- **Toques:** el primer dedo siempre empieza de cero (`suelta()`), y también al abrir una ventana u ocultar la página. Si se perdiera el final de un toque, el siguiente parecería un pellizco y la cámara se alejaría sin poder volver.
- Sin WebGL 2 se muestra una foto y el resto funciona igual.
- La sombra solo se recalcula cuando algo se abre o cambia: es lo que más cuesta dibujar. Medido en un portátil con gráfica Intel UHD antes de este cambio: unos 20 ms por fotograma.
- Chrome frena a 1 fotograma por segundo las ventanas tapadas: no usar esa cifra como medida.
