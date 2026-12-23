---
title: Bloques
description: Cómo Coral separa cada comando y su salida, y qué puedes hacer con ellos.
---

Cada vez que ejecutas un comando, Coral lo agrupa con su salida en un **bloque**. La barra de la izquierda dice cómo terminó: verde si salió bien y roja si falló.

Cuando un comando falla, el bloque muestra una tarjeta con el código de salida, la duración y la hora (por ejemplo `✕ código 1 · 11 ms · 13:06:47`) y estos botones:

- **Copiar comando**
- **Copiar salida**
- **Repetir**
- **✦ Explicar**, si tienes la [IA](/docs/ia/) activada

## Menú contextual

Haz clic derecho sobre un comando para copiar su salida, copiar el comando, repetirlo o buscar solo en él. Si falló, también puedes pedir que la IA lo explique.

## Moverte entre bloques

| Acción | Atajo |
|---|---|
| Bloque anterior / siguiente | <kbd>⌘↑</kbd> / <kbd>⌘↓</kbd> |
| Ir al último error | <kbd>⇧⌘E</kbd> |
| Copiar la salida del bloque | <kbd>⇧⌘C</kbd> |
| Copiar el comando del bloque | <kbd>⌥⌘C</kbd> |
| Repetir el comando | <kbd>⌥⌘R</kbd> |
| Explicar el último error con IA | <kbd>⌥⌘E</kbd> |
| Principio / final | <kbd>⌘Home</kbd> / <kbd>⌘End</kbd> |
| Página arriba / abajo | <kbd>⇧PgUp</kbd> / <kbd>⇧PgDn</kbd> |

## Buscar

<kbd>⌘F</kbd> busca en la salida. <kbd>↩</kbd> o <kbd>⌘G</kbd> van al resultado siguiente; <kbd>⇧↩</kbd> o <kbd>⇧⌘G</kbd>, al anterior. <kbd>⌥C</kbd> distingue mayúsculas y <kbd>esc</kbd> cierra la búsqueda.

## Programas a pantalla completa

vim, htop, less y otros programas que ocupan toda la pantalla funcionan como siempre, y reciben los clics y la rueda del ratón. Mantén <kbd>⇧</kbd> al hacer clic para seleccionar texto en Coral en lugar de enviar el clic al programa.

:::tip
Los bloques dependen de la integración con el shell (`shell_integration = true` en la [configuración](/docs/configuracion/)), activada por defecto. En tu Mac funciona con zsh; por [SSH](/docs/ssh/), con zsh y bash.
:::
