---
title: Instalación
description: Cómo instalar Coral en tu Mac y abrirla la primera vez.
---

## Descargar

Coral se distribuye como una imagen de disco, por ejemplo `Coral-0.2.0.dmg`.

Descarga el `.dmg` de la [última versión de Coral en GitHub](https://github.com/handark/coral/releases/latest).

También puedes construirla desde el [código](https://github.com/handark/coral) con `script/bundle`, que deja `Coral.app` y el `.dmg` en `target/release/`.

1. Abre el `.dmg`.
2. Arrastra **Coral** a la carpeta **Aplicaciones**.
3. Expulsa la imagen de disco.

## Actualizar

1. Cierra Coral.
2. Abre el `.dmg` nuevo y arrastra **Coral** a **Aplicaciones**.
3. Elige **Reemplazar**. Tus ajustes y tu historial se conservan.

macOS puede volver a pedirte permiso para abrirla: sigue los pasos de abajo.

## Abrirla la primera vez

Esta versión de Coral todavía no está notarizada por Apple, así que macOS te avisará al abrirla.

1. Abre Coral desde Aplicaciones. macOS mostrará un aviso; pulsa **Aceptar**.
2. Ve a **Ajustes del Sistema → Privacidad y seguridad**.
3. Baja hasta el mensaje sobre Coral y pulsa **Abrir igualmente**.
4. Confirma con tu contraseña o Touch ID.

En macOS 13 y 14 también puedes hacer clic derecho sobre Coral en Aplicaciones, elegir **Abrir** y confirmar.

Solo hace falta la primera vez con cada versión. Después Coral abre como cualquier otra app.

:::caution
Abre de esta forma solo una copia de Coral que hayas descargado de las [versiones oficiales](https://github.com/handark/coral/releases) o construido tú.
:::

## Requisitos

| | |
|---|---|
| Procesador | Apple Silicon (arm64) |
| Sistema | macOS 13 o posterior |
| Shell | zsh para los bloques y el editor; en tus servidores, zsh o bash |
| Idiomas | Español e inglés |

## Desinstalar

Arrastra **Coral** de Aplicaciones a la Papelera. Si quieres borrar también tus ajustes, elimina `~/.config/coral/` y `~/Library/Application Support/Coral/`.
