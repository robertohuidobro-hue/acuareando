# ACUAREANDO Android

Inicio del camino a app Android con anuncios.

## Decisiones tomadas

- Nombre: ACUAREANDO
- Lema: Cuida tu acuario y colecciona peces de todos los mares
- Orientación: vertical
- Peces: semirreales, reconocibles, más pequeños para que respiren
- Acuarios: ocho, uno por mar
- Desbloqueo: jugando con niveles/minijuegos, o con Mareando + IA y marca dorada
- Publicidad: banner discreto, vídeos recompensados voluntarios e intersticial limitado
- Avisos: huevos, hambre, cristal, reto, pez raro, racha y Mareando, con silencio nocturno y tope diario

## Camino técnico recomendado

1. Empaquetar el juego web con Capacitor.
2. Integrar AdMob en modo prueba: banner, recompensado e intersticial.
3. Consentimiento europeo con UMP antes de anuncios personalizados.
4. Avisos locales para huevos/cuidados y push solo con permiso.
5. Publicar en Google Play con API objetivo 36 o superior.

## Estado

Este es el kit inicial. Todavía no es la app Android compilada: falta portar el código del prototipo al proyecto, instalar Android Studio/JDK en el equipo de compilación, crear cuentas AdMob/Play si no existen y probar en móviles Android reales.
