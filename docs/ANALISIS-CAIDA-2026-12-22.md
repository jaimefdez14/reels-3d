# Por qué han caído los últimos reels (22-12-2026)

> **Corregido el 25-12 en `docs/ANALISIS-RECETA-2026-12-25.md`:** no es verdad que los reels solo lleguen a los seguidores,
> ni que los ganchos con cifra pasaran 14 de 14. Donde choquen, vale el del 25-12.

Datos: `docs/metricas/2026-12-22.json` (65 reels con métricas) y las métricas de la cuenta (alcance diario, seguidores
frente a no seguidores) sacadas el 22-12 con `META_PAGE_TOKEN_3D`. «Pasa» significa 800 visualizaciones o más.

## 1. Qué ha pasado

| | Reels | Pasan | Visualizaciones (mediana) | Tasa de salto (mediana) |
|---|---|---|---|---|
| Hasta el 17-12 | 58 | 78 % | 1.428 | 35,9 % |
| Desde el 18-12 (L69, L46, L76, L81, L105, L60, L96) | 7 | **0 %** | **189** | **36,2 %** |

- No es una bajada poco a poco: es un **corte el 18-12**. Desde L69, todos los reels se quedan entre 138 y 360
  visualizaciones. Hasta el 17-12 había un suelo de unas 1.300 (la prueba con no seguidores que Instagram hacía a cada
  reel). Ese suelo ha desaparecido.
- **La gente que los ve se comporta igual que antes.** Tasa de salto: 36 % frente a 36 %. Tiempo medio visto: 15-19 s,
  igual que en los reels que pasaron. Los fallidos de antes se iban por encima del 45 % de salto; estos no.
- El alcance de cada reel (123-310 cuentas) es del tamaño de lo que llega a los seguidores. La cuenta tiene 1.397
  seguidores. **Instagram ya no prueba los reels nuevos con gente que no nos sigue.**
- Del 18 al 22-12, los seguidores nuevos han bajado a 16 en cuatro días (eran 1.031 la semana de L52). El alcance diario
  de la cuenta ha pasado de 6.616 (16-12) a 402 (22-12).

Si se mantuviera el 78 % de antes, que fallaran 7 de 7 seguidos tendría una probabilidad de 0,22⁷ ≈ 0,003 %. Incluso
con el peor perfil de antes (más de 50 s y mala hora: pasaban 2 de 4) sería un 0,4 %. **No es mala suerte ni un guion
flojo: ha cambiado la distribución.**

## 2. Causas, de más a menos probable

> **Actualización 23-12:** Jaime ha comprobado el Estado de la cuenta en la app: «Tu perfil cumple todas nuestras
> normas», sin contenido suprimido ni límites de recomendaciones (los cinco apartados en verde). **La causa 1 queda
> descartada como restricción formal.** Lo que queda es que el algoritmo ha dejado de dar la prueba inicial a no
> seguidores por sus propias señales (calendario, repetición de la plantilla, duración y gancho: causas 2 y 3), y eso
> sí depende de nosotros. El plan del §4 sigue igual, sin la comprobación de la app.

1. **Instagram ha dejado de recomendar la cuenta (o la ha limitado).** Encaja con todo: alcance de solo seguidores,
   tasa de salto normal y un corte en una fecha concreta. Detonantes posibles, sin poder confirmarlo desde la API:
   - 66 reels en seis semanas, dos al día;
   - la misma plantilla, la misma voz y la misma fórmula («Se llama X… Tres reglas para…» en el guion y en el texto de
     los siete últimos);
   - Meta penaliza el contenido repetitivo.

   **Esto solo se puede comprobar en la app** (Configuración → Estado de la cuenta → «Lo que puede recomendarse» y
   los avisos de cada reel).
2. **Errores míos de calendario que se suman** (todos evitables):
   - L81 publicado a la 01:13 y L82 a la 01:29;
   - L105 y L60 publicados con diez minutos de diferencia: se pisan la prueba el uno al otro;
   - L69, L46, L76 y L96 entre las 11:40 y las 16:00, la franja floja (antes pasaba el 53 % a esas horas, frente al
     75 % por la mañana temprano o por la tarde).
3. **Los siete últimos comparten las dos cosas que peor funcionaban:**
   - todos duran más de 50 s (50-58 s); antes, por debajo de 46 s pasaba el 84 %, y por encima de 51 s, el 61 %;
   - seis de siete abren con una escena que hay que seguir («En la oficina, alguien deja una taza sucia…», «Viernes por
     la tarde…») y el nombre del concepto no llega hasta los 7-9 s.

   Los ganadores abren con la paradoja como verdad general y nombran la ley en unos 4 s («Cuanta más gente hay en un
   equipo, menos trabaja cada uno. Se llama efecto Ringelmann»).
4. **Semana antes de Navidad:** menos interés por la oficina y el jefe, y más competencia por la atención. Suma, pero
   no explica un corte de golpe.
5. **El primer segundo está más vacío** (muñeco solo sobre negro; densidad mediana 0,041 frente a 0,072). Medido en los
   65 reels, el efecto es débil: L53, L55 y L77 también empezaban vacíos y funcionaron. Hay que mejorarlo, pero no es la
   causa.

## 3. Lo que fue mal en mi análisis del 20-12

Prioricé «trabajo y equipo con una ley con nombre» (L81, L105, L60, L96) porque tenía la mediana más alta. Esa mediana
la arrastraban L41 y L52. El patrón que de verdad se repite en los datos es otro:

- **los ganchos con una cifra que choca pasaron 14 de 14** (100 %);
- las afirmaciones-ley, el 73 %;
- las escenas, el 69 %.

Y las cuatro que elegí eran escenas largas.

## 4. Plan

**Hoy (Jaime, 2 minutos en la app):**
- mirar Estado de la cuenta → recomendaciones;
- en las estadísticas de L96, mirar el reparto «seguidores / no seguidores». Si es casi todo seguidores, la causa 1
  queda confirmada.

**Calendario (desde mañana, una semana de prueba):**
- un reel al día, nunca dos en menos de 8 h, a las 08:30 o a las 19:30;
- nada por la noche ni entre las 12:00 y las 17:00;
- no borrar los fallidos ni volver a subirlos.

**Guion (los próximos):**
- 40-45 s;
- la primera frase, una cifra que choca o la paradoja dicha como verdad general;
- el nombre del concepto antes de los 4 s;
- el primer segundo con escena llena (dos o tres figuras y un objeto), no el muñeco solo.

**Romper la plantilla:**
- quitar el «Tres reglas para…» fijo del texto y de la voz;
- variar el número de puntos (2, 4 o ninguno: una sola idea con su cuenta);
- alternar al menos un formato distinto cada tres reels (una sola cifra explicada, un antes/después, una cuenta
  en pantalla).

**Temas de cifra que choca** (con las cuentas comprobadas en la sesión antes de escribir):
- secuelas de la hipoteca, ya calculadas el 20-12:
  - amortizar plazo frente a cuota: 10.539 frente a 4.226 €;
  - 35 años frente a 30: +19.719 €;
  - comisión del fondo del 2 % frente al 0,2 %: unos 77.000 €;
- la paga extra;
- la cuesta de enero;
- las rebajas (precio ancla).

**Medir:** cada reel nuevo, revisar a las 24 h el alcance y el reparto seguidores / no seguidores. Si tras tres reels
con el calendario y el guion corregidos el alcance sigue por debajo de 400, el problema es de la cuenta y no del
contenido. Entonces toca parar una semana y cambiar el formato a fondo, no publicar más de lo mismo.
