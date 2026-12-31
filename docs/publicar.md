# Publicar

1. Pasar las pruebas de `docs/pruebas.md`.
2. Si cambia `script/Codigo.gs`: pegarlo en la hoja (Extensiones, Apps Script), ejecutar `preparar` si hay pestañas nuevas y publicar una versión nueva sobre la misma implementación. Una implementación nueva cambia la dirección y rompe el enlace.
3. Al cambiar un `.js` o un modelo, subir su `?v=` (en `index.html` o en `VEH`, dentro de `escena.js`). Si cambian los archivos fijos, también `C` en `sw.js`.
   Si cambia un modelo de los amigos: `node fuente/aligera.mjs entrada.glb salida.glb`, `python3 fuente/cartel.py` y subir `CAR` en `fuente/amigos.py`.
   Después, `python3 fuente/amigos.py`: rehace las páginas de los amigos.
4. Subir los archivos a `main`. GitHub Pages tarda uno o dos minutos.
5. Abrir la página publicada y comprobar coche y moto.

Al subir por la web, cada carpeta es una confirmación y lanza una publicación: dejar la raíz para el final. Si la publicación se queda en «Pending» (pestaña Actions), mirar antes https://www.githubstatus.com: el 30/12/2026 fue una incidencia de GitHub Actions, no del repositorio.
