---
title: Preguntas frecuentes
description: Precio, requisitos, privacidad y la IA de Coral.
---

## ¿Cuánto cuesta Coral?

Nada. Coral es gratis y no pide cuenta. Si activas la IA, tu proveedor te cobra lo que uses con tu propia clave; con Ollama no pagas nada.

## ¿En qué Mac funciona?

En Mac con Apple Silicon y macOS 13 o posterior. No hay versión para Mac con Intel.

## ¿Por qué macOS avisa al abrirla?

Esta versión todavía no está notarizada por Apple. La guía de [instalación](/docs/instalacion/) explica cómo abrirla la primera vez.

## ¿Necesito la IA?

No. Sin clave, Coral es una terminal completa: bloques, editor, historial, SSH, paneles y temas funcionan igual.

## ¿Cuánto cuesta la IA?

Lo que uses de la API de tu proveedor; con Ollama, nada. Cada respuesta muestra su coste y Coral para al llegar a tu límite mensual, 5 $ por defecto.

## ¿Qué IA puedo usar?

Claude, OpenAI, Gemini, cualquier servidor compatible con OpenAI (OpenRouter, Groq, LM Studio…) u Ollama con modelos en tu Mac. Lo eliges con `provider` en la sección `[ai]`; mira [IA: elige tu proveedor](/docs/ia/).

## ¿Qué envía Coral a la IA?

Tu petición y la carpeta en la que estás; para explicar un error, también el comando y su salida. Los secretos que Coral reconoce se cambian por `[oculto]` antes de enviar, y las carpetas excluidas nunca se envían.

## ¿Dónde se guarda mi clave?

En el Llavero de macOS, con una entrada por proveedor, o en su variable de entorno (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`…) si la defines. Ollama no necesita clave. Coral no la escribe en ningún archivo.

## ¿Coral es de código abierto?

Sí. Es software libre bajo GPL-3.0-only y el código está en [GitHub](https://github.com/handark/coral). Las versiones modificadas deben conservar la atribución en «Acerca de Coral» y usar su propio nombre, icono e identificador; lo explica la [licencia](/docs/licencia/).

## ¿Toca mi .zshrc?

No. La integración con zsh usa su propia carpeta de arranque y carga tu configuración sin editarla.

## ¿Instala algo en mis servidores?

No. Por SSH, Coral se descomprime en una carpeta temporal y no deja nada instalado.

## ¿Puedo usar mis temas de Ghostty o Warp?

Sí. Coral lee `~/.config/ghostty/themes` y `~/.warp/themes`, además de su propia carpeta `~/.config/coral/themes`.
