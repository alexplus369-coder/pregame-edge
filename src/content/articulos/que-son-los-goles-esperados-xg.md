---
title: "Goles esperados (xG): qué son y cómo usarlos antes de un partido"
description: "Qué mide el xG, cómo se calcula y cómo leerlo para saber si un equipo está rindiendo por encima o por debajo de lo que genera."
pubDate: 2026-11-14
category: "Análisis"
tags: "fútbol, xG, estadística avanzada"
featured: true
gumroadTitle: "Plantilla de análisis xG por jornada"
gumroadSubtitle: "Hoja de cálculo lista para registrar xG a favor y en contra de cada equipo y detectar rachas que no se sostienen."
gumroadCtaText: "Descargar plantilla"
---

El marcador te dice quién ganó. Los **goles esperados (xG)** te dicen quién *mereció* ganar según las ocasiones que creó. Por eso se volvieron la métrica favorita de analistas, cuerpos técnicos y de cualquiera que quiera anticiparse a lo que va a pasar en el próximo partido.

En esta guía vas a ver qué es exactamente el xG, de dónde sale ese número y, sobre todo, cómo usarlo para separar a los equipos que de verdad juegan bien de los que solo están teniendo suerte.

## Qué es el xG

Cada disparo recibe un valor entre 0 y 1 que representa la probabilidad de que termine en gol. Un penal suele valer alrededor de **0.76 xG**; un tiro desde fuera del área, muchas veces menos de **0.05**. Si sumas el valor de todos los disparos de un equipo en un partido, obtienes su xG total.

Ejemplo: si un equipo remató 14 veces y la suma de esas probabilidades es 2.1, su xG fue 2.1. En promedio, con esas mismas ocasiones, un equipo marcaría unos dos goles.

## De dónde sale el número

Los proveedores de datos entrenan modelos con cientos de miles de disparos históricos. Las variables más comunes son:

- **Distancia y ángulo** respecto a la portería.
- **Parte del cuerpo** (pie o cabeza).
- **Tipo de jugada**: contragolpe, balón parado, centro, pase filtrado.
- **Presión** de defensores y posición del portero (en los modelos más avanzados).

Por eso dos sitios pueden darte un xG ligeramente distinto para el mismo partido: cada uno usa su propio modelo.

===VER-MAS===

## Cómo leerlo para analizar un partido

El xG de un solo partido dice poco. Lo útil es la tendencia de **varias jornadas**. Estas son las tres lecturas que más sirven antes de un encuentro:

### 1. Goles reales contra xG

Si un equipo marca bastante más de lo que su xG indica durante 6 u 8 partidos, probablemente está sobrerrindiendo: definición inusualmente buena, goles de rebote, algún golazo desde lejos. Esas rachas suelen regresar a la media. Lo mismo al revés: un equipo que genera mucho y anota poco tiende a mejorar sus resultados.

### 2. xG en contra (xGA)

Es la otra mitad de la historia. Un equipo que concede poco xG de forma constante es sólido aunque un día le hayan metido tres goles. Uno que permite muchas ocasiones claras, tarde o temprano lo paga en el marcador.

### 3. Diferencia de xG (xGD)

Restar xGA a xG te da una idea del dominio real. Ordenar una tabla por xGD suele anticipar mejor la tabla de posiciones futura que la propia tabla actual.

===GUMROAD===

## Errores comunes

- **Usar muestras muy cortas.** Tres partidos no son tendencia.
- **Ignorar el contexto.** Un equipo que va ganando 2-0 desde el minuto 20 baja el ritmo y su xG cae por elección, no por debilidad.
- **Comparar ligas distintas sin ajustar.** El ritmo de juego cambia mucho de una competición a otra.
- **Olvidar los penales.** Algunos análisis usan *npxG* (xG sin penales) para no inflar los números con una jugada muy específica.

## En resumen

El xG no predice el resultado de un partido, pero sí te ayuda a entender qué equipos están mejor de lo que parece y cuáles viven de rachas difíciles de sostener. Úsalo junto con lesiones, calendario y localía, y tus análisis previos al partido van a ganar mucha precisión.
