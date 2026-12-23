---
title: Órdenes y riesgo
description: Cómo preparar, enviar y cerrar órdenes, y cómo funcionan los límites de pérdida.
---

## Preparar y enviar

`F5` abre el formulario. Con el gráfico enfocado, `b` empieza una compra y `s` una venta.

| Campo | Qué poner |
|---|---|
| **Monto** | una cantidad, o un riesgo como `1%` |
| **Precio** | vacío para comprar a mercado; un precio para una orden límite |
| **Stop** | precio en el que aceptas la pérdida |
| **Obj.** | precio en el que tomas la ganancia |

`Enter` envía y `Esc` descarta. En una cuenta con dinero real se abre además una ventana de confirmación: `Enter` no la acepta, hay que pulsar `E`. No escucha durante el primer segundo y caduca a los 30.

Los precios se escriben con punto o coma decimal: `1.1055` o `1,1055`. Si un número se puede leer de dos formas, como `1,105`, la orden no se envía y CandleTui te dice cuáles son.

## Calcular el tamaño con un porcentaje

Escribe `1%` y un stop. CandleTui calcula la cantidad con la que perderías el 1 % del balance si salta el stop, y la redondea siempre hacia abajo.

Es una estimación: si el precio salta tu stop en un hueco, puedes perder más.

## Cerrar

La `×` de la cartera cierra la posición. Se puede cerrar aunque los límites hayan bloqueado las órdenes nuevas.

## Límites de pérdida

Cada cuenta puede tener un riesgo máximo por operación, una pérdida máxima por día y una total. Se comprueban antes de cada orden. Con cualquiera de ellos puesto, **cada orden necesita un stop**.

- El bloqueo llega **un poco antes** del límite: se guarda un 10 % de reserva para deslizamientos.
- Si llegas al límite del día, el bloqueo dura hasta el día siguiente aunque te recuperes.
- Los límites **no cierran posiciones** ni frenan órdenes enviadas desde otra plataforma.

`F8` muestra lo que puedes perder hoy en cada cuenta. Los límites se cambian fuera de la app, para que no los aflojes en caliente:

```bash
candletui account limits NOMBRE
```

## La cuenta simulada

Empieza con 10 000 por fuente de precios. No cobra comisión, spread ni deslizamiento, así que los resultados reales serían peores.

No tiene límites, salvo que quieras practicar con los de un reto: `/reglas fundednext-2step`. Con `/reglas propias` vuelves a no tenerlos.

## Diario

`F9` muestra el resultado por día, las estadísticas y las operaciones cerradas.

- `/nota entré tarde` añade una nota a tu última operación.
- `/exportar` guarda todas las operaciones en un CSV en tu carpeta personal.
