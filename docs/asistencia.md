# Asistencia en carretera

Nota 37, del 02/01/2027: teléfonos de Línea Directa, también para viajar a Francia con el coche.

## Cómo funciona

- Botón «SOS» en la cabecera (coche y moto) y «Asistencia en carretera» en el seguro en vigor. Todo está en `asistencia.js`: funciona sin conexión a internet.
- La compañía se lee del seguro anotado en la hoja privada y se busca en `ASIS`. Con otra compañía sale el campo «Teléfono» de ese seguro. Para añadir una, otra entrada en `ASIS`, con su fuente aquí.
- Si no hay seguro en vigor usa el siguiente o el último, y lo avisa.
- El orden de los dos carteles sale de la zona horaria del móvil, sin pedir la ubicación. Siempre se ven ambos. Portugal, Francia y los demás cuentan como extranjero.
- Matrícula, póliza y titular se leen del dispositivo: no están en el repositorio.

## Teléfonos de Línea Directa (comprobados el 02/01/2027)

| | España | Extranjero | Si no conecta |
|---|---|---|---|
| Coche | 919 180 180 | +800 120 123 80 | +34 919 180 180 |
| Moto | 919 181 181 | +800 120 123 80 | +34 919 181 181 |

- España y +800, coche: https://www.lineadirecta.com/seguros-coche/ayuda/como-solicitar-grua.html
- España y +800, moto: https://www.lineadirecta.com/seguros-moto/preguntas-frecuentes.html
- +34: Bankinter, que los da para asistencia en el extranjero e indica que se pide la matrícula: https://www.bankinter.com/banca/preguntas-frecuentes/seguros/que-debo-hacer-en-caso-de-necesitar-el-servicio-de-asistencia-en-viaje-en-el-extranjero
- No hay un número francés: no se ha encontrado ninguno publicado. El +800 es el internacional.
- Otros que da Línea Directa y no se muestran, para no alargar la lista: +34 918 074 257 (coche, condiciones de 2014 y web en inglés) y +34 918 074 954 (moto, condiciones complementarias).
- **Sin probar:** no se ha llamado a ninguno. Que el +800 pueda fallar con algún operador móvil es una precaución, no un dato comprobado; por eso hay un segundo número.

## Francia

- En autopista solo interviene una empresa autorizada, a la que avisa el concesionario: https://www.justice.fr/fiche/depannage-autoroute-regles-tarifs
- Postes naranja cada 2 km o 112: https://www.autoroutes.sanef.com/fr/assistance/depannage-sur-autoroute
- Guardar la factura: consejo de Allianz Francia. No se afirma que Línea Directa la reembolse: depende de la póliza y hay que preguntarlo.

## Diseño

Dos objetos de carretera: el poste SOS naranja de autopista y el panel azul. Sin movimiento, a propósito: es una pantalla para leer con prisa. La clase `.dos` ya existía con otro uso; aquí se llama `.alt`.

## Amigos

Sus aplicaciones no llevan el botón: `fuente/amigos.py` lo quita al generarlas. Sus páginas no se han vuelto a subir; citan `app.js?v=18` y funcionan igual. Si se quiere para ellos, quitar esa línea y añadir `asistencia.js` a los archivos de los amigos en `sw.js`.
