# {N}: instrucciones para la IA que edite esta aplicación

Aplicación web instalable para llevar el mantenimiento de un {T}: revisiones, avisos, lavados, ITV, seguro, compras, multas y gastos, con el coche en 3D. HTML, CSS y JavaScript sin compilación, sin dependencias que instalar y sin servidor. Creada por Salvador González y compartida con sus amigos: su dueño puede cambiarla entera, sin fines comerciales.

## Cómo trabajar con su dueño

- Puede no saber programar. Háblele claro, sin jerga, y en su idioma. No le pida que edite código.
- Entregue siempre **la carpeta completa en un ZIP**, con la misma estructura y `index.html` en la raíz, además de `vista.html` (abajo) para que vea el resultado antes de publicar. Si no puede crear archivos, dé cada archivo cambiado entero, con su nombre.
- Si solo tiene parte de los archivos, pida los que falten antes de escribir. No se los invente.
- Cambie lo que se pida y conserve lo demás. Diga qué ha probado y qué no.

## Normas que no se deben romper

1. **No cambie el prefijo `garaje-{K}-` de `localStorage` ni el formato de los apuntes** sin escribir antes una conversión: ahí están los datos del dueño y son la única copia.
2. **No publique datos personales.** Matrícula, seguro y gastos solo viven en el dispositivo. Nunca los escriba en un archivo del proyecto ni incluya las copias `copia-….json`.
3. **En cada entrega, suba el número de `C` en `sw.js`** (`mi-{K}-1`, `mi-{K}-2`…). Si no, el móvil puede seguir enseñando el modelo o las imágenes anteriores. El cambio se ve en la segunda apertura.
4. Si añade, quita o renombra un archivo que la aplicación necesita, póngalo también en `FIJOS`, en `sw.js`: si falta uno, no se actualiza ni funciona sin conexión.
5. Conserve `LICENSE.md`, `LICENCIAS.txt` y, al pie de la página, la autoría de Salvador González y los créditos del modelo 3D.

## Dónde está cada cosa

| Archivo | Qué contiene |
|---|---|
| `coche.js` | **Empiece por aquí.** Todo lo propio de este coche: nombre, ficha, datos técnicos, consejos por pieza, cambios periódicos y, en `ve3d`, colores del modelo y posición inicial de la cámara |
| `index.html` | Estructura y todos los estilos. Los colores de la aplicación son las variables de `:root[data-coche]` |
| `app.js` | Pantallas, formularios, avisos y botones |
| `cuentas.js` | Cálculo de costes y plazos |
| `datos.js` | Guardado, copia y recuperación (`DATOS`) |
| `escena.js` | Escena 3D, materiales (`MAT`), matrícula y animaciones (`ESCENA`) |
| `mugre.js`, `luces.js`, `mando.js`, `lluvia.js` | Suciedad, faros, claxon y lluvia (Open-Meteo, solo si el dueño elige un lugar) |
| `mecanica.js` | Piezas animadas de otro coche; aquí casi no se usa, pero `escena.js` lo necesita |
| `sw.js`, `manifest.json` | Instalación y uso sin conexión |
| `modelos/{M}.glb` | Modelo 3D, comprimido con meshopt |
| `cartel.webp` | Imagen que se ve mientras carga el 3D. Si cambia el color, la cámara inicial o el modelo, hay que rehacerla o quitar `<img id="cartel">` |
| `vendor/three.min.js` | three.js con su lector de modelos. No editar |
| `fuente/` | Lo que no hace falta para usarla: `vista.py` y los programas que generaron el modelo 3D |

El código admite también una moto y otra forma de guardar los datos en una hoja de cálculo. En esta copia no se usan: `LOCAL` es siempre verdadero y `PROPIO` es lo que define `coche.js`.

## Cambios frecuentes

- **Color del coche:** en `coche.js`, `ve3d.col.pintura`: `[color, metalizado, rugosidad, barniz]`, con el color como `0xRRGGBB`.
- **Colores de la aplicación:** variables de `:root[data-coche]` en `index.html`; además, `theme-color` ahí y los dos colores de `manifest.json`. Mantenga un contraste mínimo de 4,5:1.
- **Nombre e icono:** `manifest.json`, `<title>`, `apple-mobile-web-app-title`, `icono-192.png` e `icono-512.png`.
- **Ficha, datos técnicos y consejos:** `coche.js`. No invente plazos de mantenimiento: pida el manual o la fuente.
- **Otra sección:** los apuntes se guardan con `DATOS.<tabla>.pon({id,…})`. Para una tabla nueva, añádala a `T`, en `datos.js`; así entra también en las copias.
- **Forma del coche:** es lo más laborioso. {G}

## Ver y probar

- `python3 fuente/vista.py` crea `vista.html`: la aplicación entera en un solo archivo, que se abre con doble clic. Es solo para mirar: lo que se apunte ahí no pasa a la aplicación publicada. Si acaba publicada con lo demás, no estorba.
- Para probarla como es: `python3 -m http.server` en esta carpeta y abrir `http://localhost:8000`. Abrir `index.html` con doble clic no funciona: el navegador bloquea los módulos y el modelo.
- Antes de entregar: que no haya errores en la consola, que se vea bien a 360 px de ancho, que se pueda guardar un apunte y que siga ahí al recargar, y que «Copia e instalación» guarde y recupere.

## Publicar

Es una carpeta de archivos: sirve cualquier alojamiento web con HTTPS (Netlify, Cloudflare Pages, GitHub Pages…). No hay nada que compilar. Los apuntes van ligados a la dirección: publique siempre en la misma. Si cambia, el dueño debe guardar antes una copia en «Copia e instalación» y recuperarla en la nueva.
