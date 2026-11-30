TV ECUADOR MAX — WEB (ESTABILIDAD DE STREAM)

Se conserva la aplicación web anterior: no es Android ni APK.
YouTube y redirecciones externas no se usan.

Mejoras en el reproductor:
- HLS.js con buffer ampliado y parámetros de recuperación.
- Reintentos de carga de manifiesto, segmentos y niveles.
- Recuperación de errores de red y medios.
- Detector de señal congelada (sin avance de video).
- Reintenta la fuente actual y, si hay fuentes adicionales configuradas, prueba una fuente alternativa.
- Si todas las fuentes fallan, muestra aviso y botón de reintento sin abrir sitios externos.

Limitación: estas mejoras no pueden arreglar streams apagados, bloqueados, georrestringidos, con CORS, o URLs que hayan caducado. Las URLs del catálogo no han sido comprobadas en vivo en esta actualización.
Abrir index.html en un navegador moderno o alojar la carpeta en HTTPS para compatibilidad óptima.
