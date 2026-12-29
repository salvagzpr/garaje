# Lavados y suciedad

## Registro
- Se anota con el botón de la gota, en «Añadir» o en la sección «Lavado». Fecha de hoy por defecto; no admite fechas futuras.
- Coche: `lavado-fuera`, `lavado-dentro` (superficial) y `lavado-fondo`, cada uno con su última fecha. Se pueden anotar varios a la vez. Moto: `lavado-fuera`.
- Se guardan en «Revisiones» (`docs/datos.md`) y se sincronizan como las demás fichas. En una versión antigua de la página se verían en «Otros».
- Aviso: un mes natural después del último lavado por fuera (31 de enero: 28 o 29 de febrero). Lo calcula `avisos()`; no se guarda.

## Suciedad (`mugre.js`)
- `grado(días)`, en `lluvia.js`: 0 recién lavado, 0,55 al mes, 1 a los 90 días. Crece deprisa al principio para que se note cada semana. En el coche, la lluvia lo corrige día a día.
- Polvo: película mate y casi uniforme, de grano muy fino, gruesa en capó y techo y más ligera en los costados. Sin manchas grandes ni gotas marrones en lo alto: parecen un líquido derramado. Referencia: foto de un coche real cubierto de polvo que envió Salvador (no se sube).
- Encima: regueros en los costados (`regueros()`: dibujados uno a uno, con principio y fin, sinuosos, a rachas e inclinados hacia atrás por el aire; nunca un ruido estirado en vertical, que parece un código de barras), suciedad difuminada en los bajos, salpicado menudo tras las ruedas y mosquitos en el morro. En el parabrisas del coche queda limpio lo que barren los limpiaparabrisas.
- «LÁVAME GUARRO» (`guarro()`): en la luna trasera del coche, a dedo alzado y con una cara: cada trazo lleva temblor, torcedura y presión variable, siempre iguales porque salen de una semilla fija. Aparece cuando `aspecto().l` es cierto: un mes natural sin lavar y suciedad de 0,5 o más, así que la lluvia fuerte lo borra y la moderada puede borrarlo. Al abrir, el recorrido automático empieza por ahí. `luna`, en `mecanica.js`, es solo una vista de cerca, no una pieza del registro. Es el único letrero: Salvador pidió quitar el del costado (29/12/2026).
- Se añade a los materiales con `onBeforeCompile`. El ruido y el letrero se dibujan en un lienzo al abrir: no hay imágenes.
- `FUERA` dice qué nodos se ensucian; `MED`, las medidas. Si cambia un modelo, revisarlas.
- Limpieza: espuma, agua de delante atrás y gotas, unos 4 segundos. Con «reducir movimiento», el cambio es inmediato.
- Sin WebGL 2 se ve la foto, sin suciedad; el registro, la tira de días y el aviso funcionan igual.

## Lluvia (`lluvia.js`)
Solo en el coche y solo por fuera. No es un lavado: no cambia la fecha ni el aviso.

- **Datos:** Open-Meteo, gratis y sin clave para uso no comercial. Se pide `rain` y `showers` por horas (la nieve no cuenta) de los últimos 90 días como mucho, y se suma por día local. Solo lo ya caído, nunca la previsión.
- Son estimaciones de modelos en una cuadrícula, no de un pluviómetro: un chubasco muy local puede faltar o caer en otro sitio.
- Se consulta como mucho cada 3 horas, tras un fallo no antes de 15 minutos, y se guarda en `garaje-lluvia`. Sin red vale lo último, si el lugar es el mismo. Nunca retrasa la pantalla.
- **Lugar:** lo elige Salvador (buscador de Open-Meteo, con datos de GeoNames, o ubicación del móvil si pulsa). Se guarda con fecha: cada día usa el lugar de entonces, y los anteriores al primero usan el primero. Salen del dispositivo el texto buscado y las coordenadas con dos decimales.
- Si Garaje se vendiera, haría falta el plan de pago de Open-Meteo.
- **Atribución obligatoria** (CC BY 4.0): enlace a open-meteo.com junto a los datos e indicar los cambios («sumados por día»). No quitarlo.

### Umbrales, revisables (`UMBRAL`)

| Día | Condición | Efecto (`EFECTO`) |
|---|---|---|
| Nada | menos de 0,2 mm | Sin cambio |
| Chispeo | menos de 2,5 mm y menos de 2 mm en cada hora | Algo más sucio y marcas de arena |
| Moderada | lo intermedio | Quita un tercio de lo de arriba y un 10 % de los bajos |
| Fuerte | 15 mm en el día, o 7 mm en una hora | Quita tres cuartos de lo de arriba y un 28 % de los bajos; borra las marcas |

- Los 2 mm/h son el límite de lluvia débil en la escala de AEMET, y «fuerte» empieza en 15 mm/h, según fuentes secundarias: el manual de AEMET no se pudo abrir.
- No se usan 15 mm/h porque Open-Meteo da la media de una hora en una cuadrícula, que rebaja los picos. Comprobado el 27/12/2026 en cinco ciudades y 92 días: solo 2 días llegaron a 15 mm/h y 7 a 7 mm/h. Con 15 mm en el día salen entre 1 y 7 días por ciudad.
- Los porcentajes son un criterio visual, no una medida.
- La lluvia del día del lavado no cuenta: no se sabe si cayó antes o después.
