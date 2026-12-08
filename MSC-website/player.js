/* Mermaid SoundcAVe — on-page audio player.
   Any element with class "player" and data-src / data-title / data-sub becomes a player.
   One shared audio element: starting one player pauses the others. Nothing leaves the site. */
(function () {
  var audio = new Audio();
  audio.preload = 'none';
  var active = null;

  var ICON_PLAY = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#02202f"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="#02202f"/></svg>';

  function fmt(s) {
    if (!isFinite(s) || s < 0) return '0:00';
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function build(el) {
    var title = el.dataset.title || 'Listen';
    el.innerHTML =
      '<button class="pbtn" type="button" aria-label="Play ' + title.replace(/"/g, '').replace(/^Play /i, '') + '">' + ICON_PLAY + '</button>' +
      '<div class="pinfo">' +
        '<div class="ptitle"></div>' +
        (el.dataset.sub ? '<div class="psub"></div>' : '') +
        '<div class="pbar" role="slider" aria-label="Seek — ' + title.replace(/"/g, '') + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0"><div class="pfill"></div></div>' +
      '</div>' +
      '<div class="ptime">' + (el.dataset.len || '') + '</div>';
    el.querySelector('.ptitle').textContent = title;
    if (el.dataset.sub) el.querySelector('.psub').textContent = el.dataset.sub;

    el.querySelector('.pbtn').addEventListener('click', function () { toggle(el); });
    var bar = el.querySelector('.pbar');
    bar.addEventListener('click', function (e) {
      if (active !== el) { start(el); }
      var r = bar.getBoundingClientRect();
      var pct = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
      var seek = function () { if (audio.duration) audio.currentTime = pct * audio.duration; };
      if (audio.readyState >= 1) seek(); else audio.addEventListener('loadedmetadata', seek, { once: true });
    });
    bar.addEventListener('keydown', function (e) {
      if (active !== el || !audio.duration) return;
      if (e.key === 'ArrowRight') { audio.currentTime = Math.min(audio.currentTime + 5, audio.duration); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { audio.currentTime = Math.max(audio.currentTime - 5, 0); e.preventDefault(); }
    });
  }

  function setUI(el, playing) {
    if (!el) return;
    el.classList.toggle('is-playing', playing);
    var b = el.querySelector('.pbtn');
    b.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
    b.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + (el.dataset.title || ''));
  }

  function start(el) {
    if (active && active !== el) {
      setUI(active, false);
      active.querySelector('.pfill').style.width = '0%';
    }
    if (active !== el) {
      active = el;
      audio.src = el.dataset.src;
    }
    var p = audio.play();
    if (p && p.catch) p.catch(function () { setUI(el, false); });
    setUI(el, true);
  }

  function toggle(el) {
    if (active === el && !audio.paused) { audio.pause(); setUI(el, false); }
    else { start(el); }
  }

  audio.addEventListener('timeupdate', function () {
    if (!active || !audio.duration) return;
    var pct = (audio.currentTime / audio.duration) * 100;
    active.querySelector('.pfill').style.width = pct + '%';
    active.querySelector('.pbar').setAttribute('aria-valuenow', Math.round(pct));
    active.querySelector('.ptime').textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration);
  });
  audio.addEventListener('ended', function () {
    if (!active) return;
    setUI(active, false);
    active.querySelector('.pfill').style.width = '0%';
    // In a track list, roll straight into the next track — keeps them listening.
    var next = active.nextElementSibling;
    if (next && next.classList.contains('player') && !next.hidden && active.parentNode.classList.contains('tracks')) start(next);
  });

  document.querySelectorAll('.player').forEach(build);
})();
