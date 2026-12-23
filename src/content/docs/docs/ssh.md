---
title: SSH
description: Bloques, editor y autocompletado también en tus servidores, sin instalar nada.
---

Cuando ejecutas `ssh` desde Coral, los bloques, el editor y el autocompletado siguen funcionando en el servidor.

## Cómo funciona

Coral envía su integración por la misma conexión y la descomprime en una carpeta temporal del servidor. **No instala nada** de forma permanente ni modifica los archivos de configuración del servidor.

- Funciona con zsh y bash en el servidor.
- El menú de Tab completa con los comandos del servidor, no con los de tu Mac.
- El menú de Tab también ofrece los hosts de tu `~/.ssh/config` al escribir `ssh `.

## Desactivarlo

Si prefieres un `ssh` normal, apaga **También por ssh** en **Ajustes → Editor y terminal**, o pon `ssh_integration = false` en la sección `[terminal]` de la [configuración](/docs/configuracion/).
