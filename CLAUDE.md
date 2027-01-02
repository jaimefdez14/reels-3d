# reels-3d (@fase.zer0): reglas permanentes

> **11-11-2026: esta repo es @fase.zer0 y produce solo el estilo B** (muñeco amarillo en 2D, listas en negro, `motor2d/`).
> El estilo A (3D) está descartado (regla 25). Nada se mezcla con @crecimiento.ai (regla 26). La producción y la
> publicación van por la cadena automática (regla 24, `docs/PIPELINE.md`).

**Lee esto antes de hacer nada.** Una sesión nueva no recuerda nada de otra: la memoria es este archivo y el resto del
repositorio. Lo que Jaime decida y no esté escrito aquí se pierde: cuando fije una regla, anótala aquí en ese mismo
turno, haz commit y push, y díselo.

## Qué es esto

Un sistema para producir reels de animación 3D minimalista (personajes «pastilla», suelo de rejilla, titular en serif
condensada, amarillo y rojo) que copian el formato de cinco reels de referencia muy virales y lo aplican a nuestros
temas (crecimiento personal, dinero, trabajo, negocio), en castellano de España. Es una cuenta y una marca **distintas**
de ViralClips / @crecimiento.ai: no se mezcla contenido, código ni memoria entre las dos repos (Jaime, 04-11-2026).

- `docs/ANALISIS-REFERENCIA.md`: los cinco reels analizados (guiones, estructura, lenguaje, diseño, cámara, sonido).
- `docs/SISTEMA-3D.md`: el molde de guion de 8 bloques, el lenguaje visual y las comprobaciones. **Es la norma creativa.**
- `docs/REDACCION.md`: cómo se escribe cada frase para que se narre bien (regla 17).
- `motor/`: el motor (Three.js, determinista: `window.seek(t)`), `build.py`, `render.js`, fuentes y vendor.
- `herramientas/`: `frames.js` (fotogramas), `sheet.py` (hoja de contactos), `voz.py` (voz Kokoro de previas + `timing.json`;
  instalación: venv en `/root/kokoro-venv` con `requirements-kokoro.txt` y los modelos de las *releases* de kokoro-onnx
  `model-files-v1.0` en `~/.cache/hyperframes/tts/{models,voices}`), `redaccion.py` (guion).
- `reels/<ID>/`: `reel.json` (guion: `lines[{show, say, hi, neg, voice, pause, hide, join, bocadillo}]`), `shots3d.js` (escena),
  `timing.json` (tiempos por palabra de la voz), `voice/voz.wav`, `out/`.

## Comandos

Estilo B (listas en negro): `python3 herramientas/voz.py reels/ID --velocidad 1.1` → `python3 motor2d/build.py reels/ID`
→ los mismos inspectores y `node motor/render.js reels/ID`.

```
python3 motor/build.py reels/ID [--sim]        # composición; --sim simula los tiempos (boceto sin voz)
node herramientas/frames.js $PWD/reels/ID/composition/index.html <dir> t1 t2 …   # fotogramas
python3 herramientas/sheet.py <dir> hoja.jpg 6   # hoja de contactos
node motor/render.js reels/ID [--hasta 20]     # MP4 1080x1920 (con voz si existe reels/ID/voice/voz.wav)
node herramientas/inspeccionar.js reels/ID 0.2   # solapes por rectángulos (debe decir ok)
node herramientas/inspeccionar_px.js reels/ID 0.5  # solapes por píxeles, legibilidad, máximo 2 bocadillos (debe decir ok)
python3 herramientas/redaccion.py reels/ID     # redacción del guion, los dos estilos (debe decir ok)
python3 herramientas/corrector.py reels/ID     # encargo para el corrector nativo (regla 19): a un agente nuevo, informe en reels/ID/corrector.md
python3 herramientas/lector.py reels/ID        # encargo para el lector en frío (regla 18): a un agente nuevo, informe en reels/ID/lector.md
```

## Revisión obligatoria antes de enseñar nada (04-11-2026)

Jaime, sobre el primer boceto: «revísalo tú en detalle. hay muchos fallos: textos que se colocan encima de los diseños,
diseños encima de otros diseños». Desde entonces, **nada se le envía sin pasar esto**:
1. `node herramientas/inspeccionar.js reels/ID 0.25` tiene que decir `ok` (ningún objeto pisa el titular, otro objeto,
   una cabeza ni se sale de la pantalla). Los bocadillos se anclan a un personaje (`over`) y el motor los coloca; no se
   colocan a mano con coordenadas salvo los objetos que viven en el suelo.
2. Tira a 1 fps del MP4 y mirarla fotograma a fotograma antes de enviarla; si algo se pisa y el inspector no lo ve, se
   añade la comprobación al inspector, no se arregla solo ese reel.

## Reglas que ha fijado Jaime

1. **Nada se mezcla con ViralClips** (04-11-2026): repo, cuenta, memoria y código separados. Se puede copiar una
   herramienta genérica de allí; nunca enlazarla ni compartir guiones, ideas o métricas.
