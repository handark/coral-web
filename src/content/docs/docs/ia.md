---
title: "IA: elige tu proveedor"
description: Activa la IA de Coral con Claude, OpenAI, Gemini, un servidor compatible u Ollama en tu Mac, y controla qué se envía y cuánto gastas.
---

La IA de Coral es **opcional** y eliges quién responde. Con Claude, OpenAI o Gemini usas tu propia clave y pagas directamente a tu proveedor lo que uses. Con **Ollama** los modelos corren en tu Mac: es gratis y nada sale de él. Hasta que configuras un proveedor, Coral no envía nada.

## Qué hace

- **Un comando a partir de lo que quieres**: escribe `#` y una petición, por ejemplo `# busca los .log grandes`, y recibes el comando para revisarlo antes de ejecutarlo.
- **Por qué falló un comando**: pulsa **✦ Explicar** en un bloque con error, o <kbd>⌥⌘E</kbd>, y recibes la causa y el comando corregido.
- **Cómo empezar en un proyecto**: al entrar en una carpeta que no conoces, una tarjeta de proyecto resume cómo arrancarlo.

## Proveedores

Elige quién responde en **Ajustes → IA** (<kbd>⌘,</kbd>), o con `provider` en la sección `[ai]` de la [configuración](/docs/configuracion/):

| `provider` | Quién responde | Clave |
|---|---|---|
| `"anthropic"` | Claude (por defecto) | [console.anthropic.com](https://console.anthropic.com) |
| `"openai"` | OpenAI | [platform.openai.com/api-keys](https://platform.openai.com/api-keys) |
| `"gemini"` | Google Gemini | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) |
| `"openai-compatible"` | OpenRouter, Groq, LM Studio y otros servidores compatibles con OpenAI | La de tu proveedor; algunos, como LM Studio, no la piden |
| `"ollama"` | Modelos en tu Mac | No hace falta |

Si dejas `fast_model` y `smart_model` vacíos, Coral usa los modelos habituales de cada proveedor. Si cambias de proveedor y queda un modelo del anterior (un `claude-…` con OpenAI, por ejemplo), Coral lo ignora y usa el habitual.

## Ollama: gratis y en tu Mac

1. Instala [Ollama](https://ollama.com) y descarga un modelo, por ejemplo `ollama pull llama3.2`.
2. En **Ajustes → IA**, elige Ollama.

Coral usa el primer modelo instalado si no eliges ninguno, y habla con Ollama en `http://localhost:11434`. Si Ollama no está abierto, Coral te lo dice: ábrelo o ejecuta `ollama serve`.

## OpenRouter, Groq, LM Studio y otros

En **Ajustes → IA**, elige **Otro** y escribe la dirección del servidor y el modelo. En `config.toml` queda así:

```toml
[ai]
provider = "openai-compatible"
base_url = "https://openrouter.ai/api/v1"
fast_model = "el-modelo-que-elijas"
```

## Guarda tu clave en el Llavero

1. Abre **Ajustes → IA** con <kbd>⌘,</kbd> y elige tu proveedor.
2. Pega tu clave y pulsa **Guardar**. Si todavía no tienes una, **Crear una clave** te lleva a la web del proveedor.

La clave se guarda en el Llavero de macOS, con una entrada para cada proveedor, y nunca en `config.toml`. Si usas una función de IA sin clave, el panel **Conecta** te lleva a ese mismo sitio.

También puedes definirla en una variable de entorno, que manda sobre el Llavero:

| Proveedor | Variable |
|---|---|
| Claude | `ANTHROPIC_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| Gemini | `GEMINI_API_KEY` o `GOOGLE_API_KEY` |
| Compatible | `CORAL_AI_API_KEY` |

## Qué se envía

| Cuando… | Coral envía |
|---|---|
| Pides un comando con `#` | Tu petición |
| Pulsas **✦ Explicar** | El comando, su código de salida y las últimas 80 líneas de su salida, como máximo |
| Preguntas cómo arrancar un proyecto que Coral no reconoce | Los nombres de los archivos de la raíz (sin los `.env`) y el principio del README |

En los tres casos van también la carpeta en la que estás, el tipo de proyecto si Coral lo reconoce, hasta 8 comandos recientes de ese panel y las instrucciones fijas de Coral.

### Lo ves antes de enviarlo

Antes de cada pregunta, Coral te enseña el texto exacto y a qué servidor va:

- <kbd>↩</kbd> lo envía.
- <kbd>⇧↩</kbd> lo envía y no vuelve a preguntar.
- <kbd>esc</kbd> cancela.

Si la IA corre en tu Mac, no lo pregunta. Puedes volver a activarlo en **Ajustes → IA → Enseñarme lo que se envía**.

### Qué se queda fuera

- Coral sustituye por `[oculto]` las claves, tokens y contraseñas que reconoce. Puede que no los reconozca todos: por eso ves el texto antes.
- Dentro de las carpetas de `excluded_dirs`, Coral no llama a la IA. Si después cambias de carpeta en el mismo panel, los comandos que ejecutaste allí pueden ir entre los recientes; abre otra pestaña si no quieres que salgan.
- Con Ollama en tu Mac, todo se queda en él.

Cada respuesta muestra abajo el modelo, qué se envió y cuánto costó, por ejemplo:

> Claude Haiku 5.5 · enviado: tu petición, la carpeta y 3 comandos recientes · 2 secretos ocultos · 0,001 $ (este mes 0,04 $)

## Límite de gasto

Coral lleva la cuenta de lo que gastas cada mes y deja de llamar a la IA al llegar a `monthly_limit_usd` (5 $ por defecto). Ollama no cuesta nada.

## En config.toml

```toml
[ai]
enabled = true
provider = "anthropic"
fast_model = ""        # vacío: el habitual del proveedor
smart_model = ""
monthly_limit_usd = 5.0
confirm_send = true    # enseña lo que se envía antes de cada pregunta
excluded_dirs = ["~/trabajo/cliente-x"]
project_card = true
```

## Sin IA

Con `enabled = false`, o sin proveedor configurado, Coral sigue siendo una terminal completa. La tarjeta de proyecto y la sugerencia del siguiente comando funcionan solo con tu historial («Desde tu historial, sin IA»).
