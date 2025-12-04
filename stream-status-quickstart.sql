-- ========================================
-- QUICK START - Stream Status Testing
-- ========================================
-- Usa estos queries para probar el sistema de estados

-- ========================================
-- 1. VER TODOS LOS STREAMS Y SUS ESTADOS
-- ========================================

SELECT 
  city,
  country,
  status,
  CASE 
    WHEN status = 'warning' AND deactivate_at IS NOT NULL THEN 
      EXTRACT(EPOCH FROM (deactivate_at - NOW()))::INTEGER || ' seconds left'
    ELSE 'N/A'
  END as countdown,
  warning_at,
  deactivate_at
FROM streams
ORDER BY 
  CASE status
    WHEN 'warning' THEN 1
    WHEN 'active' THEN 2
    WHEN 'inactive' THEN 3
  END,
  city;

-- ========================================
-- 2. MARCAR UN STREAM COMO WARNING (TEST)
-- ========================================

-- Opción A: Usar función helper (recomendado)
-- Reemplaza 'Auckland' con la ciudad que quieras
SELECT set_stream_warning(id)
FROM streams
WHERE city = 'Auckland'
LIMIT 1;

-- Opción B: UPDATE directo
UPDATE streams 
SET status = 'warning'
WHERE city = 'Auckland';

-- ========================================
-- 3. VER EL COUNTDOWN EN TIEMPO REAL
-- ========================================

-- Ejecuta esto varias veces para ver el countdown disminuir
SELECT 
  city,
  country,
  status,
  get_stream_countdown(id) as seconds_remaining,
  TO_CHAR(deactivate_at, 'HH24:MI:SS') as expires_at,
  TO_CHAR(NOW(), 'HH24:MI:SS') as current_time
FROM streams
WHERE status = 'warning'
ORDER BY deactivate_at ASC;

-- ========================================
-- 4. REACTIVAR UN STREAM
-- ========================================

-- Opción A: Usar función helper (recomendado)
SELECT reactivate_stream(id)
FROM streams
WHERE city = 'Auckland'
LIMIT 1;

-- Opción B: UPDATE directo
UPDATE streams 
SET status = 'active',
    warning_at = NULL,
    deactivate_at = NULL
WHERE city = 'Auckland';

-- ========================================
-- 5. DESACTIVAR INMEDIATAMENTE
-- ========================================

UPDATE streams 
SET status = 'inactive'
WHERE city = 'Tokyo';

-- ========================================
-- 6. FORZAR EXPIRACIÓN (PARA TESTING)
-- ========================================

-- Ejecuta esto para que un stream expire de inmediato
UPDATE streams 
SET deactivate_at = NOW() - INTERVAL '1 second'
WHERE city = 'Auckland' AND status = 'warning';

-- Luego ejecuta el cleanup manual
SELECT auto_deactivate_expired_streams();

-- Verifica que cambió a inactive
SELECT city, status FROM streams WHERE city = 'Auckland';

-- ========================================
-- 7. TESTING RÁPIDO - COUNTDOWN DE 1 MINUTO
-- ========================================

-- Para testing, cambia temporalmente el countdown a 1 minuto
-- Ejecuta esto SOLO en ambiente de desarrollo

CREATE OR REPLACE FUNCTION update_stream_status()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  
  IF NEW.status = 'warning' AND (OLD.status IS NULL OR OLD.status != 'warning') THEN
    NEW.warning_at = timezone('utc'::text, now());
    -- ⚠️  TESTING: 1 minuto en lugar de 5
    NEW.deactivate_at = timezone('utc'::text, now()) + INTERVAL '1 minute';
  END IF;
  
  IF NEW.status = 'active' AND OLD.status = 'warning' THEN
    NEW.warning_at = NULL;
    NEW.deactivate_at = NULL;
  END IF;
  
  RETURN NEW;
END;
$$;

-- Ahora marca un stream como warning y expirará en 1 minuto
SELECT set_stream_warning(id)
FROM streams
WHERE city = 'Sydney'
LIMIT 1;

-- ========================================
-- 8. RESTAURAR COUNTDOWN A 5 MINUTOS
-- ========================================