2. **Inspiración literal de los cinco reels de referencia** (03-11-2026): «el objetivo no es copiar estos, sino tener la
   capacidad de replicarlo exactamente para aplicarlo a los temas de los que yo quiero hablar». Se sigue el molde de
   `docs/SISTEMA-3D.md` §1 y el lenguaje visual de §2 sin reinterpretarlos.
3. **Castellano de España**, natural, frases completas, ≤ 45 caracteres por subtítulo; segunda persona; cifras sí
   (regla 17), fuentes de plantilla no; una frase literal entrecomillada que el espectador pueda decir.
4. **Dinero y OK:** no se gasta voz de pago sin decir antes la cifra de caracteres y sin su OK; primero previa con
   Kokoro (gratis) y OK de Jaime; nada se publica sin su OK explícito. Las claves solo como secretos del entorno.
5. **Trato:** directo y corto; comprobar antes de afirmar; decir lo que no se ha podido comprobar (la voz no se oye
   desde la sesión).

6. **El estilo base vale; más animación (04-11-2026).** Jaime, tras el B1 revisado: «el estilo vale, aunque hay que tratar
   de añadir más animaciones». Se mantienen personajes, tipografía, colores y encuadre; cada reel nuevo lleva más
   movimiento: cámara que no se queda quieta más de 3 s, un objeto que entra o cambia cada 1-2 s, anillos que se
   dibujan, contadores, tachados, cambios de cara, inversión de fondo en la objeción (ver `docs/ANALISIS-REFERENCIA.md` §3.6).

7. **Ideas aprobadas (04-11-2026):** Jaime: «ok la 3 y la 1, empieza por la 3. voz kokoro». I3 (el giro del cero) e I1
   (las dos preguntas) de `docs/IDEAS-2026-11-04.md` tienen su sí; el resto sigue en propuesta. Las previas van con Kokoro.

8. **Más parecido a la referencia, también la cámara (04-11-2026).** Jaime, tras I3 e I1: «no está bien ajustado el vídeo a la pantalla, se cortan muchas imágenes» y «revisa de nuevo los vídeos que te compartí para que todo sea más parecido, incluidos los efectos de movimiento de cámara, cambio de tomas, etc.».
   Medido otra vez en los cinco vídeos: (a) **personajes pequeños, de cuerpo entero**, un tercio de la altura, con aire alrededor; nunca cortados salvo en el plano cercano de la objeción; (b) **un latigazo de cámara (`whip: true`, 0,28 s) cada 4-6 s** a otro ángulo o escala, 10-12 por vídeo; (c) **corte seco** al fondo oscuro y vuelta (no fundido); (d) objetos a escala grande (el anillo mayor que el personaje, tarjetas que llenan el suelo); (e) los bocadillos tienen tamaño fijo en pantalla.
   El motor lo impone: presets `wide/medium/close` lejanos, `whip`, inversión en 0,06 s, bocadillos a píxeles constantes; `inspeccionar.js` avisa si un cuerpo se sale del encuadre (salvo en plano cercano). Los guiones se escriben **pulso a pulso sobre el reel de referencia más parecido** (I3 sobre R3, I1 sobre R1), no solo con el molde.

9. **Ninguna figura cortada, nunca (04-11-2026).** Jaime: «sigue habiendo errores con la cámara, se cortan figuras». Ningún personaje principal ni anillo puede salirse del encuadre en ningún fotograma: tampoco en el plano cercano de la objeción (ahora `close` está a 8,5-10 de distancia y muestra el cuerpo entero) ni durante un latigazo. `inspeccionar.js` lo comprueba cada 0,2 s sin excepciones; la multitud de fondo sí puede cortarse por los bordes, como en la referencia.

10. **Claridad y cero solapes, por sistema (04-11-2026).** Jaime: «ponle cabeza… asegurar que no haya errores de solapes de formas, y que se refuerce la claridad». Está en `docs/CLARIDAD.md`: el motor coloca los objetos (anclados, tamaño fijo en pantalla, siempre delante del 3D, titular con halo y ≤ 2 líneas, personajes que saltan de sitio se ocultan en el latigazo) y hay **dos inspectores**: `inspeccionar.js` (rectángulos) e **`inspeccionar_px.js` (píxeles: silueta de cada objeto por separado)**, que detecta mesas que cruzan cuerpos, multitud sobre protagonistas, flechas sobre caras, objetos ilegibles y más de 2 bocadillos a la vez. **Nada se enseña sin los dos en verde.** Jaime: «no regeneres vídeos, vamos a ir con nuevas ideas»: I3, I1 y E1 quedan como están; lo nuevo entra en los siguientes. Ideas nuevas: `docs/IDEAS-2026-11-04b.md`.
11. **Sonido (04-11-2026):** cama grave muy baja y efectos sintetizados por evento (latigazo, entrada de objeto, marcador de palabra, corte a oscuro, anillo), bajo la voz con sidechain, −14 LUFS, música cortada en seco al final. `herramientas/sonido.py`, eventos de `window.soundEvents()`; lo hace `render.js` solo.

