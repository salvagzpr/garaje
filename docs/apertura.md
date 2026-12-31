# Primera apertura

Los amigos notaron que tardaba en cargar (31/12/2026). Medido con red de 9 Mb/s y 80 ms, en la Expert: el coche tardaba 3,9 s en verse.

- **Cartel** (`<coche>/cartel.webp`, unos 30 KB): imagen del coche en su postura inicial. Se ve a los 0,4 s y se funde con el modelo. La página calcula su tamaño con la misma cuenta que `ajuste()` en `escena.js`; si cambia una, hay que cambiar la otra.
- **Descargas en paralelo:** el modelo y los módulos se piden desde la cabecera. Antes el modelo esperaba a que arrancara todo (1,6 s).
- **Modelos aligerados** (`fuente/aligera.mjs`): un 25-40 % menos de triángulos y entre un 8 y un 21 % menos de descarga. La chapa no se toca: reducirla la abollaba.
- **Materiales sin parar la página:** `compileAsync` antes de enseñar el modelo.
- **Copia sin conexión, al final:** se guarda cuando el coche ya se ve; antes competía por la red.

Sin WebGL 2 no hay 3D: en las aplicaciones de los amigos se queda el cartel. Antes salía la foto del 406.

GitHub Pages ya comprime los `.glb` y los `.js`: no hace falta comprimirlos aparte.

Las cifras son de un Chrome de ordenador sin tarjeta gráfica: sirven para comparar, no son las de un móvil. Falta medirlo en uno real. Garaje (el 406 y la moto) solo aprovecha las descargas adelantadas de los módulos; no lleva cartel.
