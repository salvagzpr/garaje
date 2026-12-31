# Garaje compartido

Desde el 31/12/2026 los cuatro coches de los amigos tienen un repositorio de todos, para que cada uno mejore el suyo y los demás copien lo que les guste.

- **Web:** https://garaje-compartido.github.io/garaje/ · **Código:** https://github.com/garaje-compartido/garaje
- **Organización propia (`garaje-compartido`, plan gratuito), no la cuenta `salvagzpr`:** todas las aplicaciones de `salvagzpr.github.io` comparten el almacenamiento del navegador. El código de otros publicado ahí podría leer los enlaces privados de Finanzas, Garaje, etc. Decisión de Salvador.
- **Acceso:** los amigos entran como colaboradores solo de ese repositorio, con permiso de escritura (Settings, Collaborators and teams). Nada de esta cuenta.
- **Autoría y licencia:** Salvador González, PolyForm Noncommercial 1.0.0, sin uso comercial, a petición suya. Visible en la web, en `README.md`, en `LICENSE.md` y en `CONDICIONES.md`; **dentro de cada aplicación, discreta** por decisión suya: primera línea de los archivos y `LICENCIAS.txt`, desde «Créditos». Los modelos del 406, el 208 y la Berlingo conservan sus autores (CC BY 4.0).
- **Condiciones para participar** (`CONDICIONES.md`): uso no comercial para todos; quien aporta sigue siendo autor y autoriza a Salvador a usarlo también comercialmente. Es una salvaguarda por si algún día se vende; no la ha revisado un abogado.
- **El 406** está en `406/`, con motor y guías, sin ningún dato: guarda en el dispositivo como los demás. El Garaje de Salvador, con su hoja, sigue siendo este repositorio; los cambios no pasan solos de uno a otro.
- **ZIP que los amigos ya habían cambiado:** se suben tal cual. `desempaquetar.py` conserva sus cambios y repone aviso, licencia y paso de datos.
- **Estructura:** una carpeta por coche, independiente. Se generaron con `python3 fuente/entregar.py destino --compartido`; desde entonces evolucionan allí y **no se regeneran desde aquí**: se perdería lo de los amigos.
- **Mejoras:** cada una se apunta en `<coche>/novedades.json`; la página común las reúne y ofrece el texto para que una IA las copie.
- **Publicación:** `.github/workflows/publicar.yml` abre los ZIP subidos a la carpeta de un coche, busca datos personales (si los hay, no publica), publica la web y revisa el código.
- **Datos:** otra dirección, así que la aplicación empieza vacía. `compartido/index.html` (https://salvagzpr.github.io/garaje/compartido/) busca de qué coche hay apuntes en ese navegador y los pasa con un toque, en el propio enlace, tras `#traer=`, que no se envía a ningún servidor. Los recibe `traer()`, al final de cada `app.js`, y pregunta antes de guardar. En iPhone, la aplicación instalada no comparte datos con Safari: ahí, «Guardar copia» y «Recuperar una copia». Prueba: `pruebas/prueba_mudanza.py`. Las direcciones de `salvagzpr.github.io/garaje/` siguen funcionando con la versión del 31/12/2026.
- **Traer algo al 406:** pedir a Claude que copie la mejora desde su carpeta a este repositorio, revisando el código antes: aquí sí hay datos privados.
- No se usó `plantilla-proyecto`: es privada y está pensada para proyectos personales, no para uno público con otras personas.

## Pendiente

- Invitar a los amigos cuando envíen su usuario de GitHub.
- Opcional: regla de protección de `main` (no borrar ni reescribir el historial). GitHub pide confirmarla con el móvil de Salvador.
- El 31/12/2026, a las 15:27, Salvador dijo que todos habían hecho cambios. No estaban en GitHub: hay que recibir sus ZIP o sus direcciones.
- Falta probar una subida hecha por un amigo. La primera, con cuatro ZIP, funcionó en 28 segundos.
