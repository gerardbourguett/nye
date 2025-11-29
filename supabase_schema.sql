-- Create the streams table
CREATE TABLE streams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  country_code TEXT NOT NULL,
  timezone TEXT NOT NULL,
  gmt_offset INTEGER NOT NULL,
  embed_url TEXT,
  platform TEXT NOT NULL DEFAULT 'youtube', -- 'youtube', 'twitch', 'hls', 'iframe'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE streams ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to read the streams
CREATE POLICY "Allow public read access" ON streams FOR SELECT USING (true);

-- Insert initial data
INSERT INTO streams (city, country, country_code, timezone, gmt_offset, embed_url, platform) VALUES
('Auckland', 'New Zealand', 'nz', 'Pacific/Auckland', 46800, 'https://www.youtube.com/watch?v=DlBTPWJQGKI', 'youtube'),
('Sydney', 'Australia', 'au', 'Australia/Sydney', 39600, 'https://www.youtube.com/watch?v=vOTiJkg1voo', 'youtube'),
('Tokyo', 'Japan', 'jp', 'Asia/Tokyo', 32400, 'https://www.youtube.com/watch?v=f0lYkdA-Gtw', 'youtube'),
('Bishkek', 'Kyrgyzstan', 'kg', 'Asia/Bishkek', 21600, 'https://www.youtube.com/watch?v=W_sJchcIEB8', 'youtube'),
('Athens', 'Greece', 'gr', 'Europe/Athens', 7200, 'https://www.youtube.com/watch?v=wCcMSegETDw', 'youtube'),
('Reykjavik', 'Iceland', 'is', 'Atlantic/Reykjavik', 0, 'https://www.youtube.com/watch?v=KZ0dVF4K0zY', 'youtube'),
('Santiago', 'Chile', 'cl', 'America/Santiago', -10800, 'https://www.youtube.com/watch?v=NXN2yzstreE', 'youtube');
