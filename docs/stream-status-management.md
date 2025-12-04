# Stream Status Management System

## 📋 Overview

Este sistema permite administrar el ciclo de vida de los streams con estados y countdowns automáticos, dando a los usuarios una advertencia de 5 minutos antes de que un stream se desactive completamente.

## 🎯 Estados de Stream

### 1. **Active** (`active`)
- Estado normal del stream
- Visible en la lista
- Sin countdown
- Color: Azul/Normal

### 2. **Warning** (`warning`)
- Stream entrando en fase de desactivación
- Countdown de 5 minutos visible
- Aún visible y reproducible
- Color: Ámbar/Naranja con countdown
- **Al entrar en este estado:**
  - `warning_at`: Se establece automáticamente
  - `deactivate_at`: Se establece a `ahora + 5 minutos`

### 3. **Inactive** (`inactive`)
- Stream desactivado
- **NO visible** en la lista de streams
- No se puede reproducir
- Se oculta automáticamente de la UI

## 🔧 Configuración de Base de Datos

### 1. Ejecutar la Migración

Ejecuta el archivo `supabase_stream_status_migration.sql` en tu Supabase SQL Editor:

```bash
# Copia y pega el contenido del archivo en Supabase SQL Editor
# Ejecuta todo el script
```

### 2. Verificar Campos Agregados

La tabla `streams` ahora tiene:

```sql
CREATE TABLE streams (
  id UUID PRIMARY KEY,
  city TEXT,
  country TEXT,
  -- ... campos existentes ...
  
  -- NUEVOS CAMPOS
  status TEXT NOT NULL DEFAULT 'active',  -- Estado del stream
  warning_at TIMESTAMP WITH TIME ZONE,     -- Cuándo entró en warning
  deactivate_at TIMESTAMP WITH TIME ZONE,  -- Cuándo se desactivará
  updated_at TIMESTAMP WITH TIME ZONE      -- Última modificación
);
```

## 💻 Uso desde la Aplicación

### Streams se Filtran Automáticamente

```typescript
// Solo muestra streams active y warning (NO inactive)
const filteredStreams = streams
  .filter(stream => stream.status !== 'inactive');
```

### Countdown se Muestra Automáticamente

**En el Sidebar:**
```tsx
{stream.status === 'warning' && stream.deactivate_at && (
  <StreamCountdownCompact deactivateAt={stream.deactivate_at} />
)}
```

**En el Reproductor:**
```tsx
{stream.status === 'warning' && stream.deactivate_at && (
  <StreamCountdown deactivateAt={stream.deactivate_at} />
)}
```

## 🎮 Operaciones Manuales

### 1. Activar Warning en un Stream

```sql
-- Método 1: Usando función helper
SELECT set_stream_warning('stream-uuid-aqui');

-- Método 2: UPDATE directo
UPDATE streams 
SET status = 'warning' 
WHERE id = 'stream-uuid-aqui';
```

**Resultado:**
- ✅ `status` cambia a `'warning'`
- ✅ `warning_at` se establece a NOW()
- ✅ `deactivate_at` se establece a NOW() + 5 minutos
- ✅ UI muestra countdown automáticamente

### 2. Reactivar un Stream

```sql
-- Método 1: Usando función helper
SELECT reactivate_stream('stream-uuid-aqui');

-- Método 2: UPDATE directo
UPDATE streams 
SET status = 'active',
    warning_at = NULL,
    deactivate_at = NULL
WHERE id = 'stream-uuid-aqui';
```

**Resultado:**
- ✅ `status` vuelve a `'active'`
- ✅ `warning_at` y `deactivate_at` se limpian
- ✅ Countdown desaparece de la UI

### 3. Desactivar Inmediatamente

```sql
UPDATE streams 
SET status = 'inactive' 
WHERE id = 'stream-uuid-aqui';
```

**Resultado:**
- ✅ Stream desaparece de la UI inmediatamente
- ✅ Se remueve de listas activas

### 4. Ver Countdown Actual

```sql
SELECT 
  id,
  city,
  status,
  get_stream_countdown(id) as seconds_remaining
FROM streams
WHERE status = 'warning';
```

## ⚙️ Desactivación Automática

### Opción 1: Cron Job (Recomendado para Producción)

Si tienes `pg_cron` habilitado en Supabase:

```sql
-- Ejecutar esto UNA VEZ para configurar
SELECT cron.schedule(
  'auto-deactivate-streams',
  '* * * * *', -- Cada minuto
  $$SELECT auto_deactivate_expired_streams();$$
);
```

**¿Qué hace?**
- ⏰ Cada minuto verifica todos los streams en `warning`
- 🔍 Si `deactivate_at <= NOW()`, los cambia a `inactive`
- 🔄 Supabase Realtime notifica a la UI automáticamente

### Opción 2: Desactivación Manual

Si NO tienes cron, ejecuta manualmente cuando necesites:

```sql
SELECT auto_deactivate_expired_streams();
```

### Opción 3: Desde la Aplicación (Edge Function)

