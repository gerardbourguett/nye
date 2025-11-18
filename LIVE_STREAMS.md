# Live Streams Configuration

This document explains how to update the live stream URLs for New Year's Eve celebrations around the world.

## Location

The stream URLs are configured in: `app/components/stream-component.tsx`

Look for the `STREAM_LOCATIONS` array (around line 21).

## How to Update URLs

### 1. Find New Year's Eve Live Streams

About 1-2 weeks before New Year's Eve, major news channels announce their live coverage. Search for:

#### Auckland, New Zealand (First to celebrate)
- **TVNZ**: Search "TVNZ New Year's Eve live stream"
- **1News**: Look for Sky Tower celebration coverage
- Usually goes live: December 31, 10:00 PM local time

#### Sydney, Australia
- **ABC News Australia**: Search "ABC News Sydney NYE fireworks"
- **7News**: Often streams from Harbour Bridge
- Usually goes live: December 31, 11:00 PM local time

#### Tokyo, Japan
- **NHK World Japan**: Search "NHK New Year countdown"
- **TBS News**: Look for Shibuya crossing coverage
- Usually goes live: December 31, 11:30 PM local time

#### Bishkek, Kyrgyzstan
- **Local channels**: Search "Bishkek Ala-Too Square New Year"
- May need to search in Russian: "Бишкек Новый год прямой эфир"
- Usually goes live: December 31, 11:00 PM local time

#### Athens, Greece
- **ERT**: Search "ERT New Year Greece"
- Often shows Syntagma Square celebrations
- Usually goes live: December 31, 11:30 PM local time

#### Reykjavik, Iceland
- **RÚV** (Iceland National Broadcasting): Search "RUV New Year Iceland"
- Famous for spectacular fireworks
- Usually goes live: December 31, 11:00 PM local time

#### Santiago/Valparaíso, Chile
- **TVN Chile**: Search "TVN Año Nuevo Valparaíso"
- **24 Horas**: Often streams the famous port fireworks
- Usually goes live: December 31, 11:00 PM local time

### 2. Get the Correct YouTube URL Format

YouTube URLs can be in different formats:
- Regular video: `https://www.youtube.com/watch?v=VIDEO_ID`
- Live stream: `https://www.youtube.com/live/VIDEO_ID`
- Short URL: `https://youtu.be/VIDEO_ID`

**All formats work!** The component automatically converts them to embed format.

### 3. Update the Code

Edit `app/components/stream-component.tsx`:

```typescript
{
  id: "1",
  city: "Auckland",
  country: "New Zealand",
  countryCode: "nz",
  timezone: "Pacific/Auckland",
  gmtOffset: 46800,
  embedUrl: "https://www.youtube.com/watch?v=NEW_VIDEO_ID", // Update this
},
```

### 4. Testing

After updating, run:
```bash
pnpm run dev
```

Visit `http://localhost:5173/stream` to verify the streams load correctly.

## Tips for Finding Good Streams

1. **Look for official news channels**: They usually have reliable streams
2. **Check community streams**: Sometimes community organizers create multi-city streams
3. **Search early**: Popular stream URLs often get shared on social media
4. **Have backups**: Some streams may go offline; keep alternative URLs ready
5. **Test before NYE**: Make sure the URL works and the stream quality is good

## Current Stream Status

As of now, the app uses placeholder streams (24/7 news channels or scenic streams) to demonstrate functionality. These should be replaced with actual NYE celebration streams when available.

## Automatic Filtering

The app automatically shows streams based on proximity to midnight:
- **More than 1 day away**: Shows all streams
- **Within 24 hours**: Shows only streams within 6 hours before/after midnight
- **Maximum**: Displays up to 3 streams simultaneously

This ensures users see the most relevant celebrations happening now or soon.

## Need Help?

If you're unsure about a stream URL, you can:
1. Search YouTube directly for "[City] New Year live stream 2026"
2. Check the official social media of local news channels
3. Look for community-created "Around the World" compilation streams
4. Leave the `embedUrl` field empty to show "STANDBY" placeholder

---

**Pro tip**: Major cities usually announce their official live stream partners on their tourism websites about 2 weeks before NYE!
