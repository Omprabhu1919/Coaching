# Video Setup Guide

Your dashboard now includes a professional video player with authentication protection. Here's how to add your own videos:

## Current Setup

- ✅ Authentication protection - only logged-in users can access videos
- ✅ Professional HTML5 video player with controls
- ✅ Video list showing all available videos
- ✅ Lesson-based video organization

## Adding Your Own Videos

### Option 1: Replace Video URLs in Code (Quick Start)

1. Open `src/data/videos.ts`
2. Replace the `videoUrl` values with your actual video URLs
3. You can use:
   - **Direct video file URLs** (hosted on your server, S3, Cloudflare, etc.)
   - **YouTube/Vimeo embed URLs** (requires modifying VideoPlayer component)
   - **Supabase Storage URLs** (recommended for production)

### Option 2: Use Supabase Storage (Recommended for Production)

1. **Set up Supabase Storage:**
   - Go to your Supabase dashboard
   - Navigate to **Storage** in the left sidebar
   - Create a new bucket called `videos` (make it public or use signed URLs)
   - Upload your video files

2. **Update video URLs:**
   - Get the public URL for each video from Supabase Storage
   - Update `src/data/videos.ts` with these URLs

3. **Example Supabase Storage URL format:**
   ```
   https://[your-project-id].supabase.co/storage/v1/object/public/videos/lesson-1.mp4
   ```

### Option 3: Store Videos in Database (Advanced)

1. **Create a videos table in Supabase:**
   ```sql
   CREATE TABLE videos (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     title TEXT NOT NULL,
     description TEXT,
     video_url TEXT NOT NULL,
     thumbnail_url TEXT,
     duration TEXT,
     lesson_id INTEGER NOT NULL,
     order_index INTEGER,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

2. **Update the dashboard to fetch videos from Supabase:**
   - Modify `src/app/dashboard/page.tsx` to fetch videos from your database
   - Use the Supabase client to query the videos table

## Video Format Recommendations

- **Format:** MP4 (H.264 codec) for best browser compatibility
- **Resolution:** 1080p (1920x1080) recommended
- **File Size:** Keep under 500MB per video for better loading
- **Duration:** 10-30 minutes per lesson video is ideal

## Video Player Features

The current video player includes:
- ✅ Play/Pause controls
- ✅ Progress bar with seeking
- ✅ Volume control with mute
- ✅ Time display (current/total)
- ✅ Fullscreen support
- ✅ Auto-hiding controls on hover
- ✅ Responsive design

## Customizing the Video Player

To customize the player, edit `src/components/VideoPlayer.tsx`:
- Change colors in the className attributes
- Modify control layout
- Add additional features (speed control, subtitles, etc.)

## Testing

1. Make sure you're logged in
2. Navigate to `/dashboard`
3. Click on different lessons in the sidebar
4. Click on videos in the "All Course Videos" section
5. Test video controls (play, pause, volume, fullscreen)

## Security Notes

- ✅ Dashboard is protected - unauthenticated users are redirected to `/login`
- ✅ Videos are only accessible to logged-in users
- ⚠️ If using public video URLs, consider adding additional access controls
- ⚠️ For sensitive content, use Supabase Storage with signed URLs or Row Level Security (RLS)

## Next Steps

- Replace placeholder video URLs with your actual videos
- Consider adding video thumbnails
- Add video progress tracking (save where users left off)
- Implement video completion tracking
- Add video download functionality (if needed)