12. **Ideas aprobadas, segunda tanda (04-11-2026):** Jaime: «n5 y n6». N5 (la primera frase del correo, letras D-A-P) y N6 (nunca falles dos veces) de `docs/IDEAS-2026-11-04b.md`. N1-N4 siguen en propuesta.

13. **La objeción va solo en el titular (04-11-2026).** Jaime, sobre «¿Esto no parece un guion?»: «necesito entender el racional de eso, no se entiende, ¿es un error o va ahí de verdad?». Era un error: la referencia pone la objeción en el titular (rótulo «Estás pensando:» + la frase, fondo oscuro) y la escena solo enseña la reacción del personaje. Yo repetía la frase, reformulada, en una nube de pensamiento: dos textos a la vez. Desde ahora la nube de la objeción lleva solo «?» (o no hay nube); nunca una frase. `inspeccionar_px.js` avisa si hay un bocadillo con texto largo mientras el titular lleva rótulo de voz.

14. **Segundo estilo: «listas en negro» (09-11-2026).** Jaime subió cinco reels nuevos (listas numeradas, fondo negro,
   muñeco amarillo plano, subtítulo Inter) y pidió conocerlos «a la perfección… para poder replicar estos vídeos y además
   generar nuevos… máxima importancia: diseño y animaciones, transiciones, y guion completo». Es el **estilo B**:
   análisis en `docs/ANALISIS-REFERENCIA-B.md` (guiones transcritos de la voz con Whisper), molde y motor en
   `docs/SISTEMA-LISTA.md`, motor 2D en `motor2d/`, hojas en `docs/referencia-b/`. Cada reel declara su estilo (A = 3D de
   rejilla, B = listas en negro) y no se mezclan. Firma del estilo B que no se toca: oscurecer + el último objeto amarillo se
   transforma en la moneda del número siguiente; indicador de progreso arriba; muñeco que hace la instrucción literal.
   Primeras previas con Kokoro: `reels/L1` (sueldo, 4 reglas) y `reels/L2` (cinco leyes del trabajo), sin OK todavía.
   Ideas: `docs/IDEAS-2026-11-09.md`. Choques con las reglas 2 y 3 (dosis en número, frase entrecomillada) en
   `docs/SISTEMA-LISTA.md` §6, pendientes de Jaime.

15. **Estilo B aprobado; más detalle, mejores transiciones y «satisfying» (09-11-2026).** Jaime, tras L1 y L2: «el estilo
   vale, pero: 1. que intenta mejorar los detalles y las transiciones de escena a escena, 2. que sea "satisfying",
   incluyendo contadores que suman, dinamismos, cosas que se rellenan, etc. Haz L4 y L5». Desde ahora cada reel del estilo B
   lleva: al menos un **contador que suma** (número que rueda) y algo que **se rellena** por punto; la escena nunca se
   queda quieta más de 1,5 s; las transiciones encadenan el objeto con la moneda (morph de forma, no solo fundido) y la
   escena nueva se monta por piezas. L4 (procrastinar) y L5 (subir el precio) aprobadas.

16. **Castellano de verdad, no traducido (09-11-2026).** Jaime: «me gustan mucho, pero los guiones aún no tienen perfección
   de estar adaptados y redactados en español/castellano». Cada guion pasa `docs/CASTELLANO.md` antes de la voz: fuera los
   calcos del inglés («sígueme para más», «tu número», «el siguiente nivel», «es personal»…), primero las frases hechas de
   España («llegar a fin de mes», «la nómina», «lo que más pereza te da», «se paga aparte»), subjuntivo y referentes bien
   puestos. Los cambios se anotan en `reel.json` → `revision_castellano`. L1, L2, L4 y L5 revisados y regenerados.

17. **Redacción: la estructura de los cinco reels del estilo B + la guía de Jaime (09-11-2026).** Jaime, con su guía de
   redacción: «mantén tu estructura de los 5 ejemplos que hemos visto de stickman, pero aplica esto a la redacción,
   guionización y narrativa… mézclalo con la forma de estructura desarrollada en los 5 ejemplos, no solo esto. Lo mejor
   de ambos». Está en `docs/REDACCION.md`: el molde de `docs/SISTEMA-LISTA.md` (gancho con número, lista, objeto que se
   convierte en la moneda siguiente, resumen y cierre) manda en la estructura; cada frase sigue la guía (idea en ≤ 12
   palabras, monólogo seguido y leído en voz alta antes de cortar subtítulos, lo nuevo al final, cada frase retoma la
   anterior, nada de «Pero / Además / En cambio» al empezar, sin calcos ni muletillas, un «por eso» reconocible, giro
   hacia la mitad, cierre que vuelve al gancho y envío a alguien reconocible). Completa `docs/CASTELLANO.md` (regla 16).
   `herramientas/redaccion.py` tiene que decir `ok` antes de la voz. Jaime: «con cifras sin problema y ok a lo de la
   voz»: cifras sí (comparadas, con su unidad y su origen dentro de la frase), y la voz lee la frase entera
   (`herramientas/voz.py`: « / » parte subtítulos dentro de una toma; `"join": true` une una línea con la siguiente).
   Error mío del 09-11: apliqué la guía primero al estilo A y rehíce I1, I3, N5 y N6; Jaime: «no, decía vídeos
   similares a los que te he dado de ejemplo hoy de stickman en 2D». Esos cuatro se han devuelto a como estaban.

