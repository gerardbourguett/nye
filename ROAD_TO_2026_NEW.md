# Road to 2026 - Nueva Versión con Mapa de Zonas Horarias

## 📍 Ubicación del Componente

**Archivo nuevo:** `app/components/road-component-new.tsx`

Este es un componente alternativo mejorado para la página "Road to 2026" que muestra solo las zonas horarias más relevantes con visualización de mapa.

## 🧪 MODO DE PRUEBA

El componente incluye un **modo de testing** que te permite probar la funcionalidad sin esperar al 31 de diciembre.

### Configuración Actual:
```typescript
const TEST_MODE = true;  // Cambiar a false para producción
const TEST_TARGET_DATE = {
  year: 2025,
  month: 10,  // 0-indexed: 10 = November
  day: 20,    // Targeting Nov 20, 2025
};
```

### Cómo cambiar la fecha de prueba:

1. Abre `app/components/road-component-new.tsx`
2. Modifica las constantes al inicio del archivo:
```typescript
const TEST_MODE = true;  // true = testing, false = producción
const TEST_TARGET_DATE = {
  year: 2025,
  month: 11,  // 11 = Diciembre (0-indexed)
  day: 31,    // 31 de diciembre
};
```

### Para activar en producción (1 de Enero 2026):
```typescript
const TEST_MODE = false;  // ← Cambia a false
```

Cuando `TEST_MODE = true`, aparece un banner amarillo indicando la fecha de prueba.

## ✨ Características

