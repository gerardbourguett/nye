# Guía para Capturar Transmisiones con Blob URLs

## Contexto del Problema

Las blob URLs como `blob:https://turkmentv.gov.tm/7fe981d3-40a7-4a42-b370-a031bffd69ff` son **referencias temporales** creadas por JavaScript en el navegador. No son URLs reales que puedas usar directamente.

## 🔍 Método 1: Inspeccionar Network (El MÁS Efectivo)

### Pasos:

1. **Abrir DevTools en el sitio web:**
   - Presiona `F12` o click derecho → "Inspeccionar"
   
2. **Ir a la pestaña Network:**
   - Click en "Network" / "Red"
   - Filtrar por tipo: `Media` o `XHR`
   
3. **Recargar la página con el video reproduciéndose:**
   - Presiona `Ctrl+R` o `F5`
   
4. **Buscar el stream real:**
   Busca archivos con estas extensiones:
   - `.m3u8` (HLS - Apple HTTP Live Streaming)
   - `.mpd` (DASH - Dynamic Adaptive Streaming)
   - `.ts` (Transport Stream segments)
   - Archivos grandes de video (`.mp4`, `.webm`)

5. **Copiar la URL real:**
   - Click derecho en el archivo → "Copy" → "Copy URL"
   
### Ejemplo Visual:

```
Network Tab:
├── GET master.m3u8          ← ¡Esta es la URL que necesitas!
├── GET playlist.m3u8
├── GET segment0001.ts
├── GET segment0002.ts
└── ...
```

### Para el caso de Turkmen TV:

La URL blob probablemente está cargando un archivo `.m3u8`. Busca en Network:
```
https://turkmentv.gov.tm/hls/turkmenistan.m3u8
```
o similar.

---

## 🔧 Método 2: Usar Browser DevTools - Sources

### Pasos:

1. **Abrir DevTools → Sources:**
   
2. **Buscar el código JavaScript:**
   - Busca (`Ctrl+Shift+F`) términos como:
     - `createObjectURL`
     - `blob`
     - `MediaSource`
     - `.m3u8`
     - `video.src`

3. **Encontrar la URL original:**
   El código JavaScript revelará la URL real antes de convertirla en blob.

### Ejemplo de código que verías:

```javascript
// El sitio web hace algo así:
fetch('https://example.com/stream/master.m3u8')
  .then(res => res.blob())
  .then(blob => {
    const blobUrl = URL.createObjectURL(blob);
    video.src = blobUrl; // ← Esto genera el blob URL
  });
```

La URL real es: `https://example.com/stream/master.m3u8`

---

## 🛠️ Método 3: Usar Extensiones del Navegador

### Extensiones Recomendadas:

1. **Video DownloadHelper** (Firefox/Chrome)
   - Detecta automáticamente streams
   - Muestra la URL real del stream
   
2. **Stream Detector** (Chrome)
   - Específico para detectar HLS/DASH streams
   
3. **HLS Downloader** (Chrome)
   - Detecta archivos .m3u8 automáticamente

### Uso:
1. Instala la extensión
2. Reproduce el video en el sitio
3. La extensión mostrará la URL real del stream

---

## 💻 Método 4: Usar yt-dlp (Para casos avanzados)

`yt-dlp` es una herramienta de línea de comandos que puede extraer streams de muchos sitios.

### Instalación:

```bash
# Windows (con pip)
pip install yt-dlp

# O descargar el ejecutable
# https://github.com/yt-dlp/yt-dlp/releases
```

### Uso:

```bash
# Obtener información del stream sin descargar
yt-dlp --get-url https://turkmentv.gov.tm/video-page-url

# Listar todos los formatos disponibles
yt-dlp -F https://turkmentv.gov.tm/video-page-url

# Esto te mostrará las URLs reales de los streams
```

---

## 🎯 Método 5: Inspeccionar elemento \<video\>

### Pasos:

1. **Click derecho en el video → Inspeccionar**

2. **Buscar el elemento \<video\>:**
   ```html
   <video src="blob:https://..."></video>
   ```

3. **En la consola JavaScript, ejecuta:**
   ```javascript
   // Obtener todos los videos
   const videos = document.querySelectorAll('video');
   
   // Inspeccionar cada uno
   videos.forEach(v => {
     console.log('Video src:', v.src);
     console.log('Current src:', v.currentSrc);
     
     // Si usa MediaSource
     if (v.srcObject) {
       console.log('MediaSource detected');
     }
   });
   ```

4. **Buscar MediaSource Extensions (MSE):**
   ```javascript
   // Interceptar llamadas a MediaSource
   const originalAddSourceBuffer = MediaSource.prototype.addSourceBuffer;
   MediaSource.prototype.addSourceBuffer = function(mimeType) {
     console.log('MediaSource buffer:', mimeType);
     return originalAddSourceBuffer.apply(this, arguments);
   };
   ```

---

## 📝 Caso Práctico: Turkmen TV

### Investigación Típica:

1. **Visitar:** `https://turkmentv.gov.tm/`

