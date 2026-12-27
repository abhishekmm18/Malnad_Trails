# Media library

Place original photos in the matching images folder. Use hero for the homepage, jeep-adventures for guided drives, scenic-views for viewpoints, nature-escapes for forests and waterfalls, coffee-estates for plantations, destinations for locations, and gallery for other approved photos.

Place MP4 clips in the corresponding videos folder. Store a poster image in the matching images folder and reference it from the video configuration.

## Preparing files

Prefer WebP or AVIF for photos. Aim for 1920 pixels wide or more for a hero, and 1000 to 1600 pixels wide for cards. Preserve aspect ratios and keep original files separately when editing. The supplied hero PNG is preserved beside its lossless WebP.

Use MP4 with H.264 video and AAC audio for broad playback support. Export at 1080p or 720p, compress to a practical file size, and enable fast start. Provide WebVTT captions for spoken content and meaningful audio.

## Angular references

Add a typed entry in `src/app/core/config/media.config.ts` with a URL beginning `/assets/media/`. Reference that entry from the relevant component or experience data. Add real videos to `media.videos` with a title, description, poster and optional captions URL. The gallery loads a video only after a visitor chooses it.

Reuse entries for the same image. Record source and license information for third party media. Confirm permission before publishing new media.
