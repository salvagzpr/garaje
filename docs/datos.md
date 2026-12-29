# Datos

Pestañas de la hoja: «Vehículos», «Revisiones», «Avisos», «Seguros», «Compras», «Partes» y «Multas». Las columnas se localizan por su cabecera: se pueden mover, no renombrar. Los nombres internos de cada campo están en `HOJAS`, en `script/Codigo.gs`.

- Fechas `AAAA-MM-DD` o, si no se sabe el día, `AAAA-MM`. Importes con punto decimal.
- **Compras:** estado `En casa, sin poner`, `Puesto` o `Por comprar`. El coste es el total de las unidades, con IVA. El primer enlace `https` de las notas se muestra como botón mientras está por comprar.
- **Lavados:** filas de «Revisiones» con pieza `lavado-fuera`, `lavado-dentro` o `lavado-fondo` (la moto, solo `lavado-fuera`). No renombrar esas piezas. No salen en el historial de revisiones.
- **Lugar de la lluvia:** filas de «Revisiones» con pieza `lugar-lluvia`: el nombre en «Taller o estación», desde cuándo en «Fecha» y `latitud;longitud`, con dos decimales, en «Notas». Privado: nunca en el repositorio.
- **Partes:** tipo (accidente, robo, conflicto, vandalismo, lunas, asistencia u otro), estado y novedades, una por línea con su fecha. Del contrario se anotan solo vehículo y compañía, no su nombre ni sus datos.
- **Multas:** importe, importe con descuento, último día con descuento, puntos y estado.
