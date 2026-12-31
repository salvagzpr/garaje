# Modelos

Se generan con Node; el resultado se guarda en `modelos/`.

Preparación: `npm i three@0.188.0 three-mesh-bvh delaunator meshoptimizer esbuild @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions` en `fuente/` (no subir `node_modules`).

- `node fuente/coche.mjs original.glb`: carrocería e interior del 406. Parte de un modelo de Sketchfab con licencia CC BY (véase `LICENCIAS.md`); el original no se guarda aquí. Se han quitado motor, suspensión, llantas, escape, techo solar y accesorios, y se han hecho nuevos ruedas, frenos, suspensión, escape y matrículas. Las llantas son genéricas.
- `node fuente/motor.mjs`: vano motor del 2.0 HDi de 90 CV, propio. Didáctico: las posiciones son aproximadas.
- `node fuente/moto.mjs`: X-MAX 300 de 2018, propia. Paneles calcados de una vista lateral, a escala con la batalla de 1.540 mm; la anchura se ha estimado con vistas de tres cuartos.
- `node fuente/expert.mjs`: Peugeot Expert Combi de 2005, propia. La carrocería es una sola superficie por secciones; cristales, faros, paragolpes y pasos de rueda se recortan en ella.
- `node fuente/caddy.mjs`: Volkswagen Caddy con el frontal de 2010 a 2015, propia. Mismo método que la primera Expert; proporciones de su ficha, sin fotos del coche real.
- `node fuente/p208.mjs scene.gltf`: 208 Active de cinco puertas. Parte de un modelo de tres puertas (CC BY): se tapa la junta de origen con `puente()`, se añaden puerta trasera, montante y tiradores, y se quitan motor, mecánica, interior y distintivos GTi.
- `node fuente/berlingo.mjs scene.gltf`: Berlingo de 2001. Parte de una Peugeot Partner de 2004 (CC BY), con la misma carrocería; el frontal anterior a 2002 es propio.
- `fuente/carga.mjs`: lo que lleva detrás la Expert (`carga`, con la bicicleta) y la Berlingo (`maderas`).
- Al dar forma a una carrocería, medir primero sobre un plano de cotas: la primera Expert se hizo a ojo desde fotos y tenía el parabrisas 28 cm atrás y el techo 10 cm más ancho por lado.
- Si aparece una grieta a lo largo de la chapa, suelen ser caras del revés, no un hueco: ver el centro de orientación en `expert.mjs`.
- No simplificar el techo de la Berlingo: se abolla.
- `fuente/kit.mjs`: recortes, piezas proyectadas sobre la chapa, faros, ruedas e interior de esos tres.
- `fuente/util.mjs`: funciones comunes. El sombreado de los rincones se calcula por rayos y se guarda en los vértices.
- `python3 fuente/icono.py`: iconos, a partir de los modelos y de las luces de `escena.js`. La pantalla deportiva de la moto existe solo ahí.

## Aprendido

- Los remates pequeños no deben hacer sombra (`SIN`): manchan la chapa en dientes de sierra, porque el sombreado se guarda por vértice.
- Las fotos con derechos solo se miran para medir y elegir colores.
- El shell del entorno de Claude no llega a Sketchfab: el modelo se baja con Chrome y una cuenta gratuita.
