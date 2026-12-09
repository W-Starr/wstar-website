(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  function tick() {
    var now = Date.now(), j = NexusGalaxy.journey(now), left = Math.max(0, NexusGalaxy.START - now), s = Math.floor(left / 1000);
    var parts = { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 };
    Object.keys(parts).forEach(function (k) { $(k).textContent = String(parts[k]).padStart(2, '0'); });
    var after = j.state === 'after', started = after || j.state === 'arrived';
    $('digits').hidden = started;
    /* Once the day is over the page becomes the record of the event. */
    document.documentElement.classList.toggle('past', after);
    /* The timeline marks where the journey is right now. */
    var at = { waiting: 0, travelling: 1, arrived: 2, after: 3 }[j.state];
    document.querySelectorAll('.steps li').forEach(function (li, n) { li.classList.toggle('now', n === at); });
    $('see-close').hidden = started;
    if (after) document.title = 'The Opportunity Nexus | 19 December 2026';
    $('clock-label').textContent = after ? 'The webinar was on 19 December 2026' : started ? 'The webinar has started' : 'Countdown to the webinar';
    var status = after ? 'The Nexus lit up on 19 December and scattered into new stars.'
      : started ? 'The light has arrived. The Opportunity Nexus is lit for the day.'
      : j.state === 'waiting' ? 'The light sets off when registration opens on 9 December at 2:00 p.m. WAT.'
      : 'The light is ' + Math.floor(j.p * 100) + '% of the way to the Nexus. It lights up when the webinar starts.';
    if ($('journey-status').textContent !== status) $('journey-status').textContent = status;
  }
  tick();
  setInterval(tick, 1000);

  /* Camera: framed on the hero stage, then eased through the three story stages as the page scrolls. */
  var stage = $('stage'), canvas = $('sky'), after = $('after');
  var chapters = Array.prototype.slice.call(document.querySelectorAll('.chapter'));
  var shots = [
    { zoom: 1.2, yaw: -0.55, pitch: 1.15, target: [-0.45, 0, 0.3] },
    { zoom: 1.45, yaw: 0.4, pitch: 0.72, target: [0.22, 0, -0.12] },
    { zoom: 1.75, yaw: 0.95, pitch: 0.58, target: [0, 0, 0] }
  ];

  function anchor() {
    var box = canvas.getBoundingClientRect(), r = stage.getBoundingClientRect();
    var from = { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, s: Math.min(r.width, r.height * 1.3) / 2.5, zoom: 1, yaw: 0, pitch: 0.95, target: [0, 0, 0] };
    if (reduced || (galaxy && galaxy.view().following)) return from; /* the close-up stays framed on the stage */
    var vh = window.innerHeight, y = window.scrollY, narrow = box.width <= 860;
    var wide = { x: box.width * (narrow ? 0.5 : 0.68), y: box.height * (narrow ? 0.36 : 0.52), s: narrow ? box.width * 0.42 : box.height * 0.4 };
    var at = chapters.map(function (c) { var b = c.getBoundingClientRect(); return b.top + y + b.height / 2 - vh / 2; });
    var keys = [0].concat(at), i = 0;
    while (i < keys.length - 2 && y > keys[i + 1]) i++;
    var t = Math.min(1, Math.max(0, (y - keys[i]) / Math.max(1, keys[i + 1] - keys[i])));
    t = t * t * (3 - 2 * t);
    var frame = function (n) {
      if (!n) return from;
      var v = shots[n - 1];
      var k = narrow ? 0.35 : 1; /* keep the destination label on screen on phones */
      return { x: wide.x, y: wide.y, s: wide.s, zoom: v.zoom, yaw: v.yaw, pitch: v.pitch, target: [v.target[0] * k, 0, v.target[2] * k] };
    };
    var a = frame(i), b = frame(i + 1), lerp = function (p, q) { return p + (q - p) * t; };
    return { x: lerp(a.x, b.x), y: lerp(a.y, b.y), s: lerp(a.s, b.s), zoom: lerp(a.zoom, b.zoom), yaw: lerp(a.yaw, b.yaw), pitch: lerp(a.pitch, b.pitch),
      target: [lerp(a.target[0], b.target[0]), lerp(a.target[1], b.target[1]), lerp(a.target[2], b.target[2])] };
  }

  /* Reduced motion: the sky scrolls with the page instead of staying fixed, so it must cover the whole hero. */
  if (reduced) canvas.style.height = document.querySelector('.marks').style.height = document.querySelector('.hero').offsetHeight + 'px';

  var galaxy = NexusGalaxy.mount(canvas, { star: $('star'), label: $('star-label'), light: $('light'), follow: $('follow'), readout: $('speed') },
    { anchor: anchor, reducedMotion: reduced, surface: stage });
  window.nexusGalaxy = galaxy;
  $('zoom-in').addEventListener('click', function () { galaxy.zoom(1.3); });
  $('zoom-out').addEventListener('click', function () { galaxy.zoom(1 / 1.3); });
  $('reset').addEventListener('click', function () { galaxy.reset(); });
  $('follow').addEventListener('click', function () { galaxy.follow(!galaxy.view().following); });
  var card = $('explain'), openCard = $('explain-open'), showCard = function (on) {
    card.hidden = !on; openCard.setAttribute('aria-expanded', String(on));
    if (on) card.scrollIntoView({ block: 'nearest' }); else openCard.focus();
  };
  openCard.addEventListener('click', function () { showCard(card.hidden); });
  $('explain-close').addEventListener('click', function () { showCard(false); });
  $('see-close').addEventListener('click', function () {
    stage.scrollIntoView({ behavior: 'instant', block: 'center' });
    galaxy.follow(true);
  });
  /* Scrolling away from the galaxy ends the close-up, so the story camera takes over. */
  window.addEventListener('scroll', function () {
    var r = stage.getBoundingClientRect();
    if (galaxy.view().following && (r.bottom < window.innerHeight * 0.35 || r.top > window.innerHeight * 0.85)) galaxy.reset();
  }, { passive: true });

  if (!reduced) {
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'mouse') galaxy.lean(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5);
    }, { passive: true });
    /* Stop drawing once the opaque sections cover the sky. */
    window.addEventListener('scroll', function () { galaxy.setActive(after.getBoundingClientRect().top > 0); }, { passive: true });
  }

  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.rise,.card').forEach(function (el) { seen.observe(el); });
  } else document.documentElement.classList.remove('js');
})();
