# 📚 Documentación para Actualizar Datos del Proyecto

Esta guía te ayudará a actualizar todos los datos dinámicos del proyecto #2026Live sin necesidad de conocimientos técnicos profundos.

---

## 📍 1. Mapa 3D - Ciudades y Zonas Horarias

**Archivo:** `app/components/globe-3d.tsx`

### Cómo agregar/editar ciudades:

Busca la sección `majorCities` (línea ~20):

```typescript
const majorCities = [
  { name: "Auckland", lat: -36.8485, lng: 174.7633, offset: 13 },
  { name: "Sydney", lat: -33.8688, lng: 151.2093, offset: 11 },
  // ... más ciudades
];
```

### Para agregar una nueva ciudad:

1. **Obtén las coordenadas:**
   - Ve a [Google Maps](https://maps.google.com)
   - Busca la ciudad
   - Haz clic derecho → "¿Qué hay aquí?"
   - Copia las coordenadas (ejemplo: 40.7128, -74.0060)

2. **Obtén el offset UTC:**
   - Busca "timezone [nombre ciudad]" en Google
   - Ejemplo: New York es UTC-5, Tokyo es UTC+9

3. **Agrega la entrada:**
```typescript
{ name: "Tu Ciudad", lat: 40.7128, lng: -74.0060, offset: -5 },
```

### Campos:
- `name`: Nombre de la ciudad (string)
- `lat`: Latitud (-90 a 90, negativo = Sur)
- `lng`: Longitud (-180 a 180, negativo = Oeste)
- `offset`: Diferencia con UTC (horas, puede ser negativo)

---

## 🎆 2. Celebraciones Históricas (Galería)

**Archivo:** `app/lib/historical-celebrations.ts`

### Estructura de una celebración:

```typescript
{
  id: "unique-id",
  year: 2000,
  city: "Sydney",
  country: "Australia",
  title: "Millennium Celebration",
  description: "Descripción breve",
  highlights: [
    "Punto destacado 1",
    "Punto destacado 2",
    "Punto destacado 3"
  ],
  imageUrl: "https://url-de-imagen.jpg",
  significance: "Por qué fue importante esta celebración",
  attendance: 1000000  // Número de asistentes (opcional)
}
```

### Para agregar una nueva celebración:

1. **Encuentra una imagen:**
   - Busca en [Unsplash](https://unsplash.com) o [Pexels](https://pexels.com)
   - Copia la URL de la imagen

2. **Agrega al array HISTORICAL_CELEBRATIONS:**
```typescript
{
  id: "rio-2016",
  year: 2016,
  city: "Rio de Janeiro",
  country: "Brazil",
  title: "Copacabana Beach Party",
  description: "Más de 2 millones de personas en la playa más famosa de Brasil",
  highlights: [
    "Fuegos artificiales de 20 minutos",
    "Conciertos de samba en vivo",
    "Tradición de saltar 7 olas"
  ],
  imageUrl: "https://images.unsplash.com/photo-copacabana",
  significance: "Una de las mayores celebraciones de playa del mundo",
  attendance: 2300000
},
```

### Recomendaciones:
- Usa años icónicos (2000, 2010, 2020, etc.)
- Varía las ubicaciones geográficas
- Busca eventos con datos de asistencia reales
- Mantén las descripciones entre 1-2 líneas
- 3-5 highlights por celebración

---

## 🌍 3. Tradiciones del Mundo

**Archivo:** `app/lib/traditions-data.ts`

### Estructura de una tradición:

```typescript
{
  id: "unique-id",
  country: "España",
  countryCode: "ES",
  emoji: "🇪🇸",
  title: "Las 12 Uvas de la Suerte",
  description: "Descripción breve de la tradición",
  details: [
    "Detalle específico 1",
    "Detalle específico 2",
    "Detalle específico 3"
  ],
  symbolism: "Qué simboliza o representa",
  continent: "Europe"  // Asia | Europe | Americas | Oceania | Africa
}
```

### Para agregar una nueva tradición:

1. **Investiga la tradición:**
   - Busca tradiciones únicas de Año Nuevo por país
   - Verifica que sean auténticas

2. **Obtén el emoji de la bandera:**
   - Ve a [Emojipedia](https://emojipedia.org)
   - Busca "[país] flag"
   - Copia el emoji

3. **Obtén el código de país (ISO):**
   - Busca "ISO country code [país]"
   - Son 2 letras (ES, JP, BR, etc.)

4. **Agrega al array TRADITIONS:**
```typescript
{
  id: "mexico-grapes",
  country: "México",
  countryCode: "MX",
  emoji: "🇲🇽",
  title: "Comer Uvas y Ropa Interior de Colores",
  description: "Combinan las uvas españolas con ropa interior de colores según deseos",
  details: [
    "12 uvas para cada campanada",
    "Ropa interior roja para amor",
    "Ropa interior amarilla para dinero",
    "Barrer hacia la puerta para expulsar lo malo"
  ],
  symbolism: "Mezcla de tradiciones europeas e indígenas para buena fortuna",
  continent: "Americas"
},
```

### Continentes válidos:
- `Asia`
- `Europe`
- `Americas`
- `Oceania`
- `Africa`

---

## 📺 4. Live Streams de YouTube

**Archivo:** `LIVE_STREAMS.md` (ya existe)

### Cómo actualizar URLs de streams:

**IMPORTANTE:** Los streams deben actualizarse 24-48 horas antes del 31 de diciembre.

1. **Busca en YouTube:**
   - `"New Year 2026 live [ciudad]"`
   - `"NYE 2026 live stream [ciudad]"`

2. **Actualiza en:** `app/components/multi-stream-viewer.tsx`

Busca el array `LIVE_STREAMS` (línea ~10):

```typescript
const LIVE_STREAMS = [
  {
    id: "sydney",
    city: "Sydney",
    country: "Australia",
    flag: "🇦🇺",
    offset: "+11",
    youtubeId: "NUEVO_VIDEO_ID",  // ← Actualiza esto
    thumbnail: `https://img.youtube.com/vi/NUEVO_VIDEO_ID/maxresdefault.jpg`
  },
  // ... más streams
];
```

### Cómo obtener el YouTube ID:

De esta URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`

El ID es: `dQw4w9WgXcQ` (todo lo que viene después de `v=`)

### Canales recomendados por ciudad:

**Sydney:**
- ABC News Australia
- 7NEWS Australia

**Tokyo:**
- NHK WORLD-JAPAN
- Tokyo Live Camera

**Dubai:**
- Dubai Media Office
- Visit Dubai

**London:**
- BBC News
- Sky News

**New York:**
- NBC New York
- Times Square Official Ball

**Los Angeles:**
- KTLA 5 News
- FOX 11 Los Angeles

---

## 🎵 5. Playlist de Audio

**Archivo:** `app/components/audio-player.tsx`

### Estructura de una canción:

```typescript
{
  id: 1,
  title: "Nombre de la Canción",
  artist: "Artista",
  duration: "3:45",
  url: "/audio/archivo.mp3"  // Debe estar en carpeta public/audio/
}
```

### Para agregar música:

1. **Prepara el archivo:**
   - Formato: MP3
   - Bitrate recomendado: 192kbps
   - Nombre de archivo: sin espacios, minúsculas (ej: `auld-lang-syne.mp3`)

2. **Coloca el archivo:**
   - Guárdalo en: `public/audio/`

3. **Agrega al array `TRACKS`:**
```typescript
{
  id: 5,
  title: "Auld Lang Syne",
  artist: "Traditional",
  duration: "4:12",
  url: "/audio/auld-lang-syne.mp3"
},
```

### Recomendaciones:
- Usa música libre de derechos ([Incompetech](https://incompetech.com), [Free Music Archive](https://freemusicarchive.org))
- Mantén archivos < 10MB
- Verifica que la duración sea correcta (mm:ss)

---

## 📊 6. Estadísticas Globales

**Archivo:** `app/components/stats-component.tsx`

Busca el array `stats` (línea ~50):

```typescript
const stats = [
  {
    value: "24",
    label: "Time Zones",
    description: "Around the world",
    icon: Globe,
  },
  // ... más estadísticas
];
```

### Para actualizar:

```typescript
{
  value: "100M+",      // Valor grande y llamativo
  label: "Viewers",    // Etiqueta corta
  description: "Expected worldwide",  // Descripción adicional
  icon: Users,         // Ícono de lucide-react
},
```

### Iconos disponibles (lucide-react):
- `Globe`, `Users`, `Clock`, `PartyPopper`, `Sparkles`, `Trophy`, `TrendingUp`, `Heart`, `Star`, `Zap`

Importa los íconos al inicio del archivo:
```typescript
import { Globe, Users, Clock, PartyPopper } from "lucide-react";
```

---

## 🗺️ 7. Mapa SVG Interactivo

**Archivo:** `app/routes/map.tsx`

### Ciudades del mapa:

Busca el array `cities` (línea ~15):

```typescript
{
  name: "Tokyo",
  x: 75,     // Posición horizontal (%)
  y: 35,     // Posición vertical (%)
  offset: 9,
  color: "sky"
}
```

### Posicionamiento visual:
- `x`: 0 (izquierda) a 100 (derecha)
- `y`: 0 (arriba) a 100 (abajo)
- `color`: "sky" (sky blue), "amber" (dorado), "slate" (gris)

### Ajustar posiciones:

Usa una imagen de mapamundi como referencia:
1. Abre la página `/map` en el navegador
2. Usa las herramientas de desarrollo (F12)
3. Ajusta valores de `x` e `y` en tiempo real
4. Copia los valores finales al código

---

## 🎨 8. Colores del Tema

**Archivo:** `app/app.css`

### Paleta Sky Blue actual:

```css
--sky-500: oklch(0.63 0.15 230);   /* Primary - Sky blue principal */
--sky-400: oklch(0.72 0.13 220);   /* Lighter - Sky blue claro */
--sky-600: oklch(0.56 0.17 235);   /* Darker - Sky blue oscuro */
```

### Para ajustar colores:

1. **Mantén el formato OKLCH:**
   - Primer valor: Luminosidad (0-1)
   - Segundo valor: Croma/saturación (0-0.4)
   - Tercer valor: Matiz (0-360)

2. **Usa generador OKLCH:**
   - [OKLCH Color Picker](https://oklch.com)
   - Ajusta visualmente
   - Copia valores

---

## 🚀 Comandos Útiles

### Desarrollo:
```bash
pnpm run dev          # Inicia servidor de desarrollo
pnpm run typecheck    # Verifica errores de TypeScript
pnpm run build        # Compila para producción
```

### Git:
```bash
git status                    # Ver cambios
git add .                     # Agregar todos los cambios
git commit -m "mensaje"       # Crear commit
git push                      # Subir cambios
```

---

## 📋 Checklist Pre-Lanzamiento

### 48 horas antes del 31 de diciembre:

- [ ] Actualizar URLs de YouTube streams
- [ ] Verificar que todos los streams estén activos
- [ ] Probar reproductor multi-stream
- [ ] Verificar offsets de zonas horarias (horario de verano)
- [ ] Revisar datos de asistencia proyectada

### 24 horas antes:

- [ ] Backup de la base de datos
- [ ] Probar contador en tiempo real
- [ ] Verificar notificaciones del navegador
- [ ] Testear en móviles (iOS y Android)
- [ ] Verificar rendimiento con 6 streams simultáneos

### Durante el evento:

- [ ] Monitorear errores en consola
- [ ] Tener URLs de streams de respaldo
- [ ] Revisar velocidad de carga

---

## 🆘 Solución de Problemas

### El mapa 3D no carga:
- Verifica conexión a internet (usa CDN externo)
- Revisa consola del navegador (F12)
- Asegúrate que las coordenadas estén entre -90/90 y -180/180

### Los streams no se reproducen:
- Verifica que el video sea público/sin restricciones
- Algunos streams bloquean embed - prueba otro canal
- Actualiza el YouTube ID

### Colores no se ven bien:
- Revisa que uses formato OKLCH correcto
- Compara modo claro y oscuro
- Usa contraste mínimo 4.5:1 (WCAG AA)

---

## 📞 Recursos Adicionales

- [React Router Docs](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)
- [YouTube Embed API](https://developers.google.com/youtube/iframe_api_reference)

---

**Última actualización:** 2025-11-18
**Versión:** 1.0.0
