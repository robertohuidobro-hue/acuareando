# ACUAREANDO — Plan para app Android con anuncios

Preparado para Roberto, 12 de diciembre de 2026.

## La idea en una frase

ACUAREANDO es un juego casual de acuarios por mares que funciona solo, sin Mareando, y gana dinero con banners discretos y vídeos recompensados que el jugador elige ver para conseguir cosas. Quien además usa Mareando puede identificar su captura real con IA y desbloquear ese pez con marca dorada.

## Qué ya tenemos

- Prototipo jugable en vertical con peces más pequeños.
- Ocho acuarios, uno por mar, con fondo propio y decoraciones que se van llenando.
- 32 especies semirreales reconocibles sin leer el nombre.
- Alimentar con bote y comida visible; limpiar frotando el cristal.
- Dos vías de desbloqueo: Mareando + IA con marca dorada, o niveles, monedas y minijuegos.
- Minijuegos: reto de burbujas, Memoria de especies y ¡A comer!
- Identidad personalizada de carta náutica y libreta de puerto.

## Publicidad: cómo debe funcionar

### 1. Banners

- Banner pequeño en la parte baja de pantallas de menú, colección y mares.
- Nunca encima del acuario principal, de los botones de alimentar/limpiar ni durante un minijuego.
- Es el ingreso constante, pero el que menos paga. No debe estropear el juego.

### 2. Vídeos recompensados

Son el ingreso importante. El jugador los elige porque gana algo claro:

- Comida especial y peces contentos al instante.
- Limpiar el cristal rápido.
- Abrir un huevo raro.
- Doblar las monedas del reto.
- Tiempo extra o pista en minijuegos.
- Descuento en una decoración o en un pez.
- Continuar el reto de hoy si fallas.

Regla de oro: cada botón dice qué ganas antes de ver el vídeo. Nada de vídeos sorpresa.

### 3. Intersticiales

- Solo en pausas naturales: al terminar un minijuego o al cambiar de acuario varias veces.
- Con límite de frecuencia, por ejemplo máximo uno cada pocos minutos y nunca al abrir la app.
- Si se abusa, la gente borra el juego y se pierde más de lo que se gana.

### 4. Quitar anuncios

- Compra opcional para quitar banners e intersticiales.
- Los vídeos recompensados se quedan, porque son voluntarios y dan premios.

## Tecnología recomendada

Dos caminos sensatos:

1. **Capacitor + web actual**: aprovechar el prototipo, empaquetarlo como app Android y añadir AdMob con un plugin mantenido. Camino más rápido para validar si la gente juega y vuelve.
2. **Flutter o nativo Kotlin**: mejor rendimiento y control a largo plazo, pero rehacer el juego cuesta más tiempo.

Recomendación: empezar con Capacitor para salir pronto, medir retención e ingresos, y reescribir solo si el juego demuestra que merece la inversión.

Requisitos técnicos a cumplir:

- App nueva en Google Play orientada a Android 16, API 36 o superior, según el requisito vigente desde el 31 de agosto de 2026.
- Cuenta de AdMob y unidades de anuncio separadas: banner, recompensado e intersticial.
- Consentimiento en Europa con UMP de Google antes de cargar anuncios personalizados.
- Anuncios de prueba durante el desarrollo; nunca pulsar anuncios reales propios.
- Archivo `app-ads.txt` en el dominio cuando la app esté publicada.
- Política de privacidad pública, sección de seguridad de datos en Play Console y clasificación por edades coherente con anuncios y compras.
- Analítica básica: instalaciones, usuarios diarios, retención día 1/7/30, vídeos vistos por usuario e ingresos por usuario.

## Conexión con Mareando

- Fase 1: flujo simulado ya presente en el prototipo.
- Fase 2: enlace entre cuentas o código de vinculación entre Mareando y Acuareando.
- Fase 3: la IA de Mareando identifica la captura, Acuareando recibe especie, fecha y confianza, y desbloquea el pez con marca dorada.
- Nunca enviar pesquero exacto al juego. Solo especie y, si el jugador quiere, zona general.

## Publicación en Google Play

1. Comprobar marca ACUAREANDO y dominios antes de invertir en lanzamiento.
2. Ficha con icono, capturas verticales, vídeo corto y descripción clara: acuario, peces de todos los mares, minijuegos y captura real opcional con Mareando.
3. Prueba interna con conocidos.
4. Si la cuenta personal de desarrollador es posterior al 13 de noviembre de 2023, prueba cerrada con al menos 12 testers durante 14 días continuos antes de pedir producción.
5. Lanzamiento gradual, responder reseñas y corregir fallos la primera semana.
6. Promoción cruzada: Mareando recomienda Acuareando y Acuareando recomienda Mareando, sin obligar a nadie.

## Orden de trabajo

### Semana 1: cerrar el juego

- Pulir acuarios, peces, decoraciones y minijuegos.
- Equilibrar monedas: que desbloquear cueste lo justo y el vídeo recompensado merezca la pena.
- Dejar banners y vídeos simulados colocados como irían de verdad.

### Semana 2: app Android

- Empaquetar con Capacitor, icono, pantalla de carga y firma de la app.
- Integrar AdMob en modo prueba y consentimiento UMP.
- Probar en varios Android reales, no solo en el navegador.

### Semana 3: prueba cerrada

- Subir a Play Console, completar privacidad, seguridad de datos y clasificación.
- Reunir testers y recoger fallos y opiniones.
- Medir si la gente vuelve al día siguiente. Sin retención, no hay ingresos.

### Semana 4: lanzamiento

- Activar anuncios reales solo cuando la app esté aprobada y `app-ads.txt` publicado.
- Lanzar primero en España y países hispanohablantes.
- Vídeos cortos diarios: un pez nuevo, un acuario llenándose, una captura real que entra dorada.

## Qué medir antes de gastar más

- Retención día 1 y día 7.
- Minutos por sesión y sesiones por día.
- Vídeos recompensados por usuario y día.
- Porcentaje de jugadores que desbloquean su segundo acuario.
- Ingreso por usuario diario. Con pocos usuarios será céntimos; el juego crece por retención y por Mareando, no por meter más anuncios.

## Riesgos a evitar

- Demasiados anuncios: mata la retención.
- Peces genéricos o fondos vacíos: mata la primera impresión.
- Prometer ingresos: la publicidad paga por usuarios que vuelven, no por descargas.
- Usar fotos de capturas sin permiso claro o enseñar pesqueros exactos.
- Publicar sin comprobar marca y sin política de privacidad completa.

## Fuentes oficiales consultadas

- Google AdMob / UMP para Android: https://developers.google.com/admob/android/privacy?hl=es-419
- Requisito de API objetivo de Google Play: https://developer.android.com/google/play/requirements/target-sdk?hl=es
- Pruebas para cuentas personales nuevas de Play Console: https://support.google.com/googleplay/android-developer/answer/14151465?hl=es
