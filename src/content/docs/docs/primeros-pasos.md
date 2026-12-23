---
title: Primeros pasos
description: Las partes de la ventana de Coral y lo primero que conviene probar.
---

## La ventana

- **Barra lateral de pestañas** (<kbd>⌘</kbd><kbd>&#92;</kbd> la muestra u oculta). Cada pestaña enseña su nombre, la rama de git y la carpeta, con su atajo <kbd>⌘1</kbd>…<kbd>⌘8</kbd>.
- **Cabecera** con la carpeta actual y la rama de git.
- **Bloques**: cada comando con su salida, su código de salida, su duración y su hora. Ver [Bloques](/docs/bloques/).
- **Editor de comandos** abajo, donde escribes. Ver [Editor y autocompletado](/docs/editor/).
- **Barra de estado** con los atajos útiles en cada momento, la codificación y el tamaño en columnas y filas.

## Cinco cosas para probar

1. Escribe un comando que ya hayas usado: verás el resto en gris. Pulsa <kbd>→</kbd> para aceptarlo.
2. Escribe `git checkout ` y pulsa <kbd>Tab</kbd>: aparecen tus ramas.
3. Pulsa <kbd>Ctrl</kbd><kbd>R</kbd> y busca en tu historial.
4. Divide la ventana con <kbd>⌘D</kbd> y muévete entre paneles con <kbd>⌥⌘</kbd> y las flechas.
5. Abre la paleta con <kbd>⇧⌘P</kbd> y escribe el nombre de cualquier acción.

## Carpetas recientes

Una pestaña nueva te ofrece las últimas carpetas en las que trabajaste. Haz clic en una, o pulsa <kbd>⌃1</kbd>…<kbd>⌃5</kbd>, para ir a ella. La lista desaparece con el primer comando o con <kbd>esc</kbd>, y se desactiva en **Ajustes → Apariencia → Carpetas recientes**.

## Ayuda a mano

- <kbd>⌘/</kbd> muestra los atajos de teclado.
- El clic derecho abre un menú con lo que puedes hacer en ese punto.
- <kbd>⌘,</kbd> abre los [Ajustes](/docs/configuracion/).

## Sesiones

Coral guarda tus ventanas, pestañas, paneles y carpetas al salir y los recupera la próxima vez que la abres.

## Tu shell, sin tocar

La integración con zsh usa su propia carpeta de arranque (`ZDOTDIR`) y carga tu configuración de siempre. Coral nunca edita tu `.zshrc` ni tus otros dotfiles.
