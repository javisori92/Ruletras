# Editar los paneles de Ruletras
En GitHub, abre `paneles-ruletras.json` en la raíz y edítalo o reemplázalo entero. No edites `index.html`. Tras publicarse, recarga el juego. En el selector **Origen** puedes comprobarlo con **Solo originales de Ruletras**.

- Mantén `"version": 1`. Los tipos están agrupados bajo `"paneles"`. Conserva las comillas y las comas del JSON.
- En `normal` y la mayoría de los tipos, una ficha es `{"clue":"En el parque","phrase":"PASEAR AL PERRO AL ATARDECER"}`. Copia una ficha del mismo tipo para *Letra Oculta*, *Gran Final* o las pruebas especiales: tienen campos diferentes.
- Para eliminar una ficha, borra su entrada. Si cambias la solución de una final, revisa también `parts` y `lines`; puedes quitar `lines` para dejar que el juego distribuya las palabras.
- Los originales de Pulsador se reutilizan en Triple Velocidad. Si quieres añadir fichas solo para Triple, puedes añadir una lista `"triple"` con el mismo formato.
- Las fichas que no caben, no tienen los campos necesarios o están duplicadas se omiten. Una coincidencia con una ficha de emisión no sustituye la ficha verificada. Si el JSON falta o no es válido, se usan las emisiones. Algunos modos sin fichas de emisión no estarán disponibles sin el catálogo.
- «Mis paneles» y las ediciones que ya hiciste en el catálogo desde el juego se guardan por separado en tu navegador. Una edición local previa de la misma ficha puede seguir mostrándose en ese navegador.
- El HTML descargado y abierto directamente muestra las emisiones: el navegador suele impedir que una página abierta como archivo lea otro archivo de la carpeta. Para probar el JSON desde tu ordenador, sirve ambos desde la misma carpeta mediante un servidor web local o pásame el JSON para validarlo.
