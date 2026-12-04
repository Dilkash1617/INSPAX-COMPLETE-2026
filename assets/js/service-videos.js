/* SERVICE VIDEO MANAGER
 * Put URLs in data/service-videos.json, keyed by the exact service HTML filename.
 * Blank URLs hide the section. YouTube and same-site MP4 are supported.
 * YouTube is loaded only after the visitor chooses Play. No autoplay on page load.
 * Never paste arbitrary iframe HTML or third-party JavaScript here.
 */
(() => {
  'use strict';
  const base = new URL('../../', document.currentScript.src);
  const sections = [...document.querySelectorAll('[data-service-video]')];
  if (!sections.length) return;
  const validId = /^[A-Za-z0-9_-]{11}$/;
  function youtubeId(raw) {
    try {
      const u = new URL(raw);
      if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
      if (u.username || u.password) return null;
      const host = u.hostname.toLowerCase();
      const parts = u.pathname.split('/').filter(Boolean);
      let id = null;
      if (host === 'youtu.be') id = parts[0];
      if (['youtube.com','www.youtube.com','m.youtube.com','youtube-nocookie.com','www.youtube-nocookie.com'].includes(host)) {
        if (u.pathname === '/watch') id = u.searchParams.get('v');
        else if (['shorts','embed','live'].includes(parts[0])) id = parts[1];
      }
      return validId.test(id || '') ? id : null;
    } catch { return null; }
  }
  // MP4 files are restricted to the site's own assets/videos directory.
  function mp4Url(raw) {
    try {
      const u = new URL(raw, base);
      const folder = new URL('assets/videos/', base);
      if (u.origin !== folder.origin || !u.pathname.startsWith(folder.pathname) || !/\.mp4$/i.test(u.pathname) || u.username || u.password) return null;
      return u.href;
    } catch { return null; }
  }
  function addLink(parent, text, url) {
    const a = document.createElement('a');
    a.href = url; a.textContent = text; a.target = '_blank'; a.rel = 'noopener noreferrer'; parent.append(a);
  }
  function mount(section, item) {
    if (!item || typeof item.url !== 'string' || !item.url.trim()) return;
    const raw = item.url.trim();
    const type = String(item.type || 'youtube').toLowerCase();
    const id = type === 'youtube' ? youtubeId(raw) : null;
    const mp4 = type === 'mp4' ? mp4Url(raw) : null;
    if (!id && !mp4) { console.warn('Invalid service video URL:', section.dataset.serviceVideo); return; }
    const title = String(item.title || 'Inspection video');
    const player = section.querySelector('[data-video-player]');
    if (!player) return;
    const frame = document.createElement('div'); frame.className = 'ix-video-frame';
    const note = document.createElement('p'); note.className = 'ix-video-note';
    if (id) {
      const play = document.createElement('button'); play.type = 'button'; play.setAttribute('aria-label', 'Play ' + title + ' on YouTube');
      const icon = document.createElement('span'); icon.className = 'ix-video-play-icon'; icon.textContent = '▶'; icon.setAttribute('aria-hidden','true');
      const label = document.createElement('span'); label.textContent = 'Play inspection video'; play.append(icon,label);
      play.addEventListener('click', () => {
        const iframe = document.createElement('iframe'); iframe.title = title;
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
        iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; iframe.allowFullscreen = true;
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.replaceChildren(iframe); iframe.focus();
      }, { once:true });
      frame.append(play);
      note.append('Loads YouTube when played. If embedding is unavailable, ');
      addLink(note, 'watch on YouTube', 'https://www.youtube.com/watch?v=' + id);
      note.append('.');
    } else {
      const video = document.createElement('video'); video.controls = true; video.preload = 'none'; video.playsInline = true;
      video.setAttribute('aria-label', title); video.src = mp4;
      frame.append(video); note.append('If playback is unavailable, '); addLink(note,'open the video',mp4); note.append('.');
      // Optional WebVTT caption file, only if a same-site .vtt path is configured.
      if (typeof item.captions === 'string' && item.captions.trim()) {
        try {
          const c = new URL(item.captions,base); const folder = new URL('assets/videos/',base);
          if (c.origin === folder.origin && c.pathname.startsWith(folder.pathname) && /\.vtt$/i.test(c.pathname)) {
            const track = document.createElement('track'); track.kind='captions'; track.src=c.href; track.srclang='en'; track.label='English'; video.append(track);
          }
        } catch { /* Invalid captions do not prevent playback. */ }
      }
    }
    player.replaceChildren(frame,note); section.hidden = false;
  }
  fetch(new URL('data/service-videos.json',base)).then(r => {if (!r.ok) throw Error('Video registry unavailable');return r.json();}).then(data => { for (const s of sections) mount(s,data[s.dataset.serviceVideo]); }).catch(e => console.warn('Video section hidden:',e.message));
})();