2. **Network Tab → Filter: .m3u8**
   Buscar URLs como:
   ```
   https://turkmentv.gov.tm/hls/tv-channel.m3u8
   https://cdn.turkmentv.gov.tm/live/stream.m3u8
   ```

3. **Tipos de stream comunes en estaciones de TV:**
   - HLS: `.m3u8` (más común)
   - DASH: `.mpd`
   - RTMP: `rtmp://...`
   - WebRTC: Más complejo

---

## ✅ Implementación en Tu Proyecto

Una vez que encuentres la URL real (por ejemplo, un archivo `.m3u8`):

### 1. Agregar a Supabase:

```sql
INSERT INTO streams (
  city,
  country,
  country_code,
  timezone,
  gmt_offset,
  embed_url,
  platform
) VALUES (
  'Ashgabat',
  'Turkmenistan',
  'tm',
  'Asia/Ashgabat',
  18000,
  'https://turkmentv.gov.tm/hls/channel.m3u8',  -- URL real, no blob
  'hls'  -- Especifica que es HLS
);
```

### 2. Tu código ya maneja HLS:

En [`multi-stream-viewer.tsx`](file:///d:/Documents/rr/nye/app/components/multi-stream-viewer.tsx), línea 599:

```typescript
config={{
  file: {
    forceHLS: embedUrl.endsWith('.m3u8'),  // ✅ Ya configurado
    attributes: {
      muted: isMuted,
    },
  },
}}
```

### 3. ReactPlayer + hls.js automáticamente manejan:
- Archivos `.m3u8` (HLS)
- Adaptación de calidad
- Segmentos `.ts`

---

## 🚨 Problemas Comunes y Soluciones

### 1. **CORS (Cross-Origin Resource Sharing)**

**Problema:** La URL m3u8 no carga debido a restricciones CORS.

**Solución:**
- Usar un proxy CORS (para desarrollo):
  ```javascript
  const proxyUrl = 'https://api.allorigins.win/raw?url=';
  const streamUrl = 'https://turkmentv.gov.tm/stream.m3u8';
  const finalUrl = proxyUrl + encodeURIComponent(streamUrl);
  ```

- Mejor solución: Configurar un proxy en tu servidor backend.

### 2. **Geo-restricciones**

**Problema:** El stream solo funciona en ciertos países.

**Solución:**
- Usar VPN o proxy del país específico
- Algunos streams públicos de TV estatal no tienen geo-restricción

### 3. **Autenticación / Tokens**

**Problema:** La URL m3u8 requiere tokens que expiran.

**Indicador:**
```
https://site.com/stream.m3u8?token=abc123&expires=1234567890
```

**Solución:**
- Difícil de resolver automáticamente
- Necesitarías hacer ingeniería inversa del sistema de tokens
- Considera buscar streams oficiales sin autenticación

---

## 🔗 Herramientas Útiles

### Online:
- **HLS.js demo:** https://hlsjs.video-dev.org/demo/
  - Prueba URLs m3u8 para verificar que funcionen
  
### Desktop:
- **VLC Media Player:** Reproduce y muestra detalles de streams
  - Media → Open Network Stream
  - Pega la URL .m3u8
  
- **FFmpeg:** Analiza y convierte streams
  ```bash
  ffmpeg -i https://site.com/stream.m3u8 -c copy output.mp4
  ```

---

## 📚 Recursos Adicionales

### Documentación:
- [HLS Specification](https://datatracker.ietf.org/doc/html/rfc8216)
- [hls.js GitHub](https://github.com/video-dev/hls.js)
- [ReactPlayer Docs](https://github.com/cookpete/react-player)

### Sitios con Streams Gratuitos:
- [Earthcam](https://www.earthcam.com/) - Cámaras en vivo de ciudades
- [YouTube Live](https://www.youtube.com/live) - Muchas estaciones de TV transmiten aquí
- [Livestream APIs](https://api.new.livestream.com/)

---

## 🎬 Ejemplo Completo: De Blob a URL Real

### Antes (No funciona fuera del sitio):
```html
<video src="blob:https://turkmentv.gov.tm/uuid"></video>
```

### Después de investigar:
```html
<video src="https://turkmentv.gov.tm/hls/live/turkmenistan.m3u8"></video>
```

### En tu base de datos:
```json
{
  "id": "turkmen-tv",
  "city": "Ashgabat",
  "country": "Turkmenistan",
  "country_code": "tm",
  "timezone": "Asia/Ashgabat",
  "gmt_offset": 18000,
  "embed_url": "https://turkmentv.gov.tm/hls/live/turkmenistan.m3u8",
  "platform": "hls"
}
```

### Tu ReactPlayer lo renderiza:
```tsx
<ReactPlayer
  url="https://turkmentv.gov.tm/hls/live/turkmenistan.m3u8"
  playing
  controls
  config={{
    file: {
      forceHLS: true
    }
  }}
/>
```

---

## 💡 Tip Final

**La clave está en usar las DevTools del navegador para encontrar la URL real que se está cargando ANTES de que se convierta en blob URL.**

¡Buena suerte capturando esos streams! 🎆
