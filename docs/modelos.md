# Modelos

Se generan con Node; el resultado se guarda en `modelos/`.

Preparación: `npm i three@0.188.0 three-mesh-bvh delaunator meshoptimizer esbuild @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions` en `fuente/` (no subir `node_modules`).

- `node fuente/coche.mjs original.glb`: carrocería e interior del 406. Parte de un modelo de Sketchfab con licencia CC BY (véase `LICENCIAS.md`); el original no se guarda aquí. Se han quitado motor, suspensión, llantas, escape, techo solar y accesorios, y se han hecho nuevos ruedas, frenos, suspensión, escape y matrículas. Las llantas son genéricas.
- `node fuente/motor.mjs`: vano motor del 2.0 HDi de 90 CV, propio. Didáctico: las posiciones son aproximadas.
- `node fuente/moto.mjs`: X-MAX 300 de 2018, propia. Paneles calcados de una vista lateral, a escala con la batalla de 1.540 mm; la anchura se ha estimado con vistas de tres cuartos.
- `fuente/util.mjs`: funciones comunes. El sombreado de los rincones se calcula por rayos y se guarda en los vértices.
- `python3 fuente/icono.py`: iconos, a partir de los modelos y de las luces de `escena.js`. La pantalla deportiva de la moto existe solo ahí.

## Aprendido

- Las fotos con derechos solo se miran para medir y elegir colores.
- El shell del entorno de Claude no llega a Sketchfab: el modelo se baja con Chrome y una cuenta gratuita.
