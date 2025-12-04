# ✅ Stream Status Management - Resumen de Implementación

## 🎯 Lo que Implementamos

### Sistema de Estados para Streams con Countdown de 5 Minutos

El sistema ahora permite:
1. ✅ Marcar streams con estado de "warning" (advertencia)
2. ✅ Countdown visual de 5 minutos antes de desactivación
3. ✅ Desactivación automática cuando expira el tiempo
4. ✅ Streams inactivos se ocultan automáticamente de la UI

---

## 📁 Archivos Creados/Modificados

### ✨ Nuevos Archivos

1. **`supabase_stream_status_migration.sql`**
   - Migración completa de base de datos
   - Agrega campos `status`, `warning_at`, `deactivate_at`, `updated_at`
   - Funciones automáticas para manejar estados
   - Triggers y helpers

2. **`app/components/stream-countdown.tsx`**
   - Componente de countdown con estilos urgentes
   - Versión completa (`StreamCountdown`)
   - Versión compacta para sidebar (`StreamCountdownCompact`)
   - Colores según urgencia (ámbar → naranja → rojo)

3. **`docs/stream-status-management.md`**
   - Documentación completa del sistema
   - Guía de uso paso a paso
   - Queries útiles y ejemplos

### 🔧 Archivos Modificados

1. **`app/components/multi-stream-viewer.tsx`**
   - Actualizada interfaz `StreamLocation` con nuevos campos
   - Filtrado automático de streams inactivos
   - Integración de countdown en sidebar
   - Integración de countdown en reproductor
   - Import del componente countdown

---

## 🗄️ Base de Datos - Nuevos Campos

```sql
ALTER TABLE streams ADD:
  - status TEXT ('active' | 'warning' | 'inactive')
  - warning_at TIMESTAMP WITH TIME ZONE
  - deactivate_at TIMESTAMP WITH TIME ZONE  
  - updated_at TIMESTAMP WITH TIME ZONE
```

### Funciones SQL Agregadas

| Función | Propósito |
|---------|-----------|
| `update_stream_status()` | Trigger automático para timestamps |
| `auto_deactivate_expired_streams()` | Desactiva streams expirados |
| `set_stream_warning(uuid)` | Marca stream como warning |
| `reactivate_stream(uuid)` | Vuelve stream a activo |
| `get_stream_countdown(uuid)` | Obtiene segundos restantes |

---

## 🎨 Componente de Countdown

### Características:

- **3 niveles de urgencia:**
  - 🟡 **Normal** (> 1 min): Ámbar con icono de reloj
  - 🟠 **Urgente** (≤ 1 min): Naranja
  - 🔴 **Crítico** (≤ 30 seg): Rojo pulsante con alerta

- **Formato:** `MM:SS` (ejemplo: `4:32`, `0:15`)

- **Auto-actualización:** Cada segundo

- **Animaciones:** Pulse en modo crítico

### Versiones:

```tsx
// Versión completa (para reproductor)
<StreamCountdown 
  deactivateAt="2025-12-04T23:00:00Z"
  onExpire={() => console.log('Expired!')}
/>

// Versión compacta (para sidebar)
<StreamCountdownCompact deactivateAt="2025-12-04T23:00:00Z" />
```

---

## 🚀 Cómo Usar

### 1. Ejecutar Migración SQL

```bash
# En Supabase SQL Editor:
# - Copia el contenido de supabase_stream_status_migration.sql
# - Pega y ejecuta todo
```

### 2. Configurar Auto-Desactivación (Opcional)

**Si tienes pg_cron:**
```sql
SELECT cron.schedule(
  'auto-deactivate-streams',
  '* * * * *',
  $$SELECT auto_deactivate_expired_streams();$$
);
```

**Si NO tienes pg_cron:**
- Ejecuta manualmente cuando necesites
- O crea un Edge Function con cron externo

### 3. Marcar Stream como Warning

```sql
-- 5 minutos antes de que termine
SELECT set_stream_warning('stream-uuid');
```

### 4. Ver en la UI

**Sidebar:**
- Tiempo local: `15:30`
- Countdown: `-4:45` (ámbar)

**Reproductor:**
- Badge "LIVE"
- Badge countdown grande con colores urgentes

---

## 📊 Flujo Visual

