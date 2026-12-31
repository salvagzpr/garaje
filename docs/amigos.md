# Aplicaciones de los amigos

Notas 30 y 31. Desde el 31/12/2026 son cuatro aplicaciones instalables con todo lo de Garaje (lavados, revisiones, avisos, ITV, seguro, compras, costes), cada una con su coche.

| Coche | Dirección | Modelo |
|---|---|---|
| Peugeot 208 | https://salvagzpr.github.io/garaje/208/ | `p208.glb` |
| Peugeot Expert | https://salvagzpr.github.io/garaje/expert/ | `expert.glb` |
| Citroën Berlingo | https://salvagzpr.github.io/garaje/berlingo/ | `berlingo.glb` |
| Volkswagen Caddy | https://salvagzpr.github.io/garaje/caddy/ | `caddy.glb` |

## Cómo funcionan

- **Datos:** solo en el dispositivo de cada uno (`localStorage`, claves `garaje-<coche>-*`). Ni hoja, ni script, ni servidor. Salvador no los ve. Si borran los datos del navegador, se pierden: «Copia e instalación» guarda y recupera un archivo.
- **Matrícula:** en el enlace de cada uno, tras `#m=`. Esa parte no se envía al servidor. Se guarda en el dispositivo y se borra de la barra. **Nunca se escribe en el repositorio** (decisión de Salvador, 31/12/2026): los enlaces completos los tiene él.
- **iPhone:** la aplicación instalada no comparte datos con Safari; hay que instalar antes de apuntar y volver a escribir la matrícula en la ficha.
- **Código:** el mismo que Garaje. `amigos.js` tiene la configuración (`PROPIO`): textos, colores, puntos, cambios de aceite y datos técnicos. `LOCAL`, en `datos.js`, quita la hoja.
- **Páginas:** `208/`, `expert/`, `berlingo/` y `caddy/` se generan con `python3 fuente/amigos.py` a partir de `index.html`. **Repetirlo tras cambiar `index.html`, los `?v=` o un modelo.** Al cambiar los archivos fijos, subir también el número de `C` para los amigos en `sw.js`.
- Los consejos de cada pieza son generales, sin plazos ni cantidades: la guía de `mecanica.js` es del 406.
- La baca es de quita y pon, con un botón: la Expert la lleva puesta; la Berlingo, quitada.

## Lo comprobado y lo supuesto

- **208:** cinco puertas, espejos y tiradores negros, sin antinieblas: por fotos. Motor sin confirmar.
- **Expert:** gasolina atmosférica, dicho por Salvador. Ficha del 2.0 de 136 CV, el de gasolina de 2004 a 2007; otra fuente da 137-138 CV. Trasera, bola de remolque y baca: por foto. La carga y la bicicleta son inventadas, a petición suya. Desde la segunda versión del 31/12/2026, la silueta sale del plano de cotas de la Citroën Jumpy corta, que comparte carrocería (4.522 × 1.844 × 1.919 mm, batalla 2.824): parabrisas, lunas, molduras y puertas están medidos sobre él. El emblema de la calandra es una figura propia, no el logotipo.
- **Berlingo:** 1.9 D, dos hojas traseras, molduras y tapacubos: por fotos. Ficha del Combi SX.
- **Carga de la Berlingo:** madera y herramientas con el rótulo «PARKSIDE» en letra corriente, a petición de Salvador (`maderas()` en `fuente/carga.mjs`).
- **Caddy:** gris, 2015 y 1.9, dicho por Salvador (31/12/2026). Año y motor no casan: el 1.9 TDI se vendió hasta 2010. Ficha del Caddy Life 1.9 TDI de 105 CV. Carrocería con ventanas y barras de techo, supuesta: faltan fotos.
- Cristales claros en todos los coches, también en el 406 (31/12/2026).
