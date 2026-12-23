---
title: Temas
description: Los temas de Coral, el selector con vista previa y cómo añadir los tuyos.
---

## Temas de serie

- **Coral Dark**, el tema por defecto.
- **Coral Light**.

Cada uno tiene una versión de contraste alto que se usa sola cuando activas **Aumentar contraste** en los ajustes de accesibilidad de macOS.

## Elegir tema

Pulsa <kbd>⌘⌥T</kbd> para abrir el selector. Al moverte por la lista, la ventana cambia en vivo; <kbd>↩</kbd> lo guarda y <kbd>esc</kbd> vuelve al que tenías. La elección se escribe en la sección `[theme]` de la configuración.

## Claro de día, oscuro de noche

En la [configuración](/docs/configuracion/), pon un tema claro y otro oscuro y Coral seguirá el modo de macOS:

```toml
[theme]
light = "Coral Light"
dark = "Coral Dark"
```

## Tus propios temas

Coral lee temas de estas carpetas:

- `~/.config/coral/themes`
- `~/.config/ghostty/themes`
- `~/.warp/themes`
- los temas incluidos en Ghostty, si tienes Ghostty instalado en Aplicaciones

Si ya usas temas de Ghostty o Warp, aparecerán en el selector sin hacer nada más.
