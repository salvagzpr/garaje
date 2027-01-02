# Funcionamiento

- `index.html`: estructura y estilos. `datos.js`: conexión con la hoja. `escena.js`: escena 3D. `mugre.js`: suciedad y lavado. `lluvia.js`: consulta de lluvia y cálculo de la suciedad. `mecanica.js`: posición y explicación de cada pieza. `cuentas.js`: aceite, filtros, kilómetros y costes (se carga antes que `app.js`). `app.js`: interfaz. `asistencia.js`: botón SOS y teléfonos de asistencia. `sw.js` y `manifest.json`: instalación y uso sin cobertura.
- **Guardado:** primero en el dispositivo y después en la hoja. Sin cobertura queda en cola. Si dos dispositivos cambian la misma ficha, gana el último en enviar.

## Pantalla

- Botones sobre el vehículo: lavado y, solo con una pieza elegida, la flecha para volver a la vista entera.
- `SECC`, en `app.js`, es la lista del menú; cada entrada es el `id` de una sección. `menu()` pone el dato breve de cada una, `irA()` se desplaza y `situa()` muestra la que se está leyendo.
- El menú se abre hacia arriba o hacia abajo, según el sitio que haya.

## Estados de una pieza

- **Rojo:** aviso marcado como urgente, a 30 días o menos, vencido o con los kilómetros cumplidos.
- **Ámbar:** aviso a 120 días o menos, o a menos de 1.000 km.
- **Verde:** revisada en el último año. En «Seguro y papeles», seguro en vigor.
- **Gris:** aviso lejano, o última revisión de hace más de un año.
- Los avisos por kilómetros se comparan con los de la ficha: hay que mantenerlos al día. Una revisión con más kilómetros los actualiza.

## Automatismos

- «Hecho» convierte el aviso en una revisión y, si tiene repetición, crea el siguiente.
- «Ya está puesto» convierte una compra guardada en una revisión y la marca como puesta.
- Una multa pendiente aparece sola en «Lo próximo», con su último día con descuento.
- Al anotar una ITV se cierra el aviso anterior y se crea el siguiente: 12 meses el coche (más de 10 años), 24 la moto, 2 si es desfavorable. Base: Real Decreto 920/2017, según administracion.gob.es. Manda la fecha de la ficha técnica.
- Al mes del último lavado por fuera aparece solo en «Lo próximo», en ámbar. Véase `docs/lavados.md`.
- El vencimiento del último seguro aparece solo en «Lo próximo».
- «Al calendario» abre Google Calendar con el aviso relleno.
- Los avisos de aceite o filtros abren «Anotar cambio» al pulsar «Hecho». Véase `docs/aceite-y-costes.md`.
- El gasto por año suma revisiones y compras. El material va en Compras y la mano de obra en la revisión, para no contarlo dos veces.

## Conexión y recuperación

- El enlace se guarda en el navegador de cada dispositivo. Desinstalar la aplicación no siempre lo borra: en Android depende de lo que se marque al desinstalar.
- Recuperarlo: en un dispositivo conectado, menú «Secciones», «Conexión y datos», «Conectar otro dispositivo». Si no queda ninguno, en la hoja: Extensiones, Apps Script, ejecutar `verEnlace`.
- El código QR se genera en el propio dispositivo (`vendor/qrcode.min.js`): el enlace no se envía a ningún servicio.

## Seguridad

- El script solo alcanza su hoja (`spreadsheets.currentonly`). Sin clave no devuelve ningún dato.
- Quien tenga el enlace personal puede leer y cambiar los datos. Para anularlo, borrar la propiedad CLAVE, ejecutar `preparar` y después `verEnlace`.
- La matrícula del modelo 3D se pinta en el dispositivo con los datos privados: no está en el repositorio.
