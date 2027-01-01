// Paths are relative to your portfolio's public/ directory.
// Keep the original MKV as the fallback if no MP4 has been exported yet.
export const portfolioVideos = [
  { title: 'Headphones Animation', src: '/assets/creative-corner/headphones-animation.webm' },
  { title: 'Fire', src: '/assets/creative-corner/fire-abstract.webm' },
  { title: 'Mechanical Keyboard', src: '/assets/creative-corner/mechanical-keyboard.webm' },
  { title: 'Abstract Flow', src: '/assets/creative-corner/ship-in-bottle.webm' },
  { title: 'Car Fall Animation', src: '/assets/creative-corner/car-fall-animation.webm' },
  { title: 'Five Loaders', src: '/assets/creative-corner/five-loaders.mp4' },
];

const shapes = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>',
  expand: '<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
  previous: '<path d="m14.5 5-7 7 7 7"/>',
  next: '<path d="m9.5 5 7 7-7 7"/>',
  pause: '<path d="M7 5h2v14H7zm8 0h2v14h-2z" fill="currentColor"/>',
  play: '<path d="M6 4v16l13-8z" fill="currentColor"/>',
  close: '<path d="M5 5l14 14M5 19 19 5"/>',
  drag: '<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 6v4M3 10l-2 2 2 2m18-4 2 2-2 2"/>',
};
const icon = (name, size = 21) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
const logo = `<svg aria-hidden="true" viewBox="0 20 128 104" xmlns="http://www.w3.org/2000/svg"><path d="M84.665 108.417c-17.386 0-31.479-13.294-31.479-29.691 0-16.395 14.093-29.689 31.479-29.689 17.387 0 31.48 13.294 31.48 29.689 0 16.397-14.093 29.691-31.48 29.691z" fill="#fff"/><path d="M66.54 75.381c.23-4.165 2.275-7.841 5.353-10.444 3.024-2.559 7.087-4.122 11.524-4.122 4.437 0 8.5 1.563 11.524 4.122 3.078 2.603 5.12 6.279 5.355 10.442.235 4.287-1.486 8.27-4.506 11.216-3.079 3.002-7.466 4.888-12.373 4.888-4.907 0-9.297-1.886-12.376-4.888-3.02-2.948-4.738-6.929-4.5-11.214" fill="#265787"/><path d="M39.657 83.815c.028 1.627.55 4.797 1.33 7.278 1.64 5.24 4.424 10.088 8.299 14.364a42.897 42.897 0 0 0 14.514 10.42 46.667 46.667 0 0 0 19.064 3.967 46.811 46.811 0 0 0 19.058-4.03c5.649-2.528 10.536-6.066 14.509-10.467 3.867-4.288 6.647-9.15 8.29-14.392a36.59 36.59 0 0 0 1.557-8.033c.207-2.656.119-5.32-.257-7.978a37.1 37.1 0 0 0-5.29-14.477 40.573 40.573 0 0 0-9.65-10.642l.006-.005-39.052-29.99-.1-.08c-2.567-1.965-6.876-1.96-9.692.013-2.852 1.995-3.173 5.289-.64 7.372l-.007.008 16.286 13.25-49.651.05h-.07c-4.102.002-8.043 2.7-8.829 6.099-.797 3.469 1.992 6.343 6.254 6.362v.011l25.163-.047L5.84 87.337l-.172.13C1.435 90.709.063 96.105 2.729 99.519c2.711 3.474 8.467 3.477 12.75.016l24.507-20.054s-.354 2.71-.329 4.334zm62.976 9.062c-5.048 5.15-12.113 8.066-19.77 8.08-7.656.017-14.726-2.877-19.777-8.016a23.495 23.495 0 0 1-5.4-8.45 21.98 21.98 0 0 1-1.241-9.439 22.325 22.325 0 0 1 2.71-8.89 24.552 24.552 0 0 1 6.008-7.145c4.907-4.002 11.153-6.166 17.695-6.174 6.542-.008 12.788 2.138 17.695 6.124a24.436 24.436 0 0 1 6.008 7.12 22.375 22.375 0 0 1 2.71 8.885 21.996 21.996 0 0 1-1.241 9.438 23.623 23.623 0 0 1-5.397 8.467" fill="#e87d0d"/></svg>`;
const mod = (x, n) => ((x % n) + n) % n;
const number = n => String(n).padStart(2, '0');

// A continuous speed curve with a slow drift near each centered video.
// Its average speed is one panel per cycle. It never comes to a stop.
export function positionAt(time) {
  const tau = 2 * Math.PI;
  const t = tau * time;
  return time - .92 * (1.5 * Math.sin(t) - .3 * Math.sin(2*t) + Math.sin(3*t)/30) / tau;
}

