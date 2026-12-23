---
title: Editor y autocompletado
description: Sugerencias desde el historial, menú con Tab y marcas de error mientras escribes.
---

Mientras el shell espera un comando, escribes en el editor de Coral: un campo de texto con deshacer, selección con el ratón y colores para cada parte del comando.

## Sugerencias en gris

Coral propone el resto del comando a partir de lo que ya ejecutaste en esa carpeta.

- <kbd>→</kbd> o <kbd>End</kbd> acepta la sugerencia entera.
- <kbd>⌥→</kbd> acepta solo la siguiente palabra.
- <kbd>↑</kbd> y <kbd>↓</kbd> recorren el historial.

Si la IA está apagada, Coral también puede proponer el siguiente comando a partir de tu historial, sin enviar nada fuera.

## Menú con Tab

<kbd>Tab</kbd> abre un menú con lo que encaja donde está el cursor:

- comandos y subcomandos habituales
- archivos y carpetas
- ramas y etiquetas de git
- scripts de `package.json`
- objetivos de `Makefile`
- servicios de `docker compose`
- hosts de SSH

<kbd>Tab</kbd> o <kbd>↑</kbd><kbd>↓</kbd> para elegir, <kbd>↩</kbd> o <kbd>→</kbd> para aceptar y <kbd>esc</kbd> para cerrar.

## Errores antes de ejecutar

El editor colorea comandos, opciones, cadenas, variables y redirecciones. Marca en rojo un comando que no existe o unas comillas sin cerrar, para que lo veas antes de pulsar <kbd>↩</kbd>, y explica debajo qué falla.

Si el comando parece mal escrito, Coral propone el correcto: <kbd>⌥⇥</kbd> lo cambia.

## Varias líneas

Si el comando está incompleto (unas comillas abiertas, una tubería al final), <kbd>↩</kbd> añade una línea en lugar de ejecutarlo. Con <kbd>⇧↩</kbd> la añades cuando quieras.

## Desactivarlo

Apaga **Editor de Coral** en **Ajustes → Editor y terminal** (o pon `editor = false` en la sección `[terminal]` de la [configuración](/docs/configuracion/)) para escribir directamente en el shell.

:::note
En tu Mac, el editor funciona con zsh. Por [SSH](/docs/ssh/), con zsh y bash.
:::
