---
title: Preguntas frecuentes
description: Precio, requisitos, privacidad y la IA de Coral.
---

## ¿Cuánto cuesta Coral?

Nada. Coral es gratis y no pide cuenta. Si activas la IA, tu proveedor te cobra lo que uses con tu propia clave; con Ollama no pagas nada.

## ¿En qué Mac funciona?

En Mac con Apple Silicon y macOS 13 o posterior. No hay versión para Mac con Intel.

## ¿En qué idiomas está?

En español y en inglés. Coral sigue el idioma de tu Mac; para cambiarlo, abre **Ajustes → Apariencia → Idioma**.

## ¿Funciona con bash o fish?

En tu Mac, los bloques y el editor necesitan zsh, la shell de macOS. Con otra shell, Coral funciona como una terminal normal. En tus servidores, por SSH, vale también bash.

## ¿Por qué macOS avisa al abrirla?

Esta versión todavía no está notarizada por Apple. La guía de [instalación](/docs/instalacion/) explica cómo abrirla la primera vez.

## ¿Necesito la IA?

No. Sin clave, Coral es una terminal completa: bloques, editor, historial, SSH, paneles y temas funcionan igual.

## ¿Cuánto cuesta la IA?

Lo que uses de la API de tu proveedor; con Ollama, nada. Cada respuesta muestra su coste y Coral para al llegar a tu límite mensual, 5 $ por defecto.

## ¿Qué IA puedo usar?

Claude, OpenAI, Gemini, cualquier servidor compatible con OpenAI (OpenRouter, Groq, LM Studio…) u Ollama con modelos en tu Mac. Lo eliges en **Ajustes → IA**; mira [IA: elige tu proveedor](/docs/ia/).

## ¿Qué envía Coral a la IA?

Tu petición, la carpeta en la que estás, el tipo de proyecto y hasta 8 comandos recientes de ese panel. Para explicar un error, también el comando y las últimas 80 líneas de su salida, como máximo. Coral te enseña el texto exacto antes de enviarlo y cambia por `[oculto]` los secretos que reconoce. Lo tienes al detalle en [Qué se envía](/docs/ia/#qué-se-envía).

## ¿Dónde se guarda mi clave?

La pegas en **Ajustes → IA** y se guarda en el Llavero de macOS, con una entrada por proveedor. También puedes usar su variable de entorno (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`…). Ollama no necesita clave. Coral no la escribe en ningún archivo.

## ¿Coral es de código abierto?

Sí. Es software libre bajo GPL-3.0-only y el código está en [GitHub](https://github.com/handark/coral). Las versiones modificadas deben conservar la atribución en «Acerca de Coral» y usar su propio nombre, icono e identificador; lo explica la [licencia](/docs/licencia/).

## ¿Toca mi .zshrc?

No. La integración con zsh usa su propia carpeta de arranque y carga tu configuración sin editarla.

## ¿Instala algo en mis servidores?

No. Por SSH, Coral se descomprime en una carpeta temporal y no deja nada instalado.

## ¿Puedo usar mis temas de Ghostty o Warp?

Sí. Coral lee `~/.config/ghostty/themes` y `~/.warp/themes`, además de su propia carpeta `~/.config/coral/themes`.
