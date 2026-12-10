# ASUNTOS MENORES — Criterios guardados

## Notas de la redacción

Preferencia aprobada por el autor el 10 de diciembre de 2026.
Aplicar este estilo a las notas de la redacción de los próximos artículos cuando
haya una aclaración editorial. No añadir una nota por sistema.

- El artículo conserva su último párrafo como cierre narrativo. Colocar después
  la nota como un bloque editorial independiente, sin intercalarla en el relato.
- Usar el rótulo «✳ NOTA DE LA REDACCIÓN».
- Fondo transparente, sin recuadro, sin sombra y sin una línea a todo el ancho.
- Separación con aire y una línea corta naranja encima del texto de la nota.
- Asterisco naranja destacado a la izquierda; rótulo y texto alineados en una
  columna a su derecha.
- Rótulo pequeño en mayúsculas y monoespaciado. Texto en Georgia, de menor tamaño
  que el cuerpo, con interlineado cómodo.
- Los títulos de películas u obras van en cursiva.
- Conservar el contenido aprobado de cada nota. No reutilizar la aclaración de
  Nueve reinas ni la fecha relativa del asunto 001 en otros artículos.
- Si una llamada lleva asterisco en el cuerpo del artículo, colocarlo antes del
  punto, tal como se aprobó para el asunto 001.
- Comprobar el resultado en ordenador y móvil. La nota debe leerse claramente
  como una intervención de la redacción posterior al cierre.

### Implementación vigente

La referencia visual aprobada es la nota final del asunto 001:
asunto-001-faltan-putas-o-financieros.html.

Reutilizar el componente existente en lugar de crear una variante por artículo:
- Datos: articleDetails[key].editorialNote en script.js.
- Campos: heading, before, work y after; work se muestra en cursiva.
- Estructura: aside.editorial-note, con encabezado y párrafo.
- Estilos: bloque «Nota editorial con tratamiento de nota al pie» de lectura.css.
- No usar authorNoteAfterParagraph para estas notas finales de la redacción.
- Evitar que los estilos globales de aside les añadan fondo, borde o sombra.
- Conservar las variables de color del blog y su diseño general.

En ordenador: margen superior de 58 px; sangría de 42 px; línea de 48 × 2 px;
asterisco de 30 px; rótulo de 11 px; texto de 16 px con interlineado 1.75 y ancho
máximo de 520 px.

En móvil, hasta 760 px: margen superior de 44 px; sangría de 32 px; línea de
38 × 2 px; asterisco de 25 px; rótulo de 10 px; texto de 15 px con interlineado
1.7.

Cuando se modifique lectura.css, actualizar su versión en los enlaces de las
páginas que lo cargan para evitar que quede visible una versión antigua.
