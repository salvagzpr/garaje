# Publicar

1. Pasar las pruebas de `docs/pruebas.md`.
2. Si cambia `script/Codigo.gs`: pegarlo en la hoja (Extensiones, Apps Script), ejecutar `preparar` si hay pestañas nuevas y publicar una versión nueva sobre la misma implementación. Una implementación nueva cambia la dirección y rompe el enlace.
3. Al cambiar un `.js` o un modelo, subir su `?v=` (en `index.html` o en `VEH`, dentro de `escena.js`). Si cambian los archivos fijos, también `C` en `sw.js`.
4. Subir los archivos a `main`. GitHub Pages tarda uno o dos minutos.
5. Abrir la página publicada y comprobar coche y moto.

Al subir por la web, cada carpeta es una confirmación y lanza una publicación. Dejar la raíz para el final y esperar entre subidas: el 30/12/2026, seis seguidas dejaron la última en «Pending» más de diez minutos, y hubo que relanzarla con otra confirmación. Se ve en la pestaña Actions.
