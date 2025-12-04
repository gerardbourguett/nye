-- ========================================
-- STREAM STATUS MANAGEMENT MIGRATION
-- ========================================
-- This adds status tracking and countdown timers to streams
-- Run this in your Supabase SQL Editor

-- Step 1: Add new columns to streams table
-- ========================================

ALTER TABLE streams 
ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'active',
ADD COLUMN IF NOT EXISTS warning_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS deactivate_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL;

-- Add check constraint for valid status values
ALTER TABLE streams 
DROP CONSTRAINT IF EXISTS streams_status_check;

ALTER TABLE streams 
ADD CONSTRAINT streams_status_check 
CHECK (status IN ('active', 'warning', 'inactive'));

-- Add comment for documentation
COMMENT ON COLUMN streams.status IS 'Stream status: active (normal), warning (5min countdown), inactive (hidden)';
COMMENT ON COLUMN streams.warning_at IS 'Timestamp when stream enters warning state (5min countdown starts)';
COMMENT ON COLUMN streams.deactivate_at IS 'Timestamp when stream will be automatically deactivated';

-- Step 2: Create function to automatically update status
-- ========================================

CREATE OR REPLACE FUNCTION update_stream_status()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  -- Update the updated_at timestamp
  NEW.updated_at = timezone('utc'::text, now());
  
  -- If status changed to 'warning', set deactivate_at to 5 minutes from now
  IF NEW.status = 'warning' AND (OLD.status IS NULL OR OLD.status != 'warning') THEN
    NEW.warning_at = timezone('utc'::text, now());
    NEW.deactivate_at = timezone('utc'::text, now()) + INTERVAL '5 minutes';
  END IF;
  
  -- If manually set back to active, clear warning timestamps
  IF NEW.status = 'active' AND OLD.status = 'warning' THEN
    NEW.warning_at = NULL;
    NEW.deactivate_at = NULL;
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger to automatically update status
DROP TRIGGER IF EXISTS trigger_update_stream_status ON streams;

CREATE TRIGGER trigger_update_stream_status
BEFORE UPDATE ON streams
FOR EACH ROW
EXECUTE FUNCTION update_stream_status();

-- Step 3: Create function to auto-deactivate expired streams
-- ========================================

CREATE OR REPLACE FUNCTION auto_deactivate_expired_streams()
RETURNS void
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE streams
  SET status = 'inactive'
  WHERE status = 'warning'
    AND deactivate_at IS NOT NULL
    AND deactivate_at <= timezone('utc'::text, now());
END;
$$;

-- Optional: Create a cron job to run this every minute
-- Note: Requires pg_cron extension (available in Supabase)
-- Uncomment if you want automatic cleanup:
/*
SELECT cron.schedule(
  'auto-deactivate-streams',
  '* * * * *', -- Every minute
  $$SELECT auto_deactivate_expired_streams();$$
);
*/

-- Step 4: Create view for active streams only
-- ========================================

CREATE OR REPLACE VIEW active_streams AS
SELECT *
FROM streams
WHERE status IN ('active', 'warning')
ORDER BY 
  CASE 
    WHEN status = 'warning' THEN 0
    ELSE 1
  END,
  city ASC;

-- Step 5: Update RLS policies
-- ========================================

-- Allow public to read active streams
DROP POLICY IF EXISTS "Allow public read active streams" ON streams;

CREATE POLICY "Allow public read active streams" 
ON streams 
FOR SELECT 
USING (status IN ('active', 'warning'));

-- Optional: Allow admins to manage all streams
-- Uncomment if you have authentication set up:
/*
CREATE POLICY "Allow admin full access" 
ON streams 
FOR ALL 
USING (auth.role() = 'admin');
*/

-- Step 6: Create helper functions
-- ========================================

-- Function to set stream to warning state
CREATE OR REPLACE FUNCTION set_stream_warning(stream_id UUID)
RETURNS void
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE streams
  SET status = 'warning'
  WHERE id = stream_id AND status = 'active';
END;
$$;

-- Function to reactivate a stream
CREATE OR REPLACE FUNCTION reactivate_stream(stream_id UUID)
RETURNS void
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE streams
  SET status = 'active',
      warning_at = NULL,
      deactivate_at = NULL
  WHERE id = stream_id;
END;
$$;

-- Function to get countdown seconds for a stream
CREATE OR REPLACE FUNCTION get_stream_countdown(stream_id UUID)
RETURNS INTEGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
DECLARE
  countdown_seconds INTEGER;
BEGIN
  SELECT GREATEST(0, EXTRACT(EPOCH FROM (deactivate_at - timezone('utc'::text, now())))::INTEGER)
  INTO countdown_seconds
  FROM streams
  WHERE id = stream_id AND status = 'warning';
  
  RETURN COALESCE(countdown_seconds, 0);
END;
$$;

-- Step 7: Add indexes for performance
-- ========================================

CREATE INDEX IF NOT EXISTS idx_streams_status ON streams(status);
CREATE INDEX IF NOT EXISTS idx_streams_deactivate_at ON streams(deactivate_at) WHERE status = 'warning';

-- Step 8: Insert sample data with different statuses (for testing)
-- ========================================

-- Example: Set a stream to warning state (will deactivate in 5 minutes)
-- UPDATE streams SET status = 'warning' WHERE city = 'Auckland' LIMIT 1;

-- Example: Reactivate a stream
-- UPDATE streams SET status = 'active' WHERE city = 'Auckland';

-- ========================================
-- USAGE EXAMPLES
-- ========================================

-- 1. Set a stream to warning (starts 5-minute countdown):
--    SELECT set_stream_warning('your-stream-uuid');

-- 2. Reactivate a stream:
--    SELECT reactivate_stream('your-stream-uuid');

-- 3. Get countdown for a stream (in seconds):
--    SELECT get_stream_countdown('your-stream-uuid');

-- 4. Manually run cleanup:
--    SELECT auto_deactivate_expired_streams();

-- 5. Query only active streams:
--    SELECT * FROM active_streams;

-- 6. Query streams in warning state with countdown:
--    SELECT 
--      id, 
--      city, 
--      country,
--      status,
--      get_stream_countdown(id) as countdown_seconds
--    FROM streams
--    WHERE status = 'warning';