// Five panels are sufficient to wrap the back of the reel outside the viewport.
export function panelPose(offset, width, gap) {
  const step = .4;
  const radius = (width + gap) / (2 * Math.tan(step/2));
  const angle = offset * step;
  return { x: radius * Math.sin(angle), z: radius * (Math.cos(angle) - 1), angle };
}

function addVideo(video, item, failed, signal) {
  let retried = false;
  video.muted = true;
  video.playsInline = true;
  video.loop = true;
  video.preload = 'auto';
  if (item.poster) video.poster = item.poster;
  video.addEventListener('error', () => {
    if (item.fallback && !retried) {
      retried = true;
      const shouldPlay = video.dataset.running === 'true' || video.controls;
      video.src = item.fallback;
      if (shouldPlay) video.play().catch(() => {});
    } else failed();
  }, { signal });
  video.src = item.src;
}

export function mountCreativeCorner(host, {
  videos = portfolioVideos,
  secondsPerVideo = 7.5,
  galleryHref = '/gallery',
  onGalleryClick = null,
} = {}) {
  if (videos.length < 5) throw new Error('The reel requires at least five videos.');
  const count = videos.length;
  const lifetime = new AbortController();
  const { signal } = lifetime;
  const on = (el, name, fn, options) => el.addEventListener(name, fn, { ...options, signal });
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reel = document.createElement('div');
  reel.className = 'cc-reel';
  reel.setAttribute('role', 'region');
  reel.setAttribute('aria-roledescription', 'carousel');
  reel.setAttribute('aria-label', '3D design and animation');
  const galleryTag = galleryHref ? 'a' : 'button type="button"';
  reel.innerHTML = `
    <header class="cc-heading cc-row">
      <div>
        <p class="cc-kicker">${logo}Creative Corner</p>
        <h2>3D Design &amp; Animation<span aria-hidden="true">.</span></h2>
      </div>
      <${galleryTag} class="cc-gallery">${icon('grid',18)} View 3D Gallery</${galleryHref ? 'a' : 'button'}>
    </header>
    <div class="cc-stage"></div>
    <div class="cc-controls cc-row">
      <div class="cc-nav" role="group" aria-label="Choose an animation">
        <button type="button" class="cc-circle cc-prev" aria-label="Previous video">${icon('previous')}</button>
        <div class="cc-pages"></div>
        <button type="button" class="cc-circle cc-next" aria-label="Next video">${icon('next')}</button>
      </div>
    </div>
    <span class="cc-sr" aria-live="polite"></span>
    <dialog class="cc-dialog" aria-labelledby="cc-modal-title">
      <div class="cc-dialog-head">
        <h3 id="cc-modal-title"></h3>
        <button class="cc-circle cc-close" type="button" aria-label="Close viewer" autofocus>${icon('close')}</button>
      </div>
      <div class="cc-content"></div>
    </dialog>`;
  host.replaceChildren(reel);
  const get = selector => reel.querySelector(selector);
  const stage = get('.cc-stage');
  const toggle = get('.cc-toggle');
  const dialog = get('dialog');
  const content = get('.cc-content');
  const pages = get('.cc-pages');
  let paused = motion.matches, visible = false, active = -1;
  let width = 1, gap = 1, time = 0, position = 0;
  let frameId = 0, previousTime = 0, tween = null, drag = null;
  let wheelTimer = 0, wheeling = false, suppressClick = false;
  let modalEvents;
  const cards = videos.map((item, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'cc-card';
    card.dataset.index = i;
    card.innerHTML = `<video muted playsinline loop aria-hidden="true"></video>
      <span class="cc-caption">
        <span class="cc-title">
          <span class="cc-count">${number(i+1)} <span>/ ${number(count)}</span></span>
          <span class="cc-name"></span>
        </span>
        <span class="cc-expand">${icon('expand')}</span>
      </span>`;
    card.querySelector('.cc-name').textContent = item.title;
    const video = card.querySelector('video');
    addVideo(video, item, () => {
      const note = document.createElement('span');
      note.textContent = 'Video unavailable';
      note.className = 'cc-unavailable';
      card.append(note);
    }, signal);
    stage.append(card);
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'cc-page';
    dot.setAttribute('aria-label', `Show ${item.title}, ${i+1} of ${count}`);
    pages.append(dot);
    on(dot, 'click', () => choose(i));
    on(card, 'click', event => {
      if (event.detail && suppressClick) return;
      if (i === active) showVideo(i);
      else choose(i);
    });
    return { card, video, dot, inView: false };
  });

  function measure() {
    // Use the actual viewport excluding scrollbars, even within a max-width parent.
    const viewport = document.documentElement.clientWidth;
    const left = host.getBoundingClientRect().left;
    reel.style.setProperty('--cc-width', viewport + 'px');
    reel.style.setProperty('--cc-offset', -left + 'px');
    const fraction = Math.min(.82, Math.max(.505, .505 + (1100 - viewport) * .00045));
    width = viewport * fraction;
    gap = Math.min(44, Math.max(12, viewport * .016));
    stage.style.setProperty('--cc-card-width', width + 'px');
    stage.style.setProperty('--cc-height', width * .594 + 'px');
    stage.style.setProperty('--cc-lens', width * 1.38 + 'px');
    draw();
  }

  function draw() {
    const center = mod(Math.round(position), count);
    const changed = active !== center;
    const refocus = changed && stage.contains(document.activeElement) && !drag;
    active = center;
    cards.forEach(({ card, dot }, i) => {
      // Wrap only behind the visible arc. No duplicated video elements.
      const d = mod(i - position + count/2, count) - count/2;
      const distance = Math.abs(d);
      // Start the next clip just before it enters the viewport.
      const inView = distance < 1.86;
      if (cards[i].inView !== inView) {
        cards[i].inView = inView;
        syncVideo(cards[i]);
      }
      card.style.visibility = inView ? 'visible' : 'hidden';
      if (inView) {
        const { x, z, angle } = panelPose(d, width, gap);
        card.style.transform = `translate(-50%,-50%) translate3d(${x}px,0,${z}px) rotateY(${angle}rad)`;
        card.style.zIndex = String(10 - Math.round(distance * 4));
        card.style.setProperty('--shade', Math.min(.56, .37*distance));
        card.style.setProperty('--caption', Math.max(0, Math.min(1, (0.5 - distance) * 4.4)));
      }
      if (changed) {
        card.tabIndex = i === center ? 0 : -1;
        card.setAttribute('aria-label', (i === center ? 'Watch ' : 'Center ') + videos[i].title);
        dot.setAttribute('aria-current', String(i === center));
      }
    });
    if (refocus) cards[center].card.focus({ preventScroll: true });
  }

  function syncVideo({ video, inView }) {
    const onScreen = visible && inView && !document.hidden && !dialog.open;
    const running = onScreen && !paused;
    if (onScreen && !video.poster && video.preload === 'none') video.preload = 'metadata';
    if (video.dataset.running === String(running)) return;
    video.dataset.running = String(running);
    if (running) video.play().catch(() => {}); // The expanded player still supports manual play.
    else video.pause();
  }
  function animate(now) {
    frameId = 0;
    const delta = previousTime ? Math.min(64, now - previousTime) : 0;
    previousTime = now;
    if (tween) {
      const t = Math.min(1, (now - tween.start) / tween.duration);
      position = tween.from + (tween.to - tween.from) * (1 - (1-t)**4);
      if (t >= 1) {
        position = time = mod(tween.to, count);
        tween = null;
      }
    } else {
      time = mod(time + delta / (1000 * Math.max(1, secondsPerVideo)), count);
      position = positionAt(time);
    }
    draw();
    schedule();
  }
  function schedule() {
    const run = visible && !document.hidden && !dialog.open && !drag && !wheeling && (tween || !paused);
    if (run && !frameId) frameId = requestAnimationFrame(animate);
    if (!run) {
      cancelAnimationFrame(frameId);
      previousTime = frameId = 0;
    }
  }
  function sync() {
    cards.forEach(syncVideo);
    schedule();
  }
  function setPaused(value) {
    paused = value;
    if (toggle) {
      const label = paused ? 'Play reel' : 'Pause reel';
      toggle.setAttribute('aria-label', label);
      toggle.innerHTML = icon(paused ? 'play' : 'pause', 18) + '<span>' + label + '</span>';
    }
    sync();
  }
  function go(target) {
    clearTimeout(wheelTimer);
    wheelTimer = 0;
    wheeling = false;
    const index = mod(target, count);
    get('.cc-sr').textContent = `${videos[index].title}, ${index+1} of ${count}`;
    if (motion.matches || Math.abs(position-target) < .001) {
      position = time = index;
      tween = null;
      draw();
    } else {
      tween = { from: position, to: target, start: performance.now(), duration: 520 };
    }
    schedule();
  }
  function choose(i) {
    go(i + Math.round((position - i)/count) * count);
  }
  function step(dir) {
    go((tween?.to ?? Math.round(position)) + dir);
  }
  on(get('.cc-prev'), 'click', () => step(-1));
  on(get('.cc-next'), 'click', () => step(1));
  if (toggle) on(toggle, 'click', () => setPaused(!paused));
  on(motion, 'change', () => setPaused(motion.matches));
  on(stage, 'focusin', e => {
    // A tabbed-to clip must stay under keyboard focus until the user resumes.
    if (e.target === cards[active]?.card && !drag && !paused && e.target.matches(':focus-visible')) setPaused(true);
  });
  on(reel, 'keydown', e => {
    if (dialog.open || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    }
  });

  // Capture on the button so a stationary press remains a normal click.
  on(stage, 'pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    suppressClick = false;
    drag = { id: e.pointerId, x: e.clientX, start: position, last: e.clientX, at: e.timeStamp, speed: 0 };
    e.target.setPointerCapture(e.pointerId);
    schedule();
  });
  on(stage, 'pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!suppressClick && Math.abs(e.clientX - drag.x) < 5) return;
    suppressClick = true;
    stage.dataset.dragging = '';
    tween = null;
    position = drag.start + (drag.x - e.clientX) / (width + gap);
    const dt = e.timeStamp - drag.at;
    if (dt > 0) drag.speed = (drag.last - e.clientX) / (width + gap) / dt;
    drag.at = e.timeStamp;
    drag.last = e.clientX;
    draw();
  });
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const { start, at, speed } = drag;
    drag = null;
    delete stage.dataset.dragging;
    if (!suppressClick) return schedule();
    const dx = position - start;
    const flick = e.timeStamp - at < 100 ? Math.max(-.7, Math.min(.7, speed * 170)) : 0;
    const target = Math.round(position + flick);
    const advance = Math.abs(dx) > .14 && target === Math.round(start);
    go(advance ? target + Math.sign(dx) : target);
  }
  on(stage, 'lostpointercapture', release);
  on(stage, 'pointerup', release);
  on(stage, 'pointercancel', release);
  on(stage, 'wheel', e => {
    if (e.ctrlKey || drag || (!e.shiftKey && Math.abs(e.deltaX) <= Math.abs(e.deltaY))) return;
    e.preventDefault();
    const dx = e.deltaX || e.deltaY;
    if (!dx) return;
    const factor = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? width : 1;
    if (motion.matches) {
      if (!wheelTimer) step(Math.sign(dx));
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => { wheelTimer = 0; }, 150);
      return;
    }
    tween = null;
    wheeling = true;
    position += (dx * factor) / width;
    draw();
    schedule();
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => go(Math.round(position)), 150);
  }, { passive: false });

  function openViewer(title) {
    modalEvents?.abort();
    modalEvents = new AbortController();
    get('#cc-modal-title').textContent = title;
    content.replaceChildren();
    if (!dialog.open) dialog.showModal();
    get('.cc-close').focus({ preventScroll: true });
    sync();
  }
  function showVideo(index) {
    const item = videos[index];
    openViewer(item.title);
    const player = document.createElement('video');
    player.controls = true;
    player.setAttribute('aria-label', item.title);
    content.append(player);
    addVideo(player, item, () => {
      const error = document.createElement('p');
      error.className = 'cc-error';
      error.textContent = 'This video could not be loaded. Check its file path and format.';
      content.replaceChildren(error);
    }, modalEvents.signal);
    player.play().catch(() => {});
  }
  function closeViewer() {
    modalEvents?.abort();
    content.querySelector('video')?.pause();
    content.replaceChildren();
    sync();
  }
  on(dialog, 'close', closeViewer);
  on(get('.cc-close'), 'click', () => dialog.close());
  on(dialog, 'click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  const gallery = get('.cc-gallery');
  if (galleryHref) {
    gallery.href = galleryHref;
    if (onGalleryClick) {
      on(gallery, 'click', (e) => {
        e.preventDefault();
        onGalleryClick();
      });
    }
  } else on(gallery, 'click', () => {
    openViewer('3D Gallery');
    const grid = document.createElement('div');
    grid.className = 'cc-grid';
    videos.forEach((item, i) => {
      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = 'cc-thumb';
      if (item.poster) {
        const img = document.createElement('img');
        img.src = item.poster;
        img.alt = '';
        thumb.append(img);
      }
      const title = document.createElement('span');
      title.textContent = item.title;
      thumb.append(title);
      thumb.onclick = () => { choose(i); showVideo(i); };
      grid.append(thumb);
    });
    content.append(grid);
  });

  measure();
  setPaused(paused);
  const sizeObserver = new ResizeObserver(measure);
  sizeObserver.observe(host);
  sizeObserver.observe(document.documentElement);
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  viewObserver.observe(stage);
  on(window, 'resize', measure);
  on(document, 'visibilitychange', sync);

  return () => {
    lifetime.abort();
    modalEvents?.abort();
    sizeObserver.disconnect();
    viewObserver.disconnect();
    clearTimeout(wheelTimer);
    cancelAnimationFrame(frameId);
    if (dialog.open) dialog.close();
    reel.querySelectorAll('video').forEach(video => {
      video.pause();
      video.removeAttribute('src');
      video.load();
    });
    reel.remove();
  };
}
