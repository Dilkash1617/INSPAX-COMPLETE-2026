# INSPAX — Equipment and service video maintenance

## Install safely (existing GitHub repository)
1. Save or commit your current work; keep a backup. Extract INSPAX-equipment-video-patch.zip.
2. Copy the contents of the patch into the SAME project root containing index.html and .git. Choose Replace for existing files. Do not copy into components alone.
3. The patch includes 185 updated service HTML files, 27 new service HTML files, 27 original conceptual cover SVGs, shared equipment navigation and quote updates, video assets, registry, sitemap and this guide. Existing image files and homepage HTML are not replaced.
4. Use Live Server and hard refresh. Test homepage, equipment menu, equipment directory, search, service pages and quote form at desktop and mobile sizes. Test real videos after assigning an approved URL.
5. Review `git status` and `git diff`, then `git add .`, `git commit -m "Connect equipment services and add service videos"`, `git push`.
6. Full website ZIP is also supplied for backup/testing. It excludes the source archive's .git history; do not replace your working repository's .git folder or initialize a new repository just for this update.

## Add a YouTube video
Open `data/service-videos.json` in VS Code. Ctrl+F the exact service name or HTML filename. Locate its entry and change only `url`, keeping JSON syntax. Example structure (replace VIDEO_ID with a real approved 11-character YouTube ID):

```json
"CRACK-ASSESSMENT-MONITORING-inde.html": {
  "title": "Crack Assessment and Monitoring (Width and Propagation)",
  "type": "youtube",
  "url": "https://www.youtube.com/watch?v=VIDEO_ID"
}
```

Normal watch, youtu.be, Shorts, embed and live URLs are accepted. Do not paste iframe HTML. A blank URL hides the entire section; there are no videos assigned initially. The YouTube player loads only on visitor click. Some videos cannot be embedded; the player provides a direct YouTube link. Confirm the video is licensed/approved, embeddable, relevant and has appropriate captions.

## Add an MP4 video
Save the approved compressed MP4 file in `assets/videos/` and set the entry to `"type": "mp4"`, `"url": "assets/videos/your-video.mp4"`. Optionally add `"captions": "assets/videos/your-video.vtt"` (English WebVTT). Same-site MP4 only; no external MP4 or arbitrary code. Keep file names simple and compress footage. Do not upload private client materials. The video appears inline with controls; no autoplay on page load.

## Update images
Each service page contains IMAGE comments before image markup, and notes for hero/background graphics. For an inline image, change its `src` (and `srcset` if present), update its alt text and dimensions if necessary. Existing hero images may be defined in `assets/css/manual-images.css`, a page-specific stylesheet, or inline styles. Directory card covers are controlled by the `image` property in `data/services.json`. The 27 new service covers are clearly labeled conceptual workflow illustrations, not photos; replace with verified equipment-specific images as available. Existing images were preserved byte-for-byte.

## Maintain equipment links
`components/navbar.html` contains the searchable shared equipment menu. `equipment-we-inspect.html` contains the separate directory. Both point directly to service HTML pages. `data/services.json` drives the service menu, directory and enquiry picker; `data/service-videos.json` is keyed by exact filename. Add future service pages to both registries and sitemap.xml; use consistent filename capitalization. Use the mapping CSV to review links. Do not assume that one equipment family implies every specialist test is available.

## Before deployment
The 27 new pages are proposed equipment-specific scopes grounded in the supplied equipment lists; technical management must confirm actual capabilities, especially nuclear safety-class assets, subsea work, hazardous-area and high-voltage systems. No specialist certification or regulated capability has been asserted. Use Hostinger PHP hosting for the enquiry backend; production SMTP and actual email delivery remain pending. GitHub Pages cannot execute PHP. Do not store SMTP credentials in GitHub. Browser navigation in the test environment was blocked by policy: perform actual browser and phone testing before merging/deploying. No real video links or media files were supplied, so real playback remains unverified.
