# Garaje compartido

Desde el 31/12/2026 los cuatro coches de los amigos tienen un repositorio de todos, para que cada uno mejore el suyo y los demás copien lo que les guste.

- **Web:** https://garaje-compartido.github.io/garaje/ · **Código:** https://github.com/garaje-compartido/garaje
- **Organización propia (`garaje-compartido`, plan gratuito), no la cuenta `salvagzpr`:** todas las aplicaciones de `salvagzpr.github.io` comparten el almacenamiento del navegador. El código de otros publicado ahí podría leer los enlaces privados de Finanzas, Garaje, etc. Decisión de Salvador.
- **Acceso:** los amigos entran como colaboradores solo de ese repositorio, con permiso de escritura (Settings, Collaborators and teams). Nada de esta cuenta.
- **Autoría y licencia:** Salvador González, PolyForm Noncommercial 1.0.0, sin uso comercial, a petición suya. Figura en la web, al pie de cada aplicación, en `README.md` y en `LICENSE.md`. Los modelos del 208 y de la Berlingo conservan sus autores (CC BY 4.0).
- **Estructura:** una carpeta por coche, independiente. Se generaron con `python3 fuente/entregar.py destino --compartido`; desde entonces evolucionan allí y **no se regeneran desde aquí**: se perdería lo de los amigos.
- **Mejoras:** cada una se apunta en `<coche>/novedades.json`; la página común las reúne y ofrece el texto para que una IA las copie.
- **Publicación:** `.github/workflows/publicar.yml` abre los ZIP subidos a la carpeta de un coche, busca datos personales (si los hay, no publica), publica la web y revisa el código.
- **Datos:** otra dirección, así que la aplicación empieza vacía. Se llevan con «Guardar copia» y «Recuperar una copia». Las direcciones de `salvagzpr.github.io/garaje/` siguen funcionando con la versión del 31/12/2026.
- **Traer algo al 406:** pedir a Claude que copie la mejora desde su carpeta a este repositorio, revisando el código antes: aquí sí hay datos privados.
- No se usó `plantilla-proyecto`: es privada y está pensada para proyectos personales, no para uno público con otras personas.

## Pendiente

- Invitar a los amigos cuando envíen su usuario de GitHub.
- Opcional: regla de protección de `main` (no borrar ni reescribir el historial). GitHub pide confirmarla con el móvil de Salvador.
- Falta probar una subida hecha por un amigo. La primera, con cuatro ZIP, funcionó en 28 segundos.
