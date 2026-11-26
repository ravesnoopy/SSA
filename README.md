# Cyber Awareness App

Aplicación web estática para una campaña interna de concientización sobre phishing. Está preparada para publicarse en GitHub Pages o ejecutarse localmente.

## Archivos

- `index.html`: estructura y reproductor de YouTube.
- `styles.css`: diseño adaptable y posiciones de las áreas interactivas.
- `app.js`: navegación, copia del correo y acceso al Dashboard.
- `assets/phase1.png`: marco de la fase del video.
- `assets/phase2.png`: aviso «HAS SIDO HACKEADO».
- `assets/phase3.png`: pantalla «Desinstalar y reanudar».

## Flujo

1. Al abrir la app aparece `phase1.png` con el video de YouTube.
2. El video intenta reproducirse automáticamente en silencio. Al terminar, la app cambia a la pantalla de aviso.
3. En la pantalla de aviso, **Cerrar programa** lleva a «Desinstalar y reanudar».
4. **Copiar correo** copia `romeroleonardo82325@gmail.com` al portapapeles.
5. El pequeño control de la esquina superior izquierda solicita la contraseña `4321` y, si coincide, abre una pantalla que muestra únicamente «DASHBOARD».

## Ejecutar localmente

Abre `index.html` en un navegador. Para una prueba más fiel de las funciones del navegador, puedes servir la carpeta con un servidor local, por ejemplo:

```bash
python -m http.server 8000
```

Después visita `http://localhost:8000`.

## Publicar en GitHub Pages

1. Sube el contenido de este ZIP a la raíz de un repositorio de GitHub.
2. En el repositorio, abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Selecciona `main` y `/ (root)`, y guarda.

## Notas importantes

- Los navegadores suelen bloquear la reproducción automática con sonido. Por eso el video se inicia silenciado; el visitante puede activar el audio desde el reproductor.
- La transición automática al terminar el video utiliza la API de YouTube. Debe permitirse la reproducción incrustada del video; si el propietario deshabilitó la inserción, el reproductor no podrá mostrarlo.
- La contraseña `4321` está implementada en JavaScript del lado del cliente. Sirve como bloqueo visual básico, pero **no es seguridad real**: cualquier persona con acceso al código puede verla. No uses este mecanismo para proteger datos o funciones sensibles.
- El botón de «Cerrar programa» navega a la pantalla visual «Desinstalar y reanudar»; no desinstala software del dispositivo.