-- Después de testing, restaura el intervalo a 5 minutos
CREATE OR REPLACE FUNCTION update_stream_status()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  
  IF NEW.status = 'warning' AND (OLD.status IS NULL OR OLD.status != 'warning') THEN
    NEW.warning_at = timezone('utc'::text, now());
    -- ✅ PRODUCCIÓN: 5 minutos
    NEW.deactivate_at = timezone('utc'::text, now()) + INTERVAL '5 minutes';
  END IF;
  
  IF NEW.status = 'active' AND OLD.status = 'warning' THEN
    NEW.warning_at = NULL;
    NEW.deactivate_at = NULL;
  END IF;
  
  RETURN NEW;
END;
$$;

-- ========================================
-- 9. REACTIVAR TODOS LOS STREAMS
-- ========================================

-- Útil para resetear todo a estado inicial
UPDATE streams 
SET status = 'active',
    warning_at = NULL,
    deactivate_at = NULL
WHERE status IN ('warning', 'inactive');

-- Verificar
SELECT city, status FROM streams ORDER BY city;

-- ========================================
-- 10. MONITOREAR STREAMS EN WARNING
-- ========================================

-- Ejecuta esto periódicamente para ver qué streams están por expirar
SELECT 
  city,
  country,
  FLOOR(get_stream_countdown(id) / 60) || 'm ' || 
  (get_stream_countdown(id) % 60) || 's' as time_left,
  TO_CHAR(deactivate_at, 'HH24:MI:SS') as expires_at
FROM streams
WHERE status = 'warning'
ORDER BY deactivate_at ASC;

-- ========================================
-- FLUJO COMPLETO DE TESTING
-- ========================================

/*
PASO 1: Ver todos los streams
*/
SELECT city, status FROM streams ORDER BY city;

/*
PASO 2: Marcar uno como warning
*/
SELECT set_stream_warning(id) FROM streams WHERE city = 'Auckland' LIMIT 1;

/*
PASO 3: Ver en la UI
- Abre http://localhost:5173/multi-stream
- Deberías ver "Auckland" con countdown -5:00 (o -1:00 si usaste testing)
*/

/*
PASO 4: Monitor countdown
*/
SELECT city, get_stream_countdown(id) as seconds FROM streams WHERE status = 'warning';

/*
PASO 5: Esperar o forzar expiración
*/
-- Opción A: Espera 5 minutos (o 1 minuto en testing)
-- Opción B: Forzar de inmediato:
UPDATE streams SET deactivate_at = NOW() - INTERVAL '1 second' WHERE city = 'Auckland';
SELECT auto_deactivate_expired_streams();

/*
PASO 6: Verificar que desapareció de la UI
- El stream Auckland ya NO debería estar visible en la lista
*/

/*
PASO 7: Reactivar
*/
SELECT reactivate_stream(id) FROM streams WHERE city = 'Auckland' LIMIT 1;

/*
PASO 8: Verificar que volvió
- Auckland debería volver a aparecer en la lista
*/

-- ========================================
-- TROUBLESHOOTING
-- ========================================

-- Si un stream no se desactiva automáticamente:
-- 1. Verifica que el cron está configurado
SELECT * FROM cron.job WHERE jobname = 'auto-deactivate-streams';

-- 2. O ejecuta manualmente
SELECT auto_deactivate_expired_streams();

-- 3. Verifica logs de triggers
SELECT * FROM streams WHERE city = 'Auckland';

-- Si el countdown no aparece en la UI:
-- 1. Verifica que el stream tiene deactivate_at
SELECT city, status, deactivate_at FROM streams WHERE status = 'warning';

-- 2. Verifica que está filtrando inactive
-- (Ya está implementado en el código)

-- Si Realtime no funciona:
-- 1. Verifica que la tabla está en la publicación
SELECT * FROM pg_publication_tables WHERE pubname = 'supabase_realtime';

-- 2. Debería mostrar: public | streams
-- Si no, ejecuta:
ALTER PUBLICATION supabase_realtime ADD TABLE streams;
