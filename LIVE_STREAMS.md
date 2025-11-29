# Live Streams Configuration

**UPDATE:** Stream locations are now managed in Supabase.

## Managing Streams in Supabase

1.  Go to your Supabase Dashboard.
2.  Open the Table Editor and select the `streams` table.
3.  You can add, edit, or delete streams directly in the dashboard.

### Table Structure

-   `city`: City name (e.g., "Auckland")
-   `country`: Country name (e.g., "New Zealand")
-   `country_code`: ISO country code (e.g., "nz") - used for flags
-   `timezone`: Timezone identifier (e.g., "Pacific/Auckland")
-   `gmt_offset`: Offset in seconds (e.g., 46800 for UTC+13)
-   `embed_url`: The URL of the stream (YouTube, Twitch, or HLS/m3u8)
-   `platform`: Stream platform ('youtube', 'twitch', 'hls', 'iframe')

### Supported Platforms

-   **YouTube**: Use the full URL (e.g., `https://www.youtube.com/watch?v=...`) or short URL. Set platform to `youtube`.
-   **Twitch**: Use the channel URL. Set platform to `twitch`.
-   **HLS (Blob)**: Use the `.m3u8` URL. Set platform to `hls`.
-   **Generic Iframe**: Use the embed URL. Set platform to `iframe`.

## Finding Streams

(Same advice as before applies for finding streams)

### 1. Find New Year's Eve Live Streams
...
