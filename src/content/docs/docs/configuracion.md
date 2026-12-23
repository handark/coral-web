---
title: Configuración
description: La ventana de Ajustes y todas las opciones de config.toml, con sus valores por defecto.
---

Pulsa <kbd>⌘,</kbd> para abrir **Ajustes**. Tiene tres secciones: **Apariencia**, **Editor y terminal** e **IA**. Los cambios se aplican al momento.

## El archivo config.toml

Los ajustes se guardan en `~/.config/coral/config.toml`, que también puedes editar a mano. **Abrir config.toml**, en la ventana de Ajustes o en la paleta (<kbd>⇧⌘P</kbd>), lo abre en una pestaña con tu editor.

- Todas las claves son opcionales: lo que no pongas usa el valor por defecto.
- Coral recarga el archivo al guardarlo. Si tiene un error, te dice en qué línea y sigue con la última configuración válida.

## `[general]`

| Clave | Por defecto | Notas |
|---|---|---|
| `language` | `"auto"` | `"auto"` sigue el idioma del Mac; `"es"` o `"en"` lo fijan |

## `[font]`

| Clave | Por defecto | Notas |
|---|---|---|
| `family` | `"Menlo"` | Coral incluye Symbols Nerd Font para los iconos |
| `size` | `13` | Entre 6 y 72. <kbd>⌘=</kbd> <kbd>⌘-</kbd> <kbd>⌘0</kbd> lo cambian al vuelo |
| `line_height` | `1.3` | Entre 0,8 y 3 |

## `[window]`

| Clave | Por defecto | Notas |
|---|---|---|
| `opacity` | `0.94` | Entre 0,3 y 1 |
| `blur` | `true` | Desenfoca lo que hay detrás |
| `padding` | `12` | Entre 0 y 80 puntos |
| `sidebar` | `true` | La barra lateral de pestañas |
| `recent_folders` | `true` | Las últimas carpetas en cada pestaña nueva |

## `[cursor]`

| Clave | Por defecto | Notas |
|---|---|---|
| `shape` | `"block"` | `"block"`, `"bar"` o `"underline"` |
| `blink` | `false` | |

## `[terminal]`

| Clave | Por defecto | Notas |
|---|---|---|
| `scrollback` | `10000` | Líneas guardadas, hasta 1 000 000 |
| `shell` | `""` | Vacío usa `$SHELL` y, si no hay, `/bin/zsh` |
| `copy_on_select` | `false` | Copiar al seleccionar |
| `option_as_meta` | `false` | Déjalo en `false` con teclado español: necesitas ⌥ para @ # \| [ ] { } \\ ~ |
| `shell_integration` | `true` | Bloques y carpeta actual, con zsh |
| `editor` | `true` | El [editor de comandos](/docs/editor/) |
| `ssh_integration` | `true` | Bloques y editor por [SSH](/docs/ssh/) |

## `[ai]`

| Clave | Por defecto | Notas |
|---|---|---|
| `enabled` | `true` | Sin proveedor configurado no se envía nada |
| `provider` | `"anthropic"` | `anthropic`, `openai`, `gemini`, `openai-compatible` u `ollama` |
| `base_url` | `""` | Vacío: la dirección habitual del proveedor. Necesaria con `openai-compatible` |
| `fast_model` | `""` | Comandos rápidos. Vacío: el habitual del proveedor (Ollama: el primero instalado) |
| `smart_model` | `""` | Explicar errores. Vacío: el habitual del proveedor |
| `monthly_limit_usd` | `5.0` | Límite de gasto al mes |
| `confirm_send` | `true` | Enseña lo que se envía antes de cada pregunta |
| `excluded_dirs` | `[]` | Carpetas en las que Coral no llama a la IA |
| `project_card` | `true` | Tarjeta al entrar en un proyecto |

Más detalles en [IA: elige tu proveedor](/docs/ia/).

## `[theme]`

| Clave | Por defecto | Notas |
|---|---|---|
| `name` | `"Coral Dark"` | El tema fijo |
| `light` | `""` | Con `light` y `dark` a la vez, Coral sigue a macOS |
| `dark` | `""` | |

## Ejemplo completo

```toml
[general]
language = "es"

[font]
family = "JetBrains Mono"
size = 14

[window]
opacity = 1.0
padding = 16

[cursor]
shape = "bar"

[terminal]
scrollback = 50000
copy_on_select = true

[ai]
monthly_limit_usd = 10.0
excluded_dirs = ["~/trabajo/cliente-x"]

[theme]
light = "Coral Light"
dark = "Coral Dark"
```