18. **Lector en frío antes de la voz (09-11-2026).** Jaime: «falta un revisor. Si un revisor lee el guion de lo que el
   narrador narra, ¿entendería el vídeo? Yo creo que no». Quien escribe el guion no puede juzgarlo: ve las escenas en la
   cabeza. Desde ahora cada guion pasa por un **lector en frío**: `python3 herramientas/lector.py reels/ID` da el encargo y
   se le pasa a un agente nuevo (uno por reel, sin contexto, sin imágenes y sin la opinión de quien escribió). Solo oye
   la voz. Su informe se guarda en `reels/ID/lector.md`. No hay voz ni escena hasta que el lector resume el vídeo como la
   idea del guion, no marca frases que no se entiendan solo oyendo y pone 8 o más; tras reescribir, se repite con otro
   lector nuevo. Va después de `redaccion.py` y antes de `voz.py`.
   Lo que reescribe o propone un lector en frío vuelve a pasar por un **corrector nativo nuevo** antes de enseñarlo: los
   lectores juzgan si se entiende, no si suena a España (L24, 14-11: «Divide 72 entre lo que te renta al año», propuesta
   de un lector; Jaime: «esto no es español castellano»).

19. **Castellano nativo, desde la situación, con corrector nativo (10-11-2026).** Jaime, sobre «lo primero que pagas eres
   tú»: «ese tipo de expresiones son inaceptables… no parecen español nativo». Causa: el guion partía del concepto en
   inglés (*pay yourself first*) y se «traducía»; las listas de calcos y `redaccion.py` solo cazan palabras sueltas, y el
   lector en frío mira si se entiende, no si suena a España. Flujo nuevo, en este orden: (1) antes de escribir, contar la
   **situación** reconocible de aquí («cobras el 28 y el 15 ya vas justo») y sacar las
   frases de ahí, nunca del nombre inglés de la técnica; (2) `redaccion.py`; (3) **corrector nativo**:
   `python3 herramientas/corrector.py reels/ID` → agente nuevo que marca toda frase que un narrador nativo de España no
   diría así y escribe cómo la diría (en registro de narrador, regla 23); lo que marca se cambia por su versión (quien escribe no decide que «está
   bien») y se repite con otro corrector hasta que no marque nada; informe en `reels/ID/corrector.md`; cada calco nuevo
   va a la lista de `docs/CASTELLANO.md`; (4) lector en frío (regla 18); (5) se enseña el guion a Jaime en texto.

20. **Las frases de un personaje van en bocadillo, no en la voz (10-11-2026).** Jaime, sobre L5: «"Son 1.200 €" y otro
   tipo de bocadillos de los usuarios no parece que tengan que ser parte de la narración y su voz, ya que rompen hilo».
   La voz solo narra («Número dos: di tu precio y cállate»); lo que dice o piensa un personaje («Son 1.200 €», «Me lo
   merezco», «Lo tienes el jueves») va en `reel.json` → `bocadillo` de la línea y en la escena como bocadillo (o nube)
   del muñeco, en pantalla y sin voz, a la vez que el narrador lo presenta. El subtítulo lleva solo la narración. Solo
   las citas que dice el propio narrador (la del envío final: «Mándaselo a quien dice "mañana lo hago"») siguen en la
   voz. `redaccion.py` avisa de comillas en la voz fuera de la última línea.

21. **Efectos de sonido, muy importantes (10-11-2026).** Jaime: «faltan efectos sonoros, es muy muy importante». Causa: en
   los vídeos del estilo B `sonido.py` fallaba (el `python3` del sistema no tiene `soundfile`) y `render.js` seguía sin
   efectos. Ahora `render.js` usa el Python del venv y **se para** si no hay efectos: nunca se entrega un vídeo sin ellos.
   Los efectos se oyen (casi no se agachan bajo la voz; la cama sí) y hay uno por cada cosa que pasa: pop al entrar,
   tick en cada palabra amarilla, contador que sube de tono, latigazo en la transición, whoosh en lo que vuela, moneda,
   brillo en destellos y barridos, golpe en los temblores, impacto en el gancho, campanita en el confeti.