### 1. **Visualización de Mapa Mundial**
- Mapa interactivo mostrando TODAS las zonas horarias del mundo
- Colores dinámicos según el estado:
  - **Azul cielo (#0ea5e9)**: Zonas celebrando AHORA (23:30-00:30)
  - **Ámbar (#fbbf24)**: Zonas próximas (menos de 6 horas)
  - **Gris (#cbd5e1)**: Zonas pendientes
- Usa el archivo `public/data/combined-with-oceans-now.json` (TopoJSON)

### 2. **Tres Secciones Dinámicas**

#### 🎉 **Celebrating Now**
- Muestra zonas que están en la ventana de celebración (23:30-00:30)
- Aparece con animación pulsante
- Se actualiza automáticamente cuando una zona entra/sale

#### ⏰ **Next Up (Within 2 Hours)**
- Muestra hasta 3 zonas que celebrarán en las próximas 2 horas
- Layout de grid responsive

#### 🔜 **Next in Line**
- Muestra la siguiente zona en celebrar después de las 2 horas
- Vista única destacada

### 3. **Cards de Zona Horaria**

Cada card muestra:
- **Offset UTC** (formato: UTC+09:00)
- **Ciudades principales** de esa zona horaria
- **Tiempo actual** en formato HH:MM:SS con animación NumberFlow
- **Countdown hasta medianoche** (horas, minutos, segundos)

## 🎨 Ventajas sobre la Versión Anterior

| Característica | Versión Antigua | Versión Nueva |
|----------------|----------------|---------------|
| Zonas mostradas | TODAS (~40+) | Solo relevantes (4-7) |
| Mapa visual | ❌ No | ✅ Sí, interactivo |
| Scroll | Muy largo | Compacto, todo visible |
| Actualización | Estática | Dinámica (auto-progresa) |
| Performance | Pesada (muchos timers) | Optimizada (menos cálculos) |
| UX | Abrumador | Enfocado |

## 🔧 Cómo Cambiar a la Nueva Versión

### Opción 1: Reemplazar el componente actual

1. Abre `app/routes/road.tsx`
2. Cambia el import:
```typescript
// Antes
import RoadComponent from "~/components/road-component";

// Después
import RoadComponent from "~/components/road-component-new";
```

### Opción 2: Mantener ambos (recomendado para testing)

1. Puedes renombrar temporalmente:
```bash
mv app/components/road-component.tsx app/components/road-component-old.tsx
mv app/components/road-component-new.tsx app/components/road-component.tsx
```

## 📊 Lógica de Filtrado de Zonas

### Estado: "Celebrating"
```typescript
Condición: (hora === 23 && minutos >= 30) || (hora === 0 && minutos < 30)
Ventana: 30 minutos antes y después de medianoche
```

### Estado: "Next Up"
```typescript
Condición: timeUntilMidnight < 2 horas
Mostrar: Primeras 3 zonas
```

### Estado: "Upcoming"
```typescript
Condición: Primera zona después de las 2 horas
Mostrar: Solo 1 zona
```

## 🗺️ Datos del Mapa

### Archivo TopoJSON
- **Ubicación:** `/public/data/combined-with-oceans-now.json`
- **Tamaño:** ~15MB
- **Geometrías:** 92 zonas horarias

### Propiedades de cada zona:
```typescript
{
  type: "Feature",
  properties: {
    tzid: string  // Ej: "America/New_York", "Asia/Tokyo"
  },
  geometry: { ... }
}
```

### Mapeo de Ciudades Principales

El componente incluye un diccionario hardcodeado de ciudades importantes para cada zona:

```typescript
const cityMap = {
  "Pacific/Auckland": ["Auckland", "Wellington"],
  "Asia/Tokyo": ["Tokyo", "Osaka", "Seoul"],
  "America/New_York": ["New York", "Miami", "Toronto"],
  // ... etc
};
```

**Para agregar más ciudades:**
1. Edita la función `getCitiesForTimezone()` en `road-component-new.tsx`
2. Agrega tu timezone con un array de ciudades:
```typescript
"Europe/Berlin": ["Berlin", "Amsterdam", "Brussels"],
```

## 🎯 Casos de Uso

### Durante Año Nuevo Eve:

**11:00 PM UTC (Dec 31):**
- Celebrating: Kiritimati (UTC+14)
- Next Up: Fiji, Auckland, Sydney
- Next in Line: Tokyo

**Medianoche UTC:**
- Celebrating: London, Dublin, Lisbon
- Next Up: Paris, Berlin, Lagos
- Next in Line: Cairo, Johannesburg

**6:00 AM UTC (Jan 1):**
- Celebrating: New York, Toronto, Miami
- Next Up: Chicago, Mexico City
- Next in Line: Denver

## 🚀 Performance

### Optimizaciones:
- ✅ TopoJSON cargado una sola vez al montar
- ✅ Cálculos memorizados con `useMemo`
- ✅ Solo renderiza zonas visibles
- ✅ AnimatePresence para transiciones suaves
- ✅ Lazy loading de geometrías

### Tiempo de carga:
- Primera carga: ~2-3 segundos (carga del TopoJSON)
- Updates: <16ms (smooth 60fps)

## 🎨 Personalización

### Cambiar Colores del Mapa:

En la función `getZoneColor()`:
```typescript
if (zone.status === "celebrating") return "#0ea5e9"; // Cambia este
if (zone.status === "next-up") return "#fbbf24";     // Y este
return "#cbd5e1";                                     // Y este
```

### Cambiar Ventana de "Next Up":

Línea 135:
```typescript
} else if (timeUntil < 2 * 60 * 60 * 1000) {  // Cambia "2" a las horas que quieras
  status = "next-up";
}
```

### Cambiar Número de Zonas "Next Up":

Línea 155:
```typescript
const nextUpZones = activeZones.filter((z) => z.status === "next-up").slice(0, 3);
                                                                              // ↑ Cambia "3"
```

## 🐛 Troubleshooting

### El mapa no se muestra:
1. Verifica que `/public/data/combined-with-oceans-now.json` existe
2. Checa la consola del navegador para errores de fetch
3. Asegúrate que `react-simple-maps` y `topojson-client` estén instalados

### Zonas no aparecen:
1. Verifica que el archivo TopoJSON tenga propiedades `tzid`
2. Checa que los `tzid` coincidan con IANA timezone IDs
3. Revisa la consola para errores de timezone inválidos

### Performance lenta:
1. Reduce el número de zonas "Next Up" (de 3 a 2 o 1)
2. Aumenta el intervalo de actualización (de 1000ms a 5000ms)
3. Usa `React.memo()` en ZoneCard si no está

## 🧪 Testing el Componente

### Test para mañana (20 Nov 2025):

1. Asegúrate que `TEST_MODE = true` y fecha = 20 Nov 2025
2. Abre la página `/road` en tu navegador
3. Verás el banner amarillo "🧪 TEST MODE: Targeting 20 Nov 2025"
4. **Mañana a las 23:30 de tu zona horaria:**
   - Tu zona aparecerá en "Celebrating Now" con punto azul pulsante
   - El mapa pintará tu zona en azul cielo
5. **Mañana a las 00:30:**
   - Tu zona desaparecerá de "Celebrating Now"
   - La siguiente zona horaria tomará su lugar

### Timeline de prueba (20 Nov 2025):

```
22:00 tu hora → Tu zona aparece en "Next Up" (2h antes)
23:30 tu hora → Tu zona pasa a "Celebrating Now" 🎉
00:00 tu hora → ¡Medianoche! Contador en 00:00:00
00:30 tu hora → Tu zona sale de "Celebrating Now"
01:00 tu hora → Siguiente zona toma el turno
```

## 📝 TODO / Mejoras Futuras

- [ ] Agregar animación cuando una zona pasa de "next-up" a "celebrating"
- [ ] Sonido de campanadas cuando una zona llega a medianoche
- [ ] Auto-scroll suave al mapa cuando cambia la zona celebrando
- [ ] Toggle para mostrar/ocultar mapa
- [ ] Filtro para mostrar solo continentes específicos
- [ ] Vista de timeline horizontal alternativa
- [ ] Export de screenshot del mapa en momento específico
- [x] Modo de testing con fecha configurable

## 🔗 Dependencias

```json
{
  "react-simple-maps": "^3.0.0",
  "topojson-client": "^3.1.0",
  "@number-flow/react": "^...",
  "motion": "^..."
}
```

---

**Creado:** 2025-11-19
**Última actualización:** 2025-11-19
