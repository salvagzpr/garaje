# Imágenes de la primera versión

Desde la segunda versión solo se usan `img/406-delante.webp` y `img/xmax.webp`, como reserva cuando no hay WebGL 2.

1. Foto libre de Wikimedia Commons (véase `LICENCIAS.md`).
2. Recorte del fondo con el modelo IS-Net (rembg).
3. Retoque con OpenCV en el espacio Lab: color de la pintura, cristales, matrícula en blanco y adhesivos ajenos eliminados. En la moto, amarillo a azul y resolución duplicada con ESRGAN.
4. Relieve. Coche: dos caras que se unen en la esquina más cercana, con el techo retrasado. Moto: volumen según la distancia al contorno. Descartado el relieve estimado por MiDaS: deformaba la rueda trasera y los paragolpes al girar.

El azul de la moto y el celeste del coche son aproximados.

Para usar fotos propias: mismo encuadre, vehículo entero y buena luz. Hay que repetir los pasos, guardar `img/nombre.webp` (con transparencia, unos 2.500 px de ancho) y `img/nombre-z.webp` (512 px), y ajustar las posiciones en `VE`.
