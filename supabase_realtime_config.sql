-- ========================================
-- SUPABASE REALTIME CONFIGURATION
-- ========================================
-- This file configures Realtime for the streams table
-- Run this in your Supabase SQL Editor

-- Step 1: Enable Realtime publication for streams table
-- ========================================

BEGIN;

-- Remove existing publication if it exists and recreate
DROP PUBLICATION IF EXISTS supabase_realtime;

-- Create the supabase_realtime publication with no tables initially
CREATE PUBLICATION supabase_realtime;

COMMIT;

-- Add the streams table to the publication
ALTER PUBLICATION supabase_realtime ADD TABLE streams;

-- Step 2: Verify the configuration
-- ========================================
-- Run this to see which tables are in the publication:
-- SELECT * FROM pg_publication_tables WHERE pubname = 'supabase_realtime';

-- Step 3: Optional - Create trigger for custom broadcast (advanced)
-- ========================================
-- Only use this if you need custom broadcast logic
-- For most cases, Postgres Changes (already implemented) is sufficient

-- Create broadcast function
CREATE OR REPLACE FUNCTION public.broadcast_stream_changes()
RETURNS TRIGGER
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  -- Broadcast to a topic based on the stream id
  PERFORM realtime.broadcast_changes(
    'stream:' || COALESCE(NEW.id, OLD.id)::text, -- topic
    TG_OP,                                         -- event
    TG_OP,                                         -- operation
    TG_TABLE_NAME,                                 -- table
    TG_TABLE_SCHEMA,                               -- schema
    NEW,                                           -- new record
    OLD                                            -- old record
  );
  RETURN NULL;
END;
$$;

-- Create trigger (optional - only if using broadcast)
-- Uncomment if you want to use broadcast instead of postgres_changes
/*
CREATE TRIGGER handle_stream_changes
AFTER INSERT OR UPDATE OR DELETE
ON public.streams
FOR EACH ROW
EXECUTE FUNCTION broadcast_stream_changes();
*/

-- Step 4: Realtime Authorization Policies (for broadcast)
-- ========================================
-- Only needed if using broadcast with authentication

-- Allow authenticated users to receive broadcasts
/*
CREATE POLICY "Authenticated users can receive broadcasts"
ON "realtime"."messages"
FOR SELECT
TO authenticated
USING (true);
*/

-- ========================================
-- NOTES:
-- ========================================
-- 1. Your current implementation uses "Postgres Changes" which is simpler
--    and works perfectly for most use cases
-- 
-- 2. The trigger and broadcast setup above is OPTIONAL and only needed
--    if you want more advanced features like:
--    - Topic-based filtering
--    - Custom authorization logic
--    - Need to scale beyond Postgres Changes limits
--
-- 3. For now, just run the "Step 1" commands to enable Realtime
--
-- 4. Your current React code is already set up correctly:
--    supabase.channel('streams-channel')
--      .on('postgres_changes', { event: '*', schema: 'public', table: 'streams' }, ...)
