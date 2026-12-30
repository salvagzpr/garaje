# Luces, ráfaga y claxon

- `luces.js`: dibujo de la luz. `mando.js`: los tres botones y el sonido. Los usan la aplicación (solo el coche) y `amigos.html`.
- En la aplicación hay un único botón, el del faro, que despliega los tres. Así no se llena la pantalla de botones (decisión del 30/12/2026).
- **Luces:** se quedan encendidas; el estudio se oscurece. **Ráfaga** y **claxon:** duran lo que el dedo; un toque corto da un destello o un pitido mínimos. Se sueltan solos si la página se oculta. Al cambiar de vehículo, todo se apaga.
- La luz son destellos, haces y un charco en el suelo que se suman a la imagen, más el brillo de faros y pilotos. No son luces de cálculo: obligarían al móvil a trabajar más en cada píxel.
- Cada vehículo lleva en `VEH`, dentro de `escena.js`, su `luz`: faro (`f`), piloto (`t`) y color (`c`). Sin `luz`, no hay botón. La moto no la tiene porque no se ha pedido.
- **Sonido:** sintetizado con Web Audio, sin archivos. Las notas de `NOTAS` son inventadas y distintas por coche; no son grabaciones.
