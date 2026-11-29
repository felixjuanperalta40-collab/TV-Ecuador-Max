TV ECUADOR MAX - PROTOTIPO FUNCIONAL

Incluye interfaz web responsive, reproductor de video, HLS mediante hls.js, canales y videos añadidos por URL, favoritos guardados localmente, búsqueda, pantalla completa.


USO LOCAL
- Abrir index.html en un navegador moderno con conexión a Internet (hls.js se carga desde CDN).
- Click en Agregar contenido, ingresar nombre, tipo y URL de streaming/video autorizado.
- Los datos quedan guardados en el navegador (localStorage); no hay backend ni cuenta.

PUBLICAR
- Subir el contenido de esta carpeta a un host de páginas estáticas (por ejemplo GitHub Pages, Cloudflare Pages o Netlify).
- Para HLS, enlaces .m3u8: hls.js funciona en navegadores compatibles; Safari puede reproducir HLS nativamente.
- Algunos streams bloquean reproducción en sitios externos (CORS, token, DRM, geobloqueo); no es algo que el frontend pueda corregir.

AVISO
Este proyecto no incluye señales, películas ni series. Añade solo URLs cuyo uso y retransmisión estén autorizados. No se incluye servidor de streaming/backend, app nativa Android TV ni contenido comercial licenciado.
