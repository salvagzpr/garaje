# Entregar las aplicaciones a los amigos

Desde el 31/12/2026 cada amigo puede seguir la suya por su cuenta, con la IA que prefiera, sin tocar este repositorio.

- `python3 fuente/entregar.py carpeta [coche…]` crea `mi-208.zip`, `mi-expert.zip`, `mi-berlingo.zip` y `mi-caddy.zip` (unos 3 MB). Los ZIP no se guardan aquí: se generan y Salvador los envía.
- Cada paquete es independiente: solo su coche, sin enlaces a este repositorio ni datos personales. Todo lo del coche queda en `coche.js` (sale de `amigos.js` y de `VEH`, en `escena.js`).
- Lleva `LEEME.txt` para la persona y `AGENTS.md` para la IA (`CLAUDE.md` remite a él). Las plantillas están en `fuente/entrega/`.
- `vista.html` es la aplicación en un solo archivo, para verla con doble clic. La crea `fuente/vista.py`, incluido en el paquete.
- Sin `?v=`: para publicar otra versión basta con subir `C` en `sw.js`.
- **Datos:** la versión de cada uno tendrá otra dirección y empieza vacía. Se llevan con «Guardar copia» y «Recuperar una copia».
- Las direcciones de este repositorio siguen funcionando. Si alguno se muda, lo que cambie él no llega aquí, ni al revés.
- **Prueba:** `python3 pruebas/prueba_entrega.py carpeta_zip carpeta_capturas`. Comprueba el paso de datos, el uso sin conexión, una versión nueva encima y `vista.html`. Falta probarlo en un móvil real y publicarlo en Netlify.
- **Licencia:** desde la segunda versión del 31/12/2026, uso no comercial con autoría de Salvador González. Los primeros ZIP de ese día decían «libremente».
- Para trabajar entre todos: `docs/compartido.md`.
- **Descartado:** dar acceso a este repositorio (cualquier cambio tocaría Garaje y las otras tres) y pedirles una copia en GitHub (exige cuenta y arrastra los cinco vehículos).
