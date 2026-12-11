---
id: "understand-before-automating"
slug: "entender-antes-de-automatizar"
title: "Antes de automatizar, entender el problema"
description: "Automatizar un proceso que no entendemos solo hace que el error llegue más rápido. Por qué en Urbs Data empezamos cada proyecto por el problema y no por la herramienta."
date: "2026-12-11"
author: "Martina Di Carlo, COO de Urbs Data"
readTime: "6 min"
tags:
  - Automatización
  - Procesos
  - IA
  - Data
---

Nunca fue tan fácil automatizar. Con los LLMs, los agentes y las plataformas de orquestación que tenemos hoy, casi cualquier tarea repetitiva puede convertirse en un flujo que corre solo en cuestión de días. Y eso es una gran noticia. Pero también trae un riesgo que vemos cada vez más seguido: como automatizar es barato, salteamos el paso que realmente importa, que es entender qué estamos automatizando y por qué.

Un proceso que no entendemos, automatizado, no se vuelve un buen proceso. Se vuelve un mal proceso que corre más rápido, más seguido y con menos gente mirándolo. El error que antes aparecía una vez por semana en una planilla, ahora aparece cien veces por día en un sistema. Por eso en Urbs Data tenemos una regla que intentamos no romper nunca: **antes de automatizar, entender el problema**.

## El pedido casi nunca es el problema

La mayoría de los proyectos empiezan con un pedido concreto: "quiero automatizar el reporte semanal de ventas", "necesito que las facturas se carguen solas", "queremos un bot que responda las consultas de los clientes". Son pedidos razonables, y muchas veces son exactamente lo que hay que hacer. Pero el pedido es una solución que alguien ya imaginó, no el problema en sí.

Por eso la primera conversación no es sobre herramientas, sino sobre preguntas. ¿Quién usa ese reporte? ¿Qué decisión se toma con él? ¿Qué pasa si un lunes no llega? ¿Cuánto tiempo lleva armarlo hoy, y qué parte de ese tiempo es realmente armarlo y qué parte es corregir datos que no cierran?

Con esas preguntas aparecen cuestiones que hacen al proyecto. A veces el reporte que se quería automatizar lo lee una sola persona, que en realidad necesita un único número. A veces el problema no es el tiempo que lleva armarlo, sino que ventas y finanzas calculan la facturación de manera distinta y nadie sabe cuál es la correcta. En ese caso, automatizar el reporte solo hubiera automatizado la discusión.

## Los procesos que nadie escribió

En una nota anterior hablaba de algo que vemos en casi todas las organizaciones con las que trabajamos: las empresas funcionan muy bien sin tener sus procesos documentados. El conocimiento vive en las personas. Alguien sabe que a cierto cliente se le factura de otra manera, que un proveedor siempre manda el archivo con un formato distinto, que los pedidos que entran después de las 18 se procesan al día siguiente.

Mientras el proceso lo hace una persona, esas excepciones se resuelven solas, con criterio y sin que nadie lo note. Una automatización no tiene ese lujo. Cada decisión que hoy se toma "a ojo" tiene que volverse explícita: una regla, una condición, un camino alternativo. Y si no la relevamos antes, la vamos a descubrir después, en producción, cuando algo falle.

Por eso el relevamiento no es un trámite previo al desarrollo, es buena parte del trabajo. Y es, de nuevo, un lugar donde el trabajo de nuestros analistas no se puede reemplazar: sentarse con quien hace la tarea todos los días, mirar cómo la hace de verdad (no cómo dice el manual que debería hacerse) y ponerle nombre a todo lo que nunca fue formalizado. Actualmente, en un trabajo bien realizado, esto debería llevar el 80% del tiempo del proyecto. 

## Qué miramos antes de automatizar

Con los años fuimos armando un conjunto de preguntas que nos ayudan a entender un proceso antes de tocarlo:

- **Qué lo dispara.** Un horario, un evento, un mail, una persona que decide.
- **Qué entra y qué sale.** De dónde vienen los datos, en qué formato, y quién usa el resultado.
- **Quién decide qué.** Qué pasos son mecánicos y cuáles requieren criterio.
- **Cuáles son las excepciones.** Cuántas son, qué tan seguido aparecen y cómo se resuelven hoy.
- **Qué pasa cuando falla.** Quién se entera, cuánto cuesta el error y cómo se corrige.
- **Cuánto cuesta hoy.** En horas, en errores, en decisiones que se toman tarde.

Las respuestas a estas preguntas no solo definen cómo automatizar. Muchas veces definen si conviene hacerlo.

## No todo lo que se puede automatizar conviene automatizarlo

Una tarea que se hace dos veces por año, con reglas que cambian cada vez, probablemente no justifique un flujo automatizado. Una que se hace cien veces por día con reglas estables, sí. En el medio hay muchos grises, y para navegarlos miramos cuatro cosas: la frecuencia, el volumen, qué tan estables son las reglas y cuánto cuesta equivocarse.

Y a veces la mejor solución ni siquiera es automatizar. A veces es eliminar un paso que no aporta nada, simplificar un circuito de aprobaciones, o acordar una definición entre dos áreas que venían midiendo lo mismo de forma distinta. Ese tipo de cambios no se ven tan bien en una demo, pero suelen tener más impacto que cualquier bot.

## La IA no te exime de entender

Con la IA esta discusión se vuelve todavía más importante. Las automatizaciones tradicionales fallan de manera bastante visible: si una regla no contempla un caso, el flujo se rompe y alguien se entera. Un LLM, en cambio, tolera la ambigüedad. Si le damos un problema mal definido, igual va a devolver algo, y ese algo va a sonar razonable.

Ese es justamente el riesgo. Para evaluar si la respuesta de un modelo es correcta, necesitamos saber cómo se ve una respuesta correcta. Por eso, cuando construimos soluciones con IA, la base siempre es la misma: definiciones claras, reglas de negocio explícitas y un modelo semántico que diga qué significa cada dato. La IA acelera muchísimo lo que viene después, pero no reemplaza el trabajo de entender.

## El *know-how* de la organización

Una vez que terminamos el trabajo de automatización, además de resolver el problema puntual, generamos conocimiento sobre un proceso. Tenemos información valiosa que antes no existía. Ese es un activo para la organización.

Lo que brindamos a nuestros clientes luego de realizar este tipo de trabajos no solo es la solución de un problema que lleva horas y es propenso a errores, sino que también es la generación de *know-how* para la organización.

## Definiciones

*Relevamiento*: *El trabajo de entender cómo funciona un proceso en la práctica: quién lo hace, con qué datos, qué decisiones toma y cuáles son sus excepciones.*  
*Modelo semántico*: *El conjunto de definiciones, reglas y relaciones que describen qué significa cada dato de la organización.*  
*Automatización*: *La ejecución de un proceso por un sistema, sin intervención manual en cada paso.*
