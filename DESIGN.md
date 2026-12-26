---
name: Diario de lectura
description: Papeleta de préstamo con sellos de fecha. Un diario de lectura en español donde cada día queda estampado.
colors:
  ground: "#e9ecf4"
  surface: "#fbfcfe"
  sunk: "#f1f3f9"
  rule: "#d3d9e8"
  rule-strong: "#aab3cc"
  ink: "#1b1d2e"
  ink-soft: "#484e6b"
  rail: "#25185e"
  rail-soft: "#bdb2ee"
  rail-line: "#3b2c80"
  action: "#5b3fd1"
  action-hover: "#4a30b8"
  action-wash: "#e6e0fb"
  stamp: "#2a2f7f"
  stamp-red: "#c42b22"
  stamp-red-wash: "#fbe4e1"
  stamp-green: "#1b7a57"
  stamp-green-wash: "#d9f0e6"
typography:
  display:
    fontFamily: "Barlow Condensed, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.4em"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  slip: "6px"
  chip: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "#ffffff"
    rounded: "{rounded.slip}"
    padding: "0 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.slip}"
    padding: "0 16px"
    height: "44px"
  button-danger:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.stamp-red}"
    rounded: "{rounded.slip}"
    height: "44px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.slip}"
    padding: "8px 12px"
    height: "44px"
  slip-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.slip}"
    padding: "24px"
  rail:
    backgroundColor: "{colors.rail}"
    textColor: "{colors.rail-soft}"
    width: "240px"
  chip-status-leyendo:
    backgroundColor: "{colors.action-wash}"
    textColor: "{colors.action-hover}"
    rounded: "{rounded.chip}"
---

# Design System: Diario de lectura

## Overview

**Creative North Star: "La papeleta de préstamo"**

Una ficha de biblioteca popular argentina: cartulina fría de archivo, tarjetas blancas con reglas finas y un sello de goma que firma cada día. La unidad visual del producto es la fecha estampada. Es una herramienta de uso diario (modo Operate): el mundo prestado aporta tipografía, paleta, densidad y un único gesto (el sello); la navegación y los controles son los estándar de la plataforma.

Rechaza el "tracker de lectura": nada de barras de progreso, estrellas ni gamificación. También evita papel crema, serif de lujo y terracota.

## Colors

Estrategia **Committed** en el shell: el riel de navegación en violeta tinta ocupa una franja completa de la pantalla. El resto es neutral frío con un único color de acción.

- **Violeta de acción (#5b3fd1):** solo aparece en lo que se puede tocar (botones primarios, enlaces, ítem activo en la barra móvil, selección).
- **Índigo de sello (#2a2f7f):** tinta de los sellos de fecha y de los días con entrada. Nunca es un botón.
- **Rojo de sello (#c42b22):** hoy, errores y acciones destructivas. Es la única otra señal de alerta.
- **Verde de sello (#1b7a57):** libro terminado y confirmación de guardado.
- Texto secundario `ink-soft` (#484e6b) sobre `ground` supera 6:1; sobre blanco, más.

## Typography

- **Public Sans** para toda la interfaz y el texto del usuario (17 px, interlineado 1.6, medida máxima 68ch).
- **Barlow Condensed 700** solo para el nombre del producto y los números y meses de los sellos.
- Escala simple: 28–30 px títulos de página, 18 px títulos de sección, 14 px etiquetas.
- Los números de fechas y páginas usan cifras tabulares.

## Layout

Escritorio: riel fijo de 15 rem + columna de contenido de máximo 48 rem. Celular: barra superior mínima y barra de navegación inferior fija con las cuatro secciones, objetivos táctiles de al menos 44 px. Una sola columna; sin grillas de tarjetas idénticas.

## Elevation & Depth

Casi plano. Las fichas llevan una sombra baja y suave con desplazamiento vertical (`0 6px 18px -8px`), nunca halos ni sombras duras.

## Shapes

Esquinas de 6 px en fichas, botones y campos (cartulina de archivo, no pastilla). Las pastillas completas se reservan para chips de estado y etiquetas. Los sellos llevan doble borde y una rotación de −2°.

## Components

- **Sello de fecha:** mes arriba, día grande, año abajo; versión compacta sin año para listas. Al guardar una entrada, el sello "Guardado" golpea una vez (340 ms, ease-out exponencial); se desactiva con `prefers-reduced-motion`.
- **Tira de 7 días:** los días con entrada se rellenan en índigo; hoy sin entrada lleva borde rojo.
- **Botones:** primario (violeta), secundario (borde), peligro (borde y texto rojos), silencioso. Altura mínima 44 px.
- **Chips de estado:** Por leer (gris azulado), Leyendo (violeta suave), Terminado (verde).
- **Entradas:** título del libro, páginas alineadas a la derecha, texto, etiquetas, acciones en línea. Eliminar pide confirmación.

## Do's and Don'ts

**Do**
- Usá el violeta vivo solo donde algo se pueda tocar.
- Mostrá la fecha siempre como sello o como texto tabular.
- Escribí todo en español rioplatense (voseo), con mensajes de error que digan qué pasó y cómo seguir.

**Don't**
- No agregues barras de progreso, estrellas, anillos ni medidores.
- No uses crema, serif ni terracota.
- No pongas bordes laterales de color en tarjetas, ni texto con degradé, ni sombras duras.
- No uses el índigo de sello ni el rojo en botones comunes.