22. **Publicar en @fase.zer0 (10-11-2026).** Jaime: «publica en fase.zer0 el vídeo. ya». Cuenta @fase.zer0 (página
   «Fase Zero»), token `META_PAGE_TOKEN_3D`. `python3 herramientas/publicar.py reels/ID --video out/ID.mp4 --texto "…"
   [--url URL] --publicar` (sin `--publicar`, simulacro). La subida directa da `ProcessingFailedError`: se re-codifica a
   `publicados/ID.mp4`, se sube a esta rama y se publica con `--url` de raw.githubusercontent.com. Queda en
   `publicados.jsonl`. Voz de las listas (estilo B): ElevenLabs `eEyWolF7iBpMA65GbtAm` (`voz.py --eleven`).
   **L1 publicado el 10-11:** https://www.instagram.com/reel/DfksplFkqC9/ · **L2 publicado el 11-11:** https://www.instagram.com/reel/DfmIf8dAB1C/ · **L4 publicado el 11-11:** https://www.instagram.com/reel/DfnAT6FCcS5/ · **L5 publicado el 12-11:** https://www.instagram.com/reel/DfoyNbEDmN9/ · **L14 publicado el 12-11:** https://www.instagram.com/reel/Dfp2V7nIedO/ · **L18 publicado el 13-11:** https://www.instagram.com/reel/DfrtsqcANCF/ · **L19 publicado el 14-11:** https://www.instagram.com/reel/DfuEeSaki4D/ · **L23 publicado el 15-11:** https://www.instagram.com/reel/DfwSSFGFRCr/ · **L24 publicado el 16-11:** https://www.instagram.com/reel/Dfy4a8ik-t8/ · **L26 publicado el 16-11:** https://www.instagram.com/reel/DfzwEKxCgP1/ · **L27 publicado el 17-11:** https://www.instagram.com/reel/Df1dMs9FFQX/ · **L25 publicado el 17-11:** https://www.instagram.com/reel/Df2u3s-D-6U/ · **L28 publicado el 18-11:** https://www.instagram.com/reel/Df4IsWjJYMB/ · **L29 publicado el 18-11:** https://www.instagram.com/reel/Df5GP6OADHz/ · **L30 publicado el 19-11:** https://www.instagram.com/reel/Df6rBMDAkZ7/ · **L31 publicado el 19-11:** https://www.instagram.com/reel/Df7uRFaADI4/ · **L32 publicado el 20-11:** https://www.instagram.com/reel/Df9ZhrDCfMJ/ · **L33 publicado el 21-11:** https://www.instagram.com/reel/DgAGTykiCNO/ · **L34 publicado el 22-11:** https://www.instagram.com/reel/DgCaYh5mvGz/ · **L35 publicado el 22-11:** https://www.instagram.com/reel/DgDnnSZCjpS/ · **L36 publicado el 23-11:** https://www.instagram.com/reel/DgFIuKcCR-2/ · **L37 publicado el 23-11:** https://www.instagram.com/reel/DgGN0qiDkTf/ · **L38 publicado el 24-11:** https://www.instagram.com/reel/DgHgWoZiJLM/ · **L39 publicado el 25-11:** https://www.instagram.com/reel/DgKUfu_Av9v/ · **L40 publicado el 26-11:** https://www.instagram.com/reel/DgMzAIuhczu/ · **L41 publicado el 26-11:** https://www.instagram.com/reel/DgNygO0z9Ws/ · **L42 publicado el 27-11:** https://www.instagram.com/reel/DgPqglbqqQg/ · **L55 publicado el 29-11:** https://www.instagram.com/reel/DgUnu_-ha-p/ · **L61 publicado el 29-11:** https://www.instagram.com/reel/DgVVliQOfvf/ · **L57 publicado el 30-11:** https://www.instagram.com/reel/DgW_9Dfij2j/ · **L49 publicado el 30-11:** https://www.instagram.com/reel/DgYEL6JpCnX/ · **L53 publicado el 01-12:** https://www.instagram.com/reel/DgZmkt9NqXC/ · **L56 publicado el 01-12:** https://www.instagram.com/reel/DgagUu4BveE/ · **L52 publicado el 02-12:** https://www.instagram.com/reel/DgcIeHmPQq3/ · **L58 publicado el 03-12:** https://www.instagram.com/reel/DgfUsf_hgsC/ · **L54 publicado el 03-12:** https://www.instagram.com/reel/Dgf4p54y1Es/ · **L62 publicado el 04-12:** https://www.instagram.com/reel/DghmdUzP-Sw/ · **L80 publicado el 05-12:** https://www.instagram.com/reel/Dgj9oQ0BzUq/ · **L86 publicado el 06-12:** https://www.instagram.com/reel/DgnNrrwv0yg/ · **L68 publicado el 07-12:** https://www.instagram.com/reel/DgpOCgZhNpO/ · **L74 publicado el 08-12:** https://www.instagram.com/reel/Dgrm4YaJUO-/ · **L72 publicado el 08-12:** https://www.instagram.com/reel/DgskestTuU2/ · **L73 publicado el 09-12:** https://www.instagram.com/reel/DguknJyt4vD/ · **L43 publicado el 09-12:** https://www.instagram.com/reel/DgvYfx9hBo3/ · **L48 publicado el 10-12:** https://www.instagram.com/reel/DgwuSduznLg/ · **L63 publicado el 10-12:** https://www.instagram.com/reel/DgxZwB6BaGo/ · **L78 publicado el 10-12:** https://www.instagram.com/reel/Dgx5J-atl0b/ · **L51 publicado el 11-12:** https://www.instagram.com/reel/DgzTTuPRv4B/ · **L50 publicado el 12-12:** https://www.instagram.com/reel/Dg2J2oHBPMg/ · **L44 publicado el 13-12:** https://www.instagram.com/reel/Dg4228btC_J/ · **L45 publicado el 13-12:** https://www.instagram.com/reel/Dg5i9xmTkvN/ · **L47 publicado el 14-12:** https://www.instagram.com/reel/Dg7RR2uyUCi/ · **L77 publicado el 14-12:** https://www.instagram.com/reel/Dg752LfpgC7/ · **L59 publicado el 15-12:** https://www.instagram.com/reel/Dg9WCKvOJOx/ · **L67 publicado el 15-12:** https://www.instagram.com/reel/Dg-g4-9RNLd/ · **L70 publicado el 16-12:** https://www.instagram.com/reel/DhAy-k9B0Nx/ · **L82 publicado el 17-12:** https://www.instagram.com/reel/DhB5FVRhvNS/ · **L108 publicado el 17-12:** https://www.instagram.com/reel/DhDv4iGJ1IP/ · **L69 publicado el 18-12:** https://www.instagram.com/reel/DhFw9HsCptg/ · **L46 publicado el 19-12:** https://www.instagram.com/reel/DhITKZvztmZ/ · **L76 publicado el 20-12:** https://www.instagram.com/reel/DhLLGr9RdJW/ · **L81 publicado el 21-12:** https://www.instagram.com/reel/DhMKcPtzymE/ · **L105 publicado el 21-12:** https://www.instagram.com/reel/DhOKW22hr-C/ · **L60 publicado el 21-12:** https://www.instagram.com/reel/DhOLhswA72c/ · **L96 publicado el 22-12:** https://www.instagram.com/reel/DhP2-FwJnPg/ · **L64 publicado el 23-12:** https://www.instagram.com/reel/DhTRsiyBf1F/ · **L65 publicado el 24-12:** https://www.instagram.com/reel/DhVD_hmB42k/ · **L95 publicado el 24-12:** https://www.instagram.com/reel/DhVE4fjxYcZ/ · **L109 publicado el 25-12:** https://www.instagram.com/reel/DhY528gBuwD/ · **L111 publicado el 26-12:** https://www.instagram.com/reel/DhaVTORqKqv/ · **L112 publicado el 27-12:** https://www.instagram.com/reel/Dhc55XyKYgA/ · **L114 publicado el 27-12:** https://www.instagram.com/reel/DhdoacyIKWb/ · **L113 publicado el 28-12:** https://www.instagram.com/reel/DhgVbkxgi-x/ · **L128 publicado el 29-12:** https://www.instagram.com/reel/DhhiQp2P3nm/ · **L121 publicado el 29-12:** https://www.instagram.com/reel/Dhim9e4vO-J/ · **L120 publicado el 30-12:** https://www.instagram.com/reel/DhkHCUrRSA4/ · **L122 publicado el 30-12:** https://www.instagram.com/reel/DhlLrHvB80D/ · **L130 publicado el 31-12:** https://www.instagram.com/reel/Dhmrz7rgN9N/ · **L84 publicado el 31-12:** https://www.instagram.com/reel/DhnwfzKiVz0/ · **L94 publicado el 01-01:** https://www.instagram.com/reel/DhpQnjRhO5q/ · **L119 publicado el 01-01:** https://www.instagram.com/reel/DhqVSDnh1ns/ · **L136 publicado el 02-01:** https://www.instagram.com/reel/Dhr1ZBbhu5M/ · **L139 publicado el 02-01:** https://www.instagram.com/reel/Dhs6EIWhX48/

