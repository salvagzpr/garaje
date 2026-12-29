# Aceite, filtros y costes

Código: `cuentas.js`. Pedido por Salvador el 29/12/2026 (notas 26 y 27).

## Aceite y filtros
- `CAMBIOS` define qué se sigue en cada vehículo, cómo se reconoce en el texto y el plazo propuesto con su origen.
- **Último cambio:** la «Revisión» más reciente cuyo texto lo menciona. «Filtro nuevo y aceite revisado» cuenta para el filtro, no para el aceite (`cubre`).
- **Próximo:** el aviso abierto que lo menciona. Si no hay, el último cambio más el plazo propuesto, y se dice.
- «Aceite y filtros» incluye el filtro de aire. Si se cambia solo el aceite, el de aire conserva su aviso.
- Anotar un cambio anterior al último solo completa el historial.
- «Guardar solo el plazo» no crea ningún cambio: cuenta desde el último.
- El dibujo muestra el plazo gastado, por fecha o por kilómetros, lo que vaya más avanzado. No mide el estado real.

## Plazos propuestos
| Vehículo | Qué | Plazo | Origen |
|---|---|---|---|
| Coche | Aceite, filtro de aceite y de aire | 12 meses | Aviso que ya tenía Salvador. Manual: 20.000 km o 2 años |
| Coche | Filtro del habitáculo | 12 meses | Ya estaba en la guía; sin fuente del fabricante |
| Coche | Filtro de gasóleo | Ninguno | Falta fuente para su motor |
| Moto | Aceite | 5.000 km | Manual de Yamaha |
| Moto | Filtro de aire | 20.000 km | [Manual X-MAX 300](https://www.manualslib.com/manual/1284367/Yamaha-X-Max-300.html?page=77) |
| Moto | Aceite de transmisión | 10.000 km | [Manual de Malasia](https://www.yamaha-motor.com.my/wp-content/uploads/2019/01/BU8-X-max-EN.pdf), tabla mal legible: confirmar |

## Kilómetros
Con dos lecturas separadas al menos 90 días se calcula un ritmo y se estiman los de hoy; se muestra como aproximado y no se guarda. No cuentan lecturas anteriores a la compra. A los 120 días sin actualizar, el botón se destaca.

## Lo que cuesta
- Suma revisiones, compras puestas o en casa, seguros, ITV e impuestos. Fuera: multas, combustible y lo que está por comprar.
- No cuenta lo anterior a la fecha de compra del vehículo. El seguro va al año en que empieza.
- Un 0 significa «sin coste aparte»: gratis o incluido en otra factura. Vacío significa que falta.
- La media al mes aparece a partir de tres meses.
