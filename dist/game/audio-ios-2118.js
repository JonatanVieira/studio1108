/* Vialchemy Web: unlock Unity's audio on a real completed touch in iOS.
 * Unity 6000.2's generated audio engine resumes on touchstart/mousedown;
 * WebKit grants touch activation on pointerup/touchend. Keep Unity's own
 * audio sources, volumes, saved preferences, looping and lifecycle intact. */
(() => {
  'use strict';
  const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (!ios) return;
  const contexts = new Set();
  const wrappers = new Map();
  for (const name of ['AudioContext', 'webkitAudioContext']) {
    const Base = window[name];
    if (typeof Base !== 'function') continue;
    if (!wrappers.has(Base)) wrappers.set(Base, new Proxy(Base, {
      construct(target, args, newTarget) {
        const context = Reflect.construct(target, args, newTarget);
        contexts.add(context);
        return context;
      }
    }));
    window[name] = wrappers.get(Base);
  }
  let activated = false;
  function resumeAudio(event) {
    if (!event.isTrusted || document.visibilityState === 'hidden') return;
    if (event.type === 'pointerup' && event.pointerType === 'mouse') return;
    if (event.type === 'keydown' && event.key === 'Escape') return;
    activated = true;
    // The approved music is media playback, not a ringtone. On Safari this
    // keeps the new gapless Web Audio path in the same media category as music.
    try {
      if (navigator.audioSession && navigator.audioSession.type !== 'playback')
        navigator.audioSession.type = 'playback';
    } catch (error) { console.warn('Vialchemy: audio session:', error); }
    for (const ctx of contexts) {
      if (ctx.state === 'closed') { contexts.delete(ctx); continue; }
      if (ctx.state === 'running') continue;
      try { ctx.resume().catch(() => {}); } catch (_) {}
    }
  }
  for (const type of ['pointerup', 'touchend', 'click', 'keydown']) {
    window.addEventListener(type, resumeAudio, { capture: true, passive: true });
  }
  document.addEventListener('visibilitychange', () => {
    if (!activated || document.visibilityState !== 'visible') return;
    // Some WebKit versions require the next completed touch after interruption.
    // The listeners above stay registered so that touch also retries.
    for (const ctx of contexts) {
      if (ctx.state === 'closed') contexts.delete(ctx);
      else if (ctx.state !== 'running') {
        try { ctx.resume().catch(() => {}); } catch (_) {}
      }
    }
  });
})();