23. **Narrativo no es informal (11-11-2026).** Jaime, sobre las propuestas del corrector para L2 («a mala leche», «dura lo
   que le dejes», «te la lían»…): «las propuestas hacen del vídeo demasiado informal. Castellano y narrativo no quiere decir
   informal». El registro es el de un buen divulgador en la radio: castellano de España natural y cuidado; ni coloquial ni de
   bar («curro», «te la lían», «a mala leche», «en serio», «mola») ni escrito o de manual. El corrector nativo
   (`corrector.py`) juzga con ese criterio y nunca propone algo más informal que el original; lo que proponga en registro
   coloquial no se aplica. Ya no se usa «como se lo contarías a un amigo en un bar».
   Y lo que Jaime aprueba palabra a palabra no lo retoca ningún corrector: se usa tal cual (L2, 11-11: «usa el que te
   dije y aprobé»).

24. **Guiones que enganchen y den autoridad: guardados, interacción y seguidores (14-11-2026).** Jaime: «necesito que
   estén enfocados a generar guiones que enganchen, conceptos que aporten valor, que aumenten los guardados, engagement,
   valor percibido, autoridad, y por tanto, me sigan». Las listas de consejos sueltos (dormir mejor, el móvil, repasar la
   semana) no bastan. Cada idea nueva tiene que llevar, además del molde de la regla 17:
   (a) **gancho con tensión en los dos primeros segundos**: una cifra que sorprende o una afirmación que contradice lo que
   el espectador cree («Ese capricho de 120 euros no cuesta 120 euros»), nunca una situación plana;
   (b) **un concepto con nombre o un mecanismo** que el espectador no conocía (la regla del 72, el efecto Diderot, el coste
   hundido, el ancla de precio): eso da autoridad y es lo que se cuenta luego a otros;
   (c) **una herramienta que se pueda reutilizar** (una fórmula, una cuenta, tres preguntas, un reparto): es lo que hace que
   se guarde;
   (d) **cifras comprobadas** en la propia sesión, con su supuesto dicho en la frase;
   (e) **cierre que pide guardar o enviar** a alguien concreto («Guárdalo para la próxima vez que…» o «Mándaselo a…»).
   Las ideas se puntúan con esos cinco criterios antes de proponerlas (`docs/IDEAS-2026-11-14.md`).

