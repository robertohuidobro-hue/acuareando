# ACUAREANDO Android — estado

## Hecho

- Juego web portado a `www/` (sin servidor, partida en localStorage).
- Proyecto nativo Android creado con Capacitor 9: paquete `es.mareando.acuareando`, vertical bloqueado, API objetivo 37.
- Icono de la app generado en todos los tamaños + icono 512 para Google Play (`assets/icono-play-512.png`).
- Ficha de Google Play en borrador (`docs/ficha-google-play.md`).
- Política de privacidad en borrador (`docs/privacidad-borrador.md`), sin datos personales.
- Checklist de lanzamiento (`docs/checklist-lanzamiento.md`).

## Para subirlo a Google Play falta (decisiones/cuentas de Roberto)

1. Elegir el estilo definitivo de peces (prototipos 1–6) y aplicar ese arte a las 32 especies.
2. Cuenta de Google Play Console (si no se usa la misma de Mareando) y cuenta AdMob con unidades banner/recompensado/intersticial.
3. Firmar el AAB de release con una clave de subida guardada a salvo (nunca compartirla).
4. Publicar la política de privacidad en una URL pública (por ejemplo mareando.es/acuareando/privacidad) completando responsable y contacto.
5. Capturas verticales de la app real, clasificación por edades y formulario de seguridad de datos.
6. Prueba interna y, si la cuenta lo exige, prueba cerrada con 12 testers durante 14 días.
7. Integrar AdMob real + consentimiento europeo (UMP) sustituyendo los anuncios simulados, y avisos locales con permiso.

## Nota técnica

La compilación en este equipo usa un repositorio Maven local (`.tools/local-maven`) porque Java no tiene salida directa a internet aquí; en un PC con Android Studio el proyecto compila normal con `./gradlew bundleRelease`.

## APK de prueba compilado

- `acuareando-debug.apk` (4,4 MB) compilado y firmado en modo debug, verificado con apksigner.
- Paquete `es.mareando.acuareando`, versión 1.0 (1), minSdk 26, targetSdk 37, vertical.
- Es para probar en un Android real; no es el AAB de release para Google Play (ese necesita clave de subida propia y AdMob real).
