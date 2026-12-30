# Navidades · homenaje de fan

Página React de una sola pantalla con scroll, inspirada en el álbum **Navidades** (2006) de Luis Miguel y las celebraciones de fin de año.

## Portada del disco

Ruta de la portada: `src/assets/imagenes/Navidades Luis Miguel.webp`

![Portada del álbum Navidades de Luis Miguel](<src/assets/imagenes/Navidades Luis Miguel.webp>)

## Arranque

```bash
npm install
npm run dev
```

## Personalización rápida

Los recursos usados están organizados en `src/assets/imagenes` y `src/assets/iconos`.

En `src/main.jsx`:

- Cambia `imagenDestacadaPrincipal` por la ruta/import de la foto destacada. Las fotos incluidas se sirven en `.webp` para reducir peso.
- Cambia `ENLACE_ALBUM` dentro de `src/components/SeccionMusical.jsx` si quieres sustituir el enlace oficial del álbum.

La postal usa siempre la portada WebP del álbum, cambia de diseño según la ocasión y se genera en el cliente con Canvas. El reproductor del vinilo usa los cinco audios locales mediante Web Audio API. La página no es oficial, no está afiliada a Luis Miguel ni a Spotify, y no contiene letras de canciones.