```
┌─────────────────────────────────────────────────────────┐
│ ESTADO: ACTIVE                                          │
│ ───────────────────────────────────────────────────────│
│ ✅ Visible en lista                                     │
│ ✅ Sin countdown                                        │
│ 🔵 Color normal (azul/gris)                            │
└─────────────────────────────────────────────────────────┘
                          ↓
        SELECT set_stream_warning(id)
                          ↓
┌─────────────────────────────────────────────────────────┐
│ ESTADO: WARNING                                         │
│ ───────────────────────────────────────────────────────│
│ ⚠️  Visible en lista                                    │
│ ⏰ Countdown: -5:00                                     │
│ 🟡 Color ámbar                                          │
│ 📍 warning_at = NOW()                                   │
│ 📍 deactivate_at = NOW() + 5min                        │
└─────────────────────────────────────────────────────────┘
                          ↓
              Pasa el tiempo...
                          ↓
┌─────────────────────────────────────────────────────────┐
│ COUNTDOWN: -1:00                                        │
│ ───────────────────────────────────────────────────────│
│ 🟠 Color naranja                                        │
│ ⚠️  Más urgente                                         │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│ COUNTDOWN: -0:30                                        │
│ ───────────────────────────────────────────────────────│
│ 🔴 Color rojo PULSANTE                                  │
│ 🚨 Icono de alerta                                      │
│ ⚡ animate-bounce                                       │
└─────────────────────────────────────────────────────────┘
                          ↓
        Countdown llega a 0:00
                          ↓
     auto_deactivate_expired_streams()
                          ↓
┌─────────────────────────────────────────────────────────┐
│ ESTADO: INACTIVE                                        │
│ ───────────────────────────────────────────────────────│
│ ❌ NO visible en lista                                  │
│ ❌ No reproducible                                      │
│ ⚫ Filtrado automáticamente                             │
│ 🔄 Removido vía Supabase Realtime                      │
└─────────────────────────────────────────────────────────┘
```

---

## 🎯 Ejemplo Práctico

### Escenario: Stream de Sydney termina en 5 minutos

```sql
-- PASO 1: Marcar como warning
SELECT set_stream_warning('sydney-uuid');
```

**UI se actualiza automáticamente:**
- [ ] Sidebar: Sydney tiene countdown `-5:00` ámbar
- [ ] Si está reproduciéndose: Badge countdown aparece

**Después de 4 minutos:**
- [ ] Countdown: `-1:00` (naranja)

**Últimos 30 segundos:**
- [ ] Countdown: `-0:30` (rojo pulsante con alerta)

**Al llegar a 0:**
- [ ] Stream → `inactive`
- [ ] Desaparece de la lista
- [ ] Si estaba reproduciéndose, se remueve del visor

### Si fue un Error - Reactivar:

```sql
SELECT reactivate_stream('sydney-uuid');
```

- [ ] Stream vuelve a `active`
- [ ] Countdown desaparece
- [ ] Vuelve a la lista normal

---

## 🧪 Testing Rápido

Para testing en desarrollo, cambia 5 minutos a 1 minuto:

```sql
-- En update_stream_status(), línea del INTERVAL:
NEW.deactivate_at = timezone('utc'::text, now()) + INTERVAL '1 minute';
```

Luego:

```sql
-- 1. Marcar stream
SELECT set_stream_warning('test-stream-uuid');

-- 2. Esperar 1 minuto

-- 3. Ejecutar cleanup manual
SELECT auto_deactivate_expired_streams();

-- 4. Verificar que cambió a inactive
SELECT id, city, status FROM streams WHERE id = 'test-stream-uuid';
```

---

## 📋 Checklist de Implementación

### Base de Datos
- [ ] Ejecutar `supabase_stream_status_migration.sql`
- [ ] Verificar que campos se agregaron correctamente
- [ ] (Opcional) Configurar pg_cron para auto-desactivación
- [ ] Probar `set_stream_warning()` con un stream de prueba

### Frontend
- [ ] Código ya está actualizado automáticamente
- [ ] Verificar que el servidor dev está corriendo
- [ ] Abrir `http://localhost:5173/stream` o `/multi-stream`
- [ ] Probar countdown visual

### Testing
- [ ] Marcar un stream como warning en Supabase
- [ ] Ver countdown en sidebar
- [ ] Reproducir stream y ver countdown en reproductor
- [ ] Esperar a que expire (o forzar con función manual)
- [ ] Verificar que desaparece de la UI

---

## 🎁 Beneficios

1. **UX Mejorado**: Usuarios saben cuándo terminará un stream
2. **Automático**: No necesitas intervención manual para limpiar streams
3. **Visual**: Colores urgentes alertan a tiempo
4. **Flexible**: Puedes reactivar si fue un error
5. **Realtime**: Todo se sincroniza automáticamente vía Supabase

---

## 🔮 Mejoras Futuras Sugeridas

1. **Notificaciones Push** cuando stream entra en warning
2. **Botón "Extend Time"** para agregar 5 minutos más
3. **Dashboard Admin** para gestionar múltiples streams
4. **Historial** de activaciones/desactivaciones
5. **Auto-reactivación** en ciertos horarios del día

---

## 📞 Soporte

Para más detalles, revisa:
- `docs/stream-status-management.md` - Documentación completa
- `supabase_stream_status_migration.sql` - Código SQL comentado
- `app/components/stream-countdown.tsx` - Componente countdown

¡Sistema listo para usar! 🎉