25. **Formato de los publicados + concepto en una frase; pocas rondas (14-11-2026).** Jaime, sobre L23-L32 tras cuatro
   rondas de correctores y lectores: «lo has cambiado bastante con respecto a los guiones originales que ya funcionaban,
   ¿no?» (entre un 27 % y un 76 % de palabras cambiadas). Elegió «3, mezcla»: la estructura de L1-L19 (gancho, lista
   desde el principio con «La primera: …», cierre que vuelve al gancho y «Mándaselo a…» a alguien concreto) y, de la
   regla 24, el concepto con nombre o la historia que da autoridad **en una sola frase** antes de la lista. Desde ahora,
   **un corrector nativo y un lector en frío por guion, una vez**: solo se cambia lo que sea un error (calco, frase que
   no se entiende oyéndola, dato mal); los cambios de gusto entre correctores (Guarda/Guárdate, «se acerca» / «se queda
   cerca») no se aplican, porque cada ronda deshace la anterior y el guion se aleja del que funcionaba.

26. **Cadena automática (11-11-2026; en `main` era la regla 24).** Jaime: «Necesitamos generar un sistema automatizado que permita generar videos,
    revisarlos, iterarlos, dar el ok a la voz de pago, y publicar 2x diaria de forma automatizada». Está en
    `docs/PIPELINE.md`: una sesión programada escribe y corrige reels (2 al día, con redacción, corrector nativo y lector
    en frío como siempre); GitHub Actions hace la previa Kokoro, `redaccion.py`, los inspectores, el render, la voz de
    ElevenLabs y la publicación en @fase.zer0 (13:00 y 20:00, Madrid); Jaime decide con órdenes en la issue de cada reel
    (`/ok-voz`, `/publicar`, `/cambios …`, `/ok-todo`). La regla 4 sigue igual: la voz de pago solo tras `/ok-voz` con
    la cifra de caracteres a la vista, y nada se publica sin `/publicar` u `/ok-todo`. Una sesión solo puede poner un
    reel en `guion`; nunca en `aprobado` ni `voz_ok`. Estado de cada reel: `reels/ID/estado.json`; resumen: `docs/PANEL.md`.
    Las tomas de ElevenLabs (`voice/tomas/*.wav`) se guardan en la release `reel-ID` para no pagarlas dos veces.

27. **Se descartan todos los vídeos 3D (11-11-2026).** Jaime: «DESCARTAMOS TODOS LOS VIDEOS CON ANIMACIONES 3D. NOS
    QUEDAMOS CON LAS ÚLTIMAS QUE HEMOS IDO GENERANDO, ESTÁN FUNCIONANDO MUY BIEN» y «EN FASE ZER0 VAN LOS QUE HEMOS IDO
    PREPARANDO, COMO LOS DOS ÚLTIMOS QUE HEMOS SUBIDO, DEL PERSONAJE ANIMADO AMARILLO». Solo se produce el estilo B
    (L1 y L2 son el modelo). B1, E1, I1, I3, N5 y N6 quedan en `descartado`; el motor 3D se conserva solo como código.
    Las reglas 6-13 aplican al 3D y ya no rigen la producción, salvo lo que sea general (inspectores, claridad, sonido).

28. **fase.zer0 y crecimiento.ai no se mezclan (11-11-2026).** Jaime: «NO QUIERO MEZCLAR NADA DE LO QUE VA EN
    CRECIMIENTO.AI CON LO DE FASE.ZER0». Refuerza la regla 1: ni formatos, ni vídeos, ni guiones, ni ideas, ni
    métricas, ni código de una cuenta pasan a la otra.

