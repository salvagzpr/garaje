# Pruebas

- Script: `node pruebas/prueba_script.js [copia.json]` (hoja simulada).
- Página: `python3 pruebas/prueba.py copia.json carpeta_capturas`. Necesita Playwright y Chrome. Recorre todas las piezas y todos los pasos, y prueba compras, partes, multas, ITV y anchos de 320, 412 y 1.440 px.
- Aceite, filtros y costes: `python3 pruebas/prueba_cuentas.py carpeta_capturas`, con datos inventados que lleva dentro.
- Flecha de volver y menú de secciones: `python3 pruebas/prueba_menu.py carpeta_capturas`, con datos inventados.
- Luces, claxon, avisos de lavado y página que no se aleja: `python3 pruebas/prueba_luces.py carpeta_capturas`.
- Asistencia en carretera: `python3 pruebas/prueba_asistencia.py carpeta_capturas`, con datos inventados (coche, moto, España, Francia, otra compañía, sin seguro, vencido y sin conexión).
- Aplicaciones de los amigos: `python3 pruebas/prueba_amigos.py carpeta_capturas` (matrícula del enlace, datos separados, copia, baca, sin conexión).
- `copia.json` se guarda desde la aplicación («Secciones», «Conexión y datos», «Guardar copia») y no se sube.
- Incluye los lavados: sin datos, tipos independientes, aviso al mes, suciedad, limpieza y animación.
- La copia debe tener un aviso `a-c-aceite` del coche con repetición, y otro de ITV.
- La lluvia se prueba con respuestas simuladas: fuerte, chispeo, mezcla, sin lluvia, sin lugar, sin red, respuesta errónea y cambio de lugar.