Crea un Edge Function que se ejecute periódicamente:

```typescript
// supabase/functions/cleanup-streams/index.ts
import { createClient } from '@supabase/supabase-js'

Deno.serve(async () => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  )

  const { error } = await supabase.rpc('auto_deactivate_expired_streams')

  return new Response(
    JSON.stringify({ success: !error, error }),
    { headers: { "Content-Type": "application/json" } }
  )
})
```

Luego configura un cron externo (Vercel Cron, GitHub Actions, etc.) para llamarlo cada minuto.

## 🎨 Indicadores Visuales en la UI

### Sidebar

| Estado | Visual |
|--------|--------|
| Active | Fondo gris normal |
| Warning | Fondo ámbar + Countdown compacto `-4:32` |
| Inactive | No visible |

### Reproductor de Video

| Estado | Visual |
|--------|--------|
| Active | Badge "LIVE" rojo |
| Warning | Badge "LIVE" + Countdown grande con colores urgentes |
| Inactive | No disponible |

### Niveles de Urgencia en Countdown

- **> 1 minuto**: 🟡 Badge ámbar con reloj
- **≤ 60 segundos**: 🟠 Badge naranja
- **≤ 30 segundos**: 🔴 Badge rojo pulsante con icono de alerta

## 📊 Queries Útiles

### Ver Todos los Streams con su Estado

```sql
SELECT 
  city,
  country,
  status,
  CASE 
    WHEN status = 'warning' THEN get_stream_countdown(id) || ' seconds left'
    ELSE 'N/A'
  END as countdown
FROM streams
ORDER BY status, city;
```

### Streams que Expiran Pronto

```sql
SELECT 
  city,
  country,
  deactivate_at,
  get_stream_countdown(id) as seconds_left
FROM streams
WHERE status = 'warning'
  AND deactivate_at <= NOW() + INTERVAL '1 minute'
ORDER BY deactivate_at ASC;
```

### Reactivar Todos los Streams Inactivos

```sql
UPDATE streams 
SET status = 'active',
    warning_at = NULL,
    deactivate_at = NULL
WHERE status = 'inactive';
```

## 🔄 Flujo Completo de Ejemplo

### Escenario: Stream de Auckland termina pronto

```sql
-- 1. Marcar como warning (5 minutos antes)
SELECT set_stream_warning('auckland-stream-uuid');
```

**En la UI:**
- ✅ Sidebar muestra: `Auckland` con countdown `-5:00`
- ✅ Reproductor muestra: Badge countdown grande
- ✅ Fondo cambia a ámbar

```sql
-- 2. Después de 4 minutos...
-- Countdown muestra: `-1:00` (naranja)
```

**En la UI:**
- ⚠️ Countdown cambia a naranja
- ⚠️ Más visible y urgente

```sql
-- 3. Últimos 30 segundos...
-- Countdown muestra: `-0:30` (rojo pulsante)
```

**En la UI:**
- 🔴 Countdown rojo pulsante con alerta
- 🔔 Icono de alerta en lugar de reloj

```sql
-- 4. Después de 5 minutos exactos...
-- Cron ejecuta: auto_deactivate_expired_streams()
```

**Resultado:**
- ✅ Stream cambia a `inactive`
- ✅ Desaparece de la UI automáticamente vía Realtime
- ✅ Si estaba siendo reproducido, se remueve del visor

### Reactivar si fue un error

```sql
SELECT reactivate_stream('auckland-stream-uuid');
```

**En la UI:**
- ✅ Stream vuelve a aparecer
- ✅ Countdown desaparece
- ✅ Vuelve a estado normal

## 🎯 Best Practices

1. **Usa Warning 5 minutos antes**: Da tiempo a los usuarios para cambiar de stream
2. **Monitorea streams en warning**: Query periódicamente para ver cuáles están por expirar
3. **Comunica a los usuarios**: El countdown es visible pero considera agregar notificaciones
4. **Testing**: Usa intervalos cortos en dev (1 minuto en lugar de 5) para testing rápido

### Testing Rápido

Para testing, puedes temporalmente cambiar el intervalo:

```sql
-- SOLO PARA TESTING - Cambiar 5 minutos a 1 minuto
CREATE OR REPLACE FUNCTION update_stream_status()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  
  IF NEW.status = 'warning' AND (OLD.status IS NULL OR OLD.status != 'warning') THEN
    NEW.warning_at = timezone('utc'::text, now());
    NEW.deactivate_at = timezone('utc'::text, now()) + INTERVAL '1 minute'; -- Testing
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

## 🚀 Próximas Mejoras Sugeridas

1. **Notificaciones Push**: Avisar a usuarios cuando un stream entra en warning
2. **Auto-reactivación**: Reactivar automáticamente streams en ciertos horarios
3. **Histórico**: Guardar historial de activaciones/desactivaciones
4. **Dashboard Admin**: UI para administrar estados de múltiples streams
5. **Extensión de tiempo**: Botón para "extend 5 more minutes"