29. **Panel de control (11-11-2026).** Jaime: «necesito una interfaz visual y panel de control… mejorado si lo ves
    necesario». `panel/index.html`, publicado en GitHub Pages (https://jaimefdez14.github.io/reels-3d/) por
    `.github/workflows/panel.yml`. Lee `docs/panel.json` (lo escribe `pipeline.py panel` en cada paso) y las ejecuciones
    de Actions; los botones mandan las mismas órdenes que la issue (`/ok-voz`, `/publicar`, `/cambios …`, ideas
    `/ok`/`/no`) y lanzan «publicar ya» o «rehacer previas», con un token de GitHub de Jaime guardado solo en su
    navegador. Hecho desde cero: nada del panel de crecimiento.ai (regla 28). Todo lo nuevo que deba verse en el panel
    va en `panel_json()` de `herramientas/pipeline.py`.

30. **Lo que cuesta dinero o está terminado se guarda en git el mismo día (28-12-2026).** El contenedor se borra y se
    perdieron los MP4 y las tomas de ElevenLabs de nueve reels, porque `.gitignore` excluye `*.wav` y `out/`. Desde ahora,
    nada más grabar: `git add -f reels/ID/voice/tomas/*.wav`; nada más renderizar y revisar: MP4 en `listos/ID.mp4`. Y push.

31. **Tanda de 30 antes de que caduquen los créditos (28-12-2026).** Jaime: «Mañana acaban mis créditos de 11 Labs…
    necesito los próximos 30 vídeos con mayor posibilidad de que se vuelvan virales… de manera autónoma… sin ningún tipo de
    interacción conmigo. Genera todos». Vale como OK a la voz de pago de esos 30 (con la cifra de caracteres dicha antes de
    grabar), no a publicarlos: cada publicación sigue necesitando su OK. Selección en `docs/TANDA-30-2026-12-28.md`.
    **Terminada el 28-12:** los 30 están en `listos/`, con voz y sin publicar. Para publicar, se sigue el orden de ese documento.
32. **Dos al día, programados, del 29-12 al 12-01 (28-12-2026).** Jaime: «puedes programar 2 por día durante los próximos 15
    días? y asegurarte de que van a salir?». Es su OK para publicar los 30 de la regla 31. Calendario en `calendario.json`
    (08:24 y 18:24, Madrid); lo ejecuta `python3 herramientas/programado.py` desde un aviso programado a las 08:24, 09:24, 18:24 y
    19:24 (los segundos son de repuesto). El script no repite, publica como mucho uno por vez, deja 3 h entre dos y anota el enlace
    en la regla 22. Si Jaime quiere cambiar el orden o parar uno, se edita `calendario.json`. No publicar a mano otro de esa lista sin
    pasar por el script.
33. **La biografía manda en el perfil (29-12-2026).** Jaime rechazó unas destacadas sacadas de las métricas (Jefes, Hipoteca, Sueldo):
    «no son representativas de lo que quiero con la cuenta, revisa la bio». La bio es «Negocios, hábitos y emprendimiento. Clips diarios
    para ayudarte en tu Fase Zero de crecimiento.»: la cuenta es para quien empieza algo. Las destacadas, los reels fijados y la
    presentación parten de esos temas; las métricas ayudan a elegir ejemplos, no a cambiar de qué va la cuenta. La bio no se toca.
    Propuesta pendiente de su OK: Fase Zero, Hábitos, Emprender, Negocios y Crecer.

## Pendiente de Jaime

- Para la cadena (regla 26): fusionar con `main`; secretos de Actions `ELEVENLABS_API_KEY` y `META_PAGE_TOKEN_3D`;
  activar la sesión programada con el prompt de `docs/PIPELINE.md`.
- Panel (regla 29): Settings → Pages → Source «GitHub Actions» (una vez) y crear el token del panel.
- Ver el boceto B1 (`reels/B1`, sin voz, tiempos simulados) y decir qué cambia del estilo antes de hacer el primer
  reel completo.
- Estilo B: ver L1-L5 rehechos con la regla 17 (cierre con envío en vez de «sígueme»; L3 nuevo). Las cifras ya están
  resueltas (sí); queda el punto 3 de `docs/SISTEMA-LISTA.md` §6 (la voz interior como frase entrecomillada).
- Las decisiones de `docs/SISTEMA-3D.md` §7 ya no chocan con ninguna regla aquí: la paleta de la referencia, 45-60 s
  con densidad alta, efectos de sonido por transición, libro opcional y cierre «Envíaselo a…» son la norma de esta
  repo salvo que Jaime diga lo contrario.

## Estado (09-11-2026)

- Motor con suelo, dos personajes (héroe con contorno y brazo, interlocutor con cara), multitud, bocadillo (con
  tachado), nube de pensamiento, tarjeta de perfil y campo de tarjetas, anillo, flecha, línea de atención, contador
  de barras, puerta y mesa; cámara esférica con presets `wide/medium/close` y keyframes; inversión de fondo;
  titulares palabra a palabra con marcador amarillo y palabra en rojo. Render a ~4 fps de captura (≈ 4 min por reel de 30 s).
- 09-11: el encuadre automático cuenta los anillos alrededor de un personaje; `inspeccionar_px.js` avisa también de
  temporizadores, etiquetas, cruces, contadores y flechas cortados por el borde o casi fuera de plano.
- Falta: voz (Kokoro y ElevenLabs con tiempos por palabra → `timing.json`), sonido (cama y SFX), publicador,
  revisiones automáticas (`docs/SISTEMA-3D.md` §5), letras gigantes extruidas y más objetos.
