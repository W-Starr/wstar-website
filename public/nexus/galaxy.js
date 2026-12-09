/* The Opportunity Nexus galaxy. Original procedural artwork by WSTAR Technologies; no third-party imagery.
   Shared by the landing page and (inlined) the registration form. No template literals: Apps Script mangles some. */
(function () {
  'use strict';
  var OPEN = Date.UTC(2026, 11, 9, 13), START = Date.UTC(2026, 11, 19, 13);
  var DAY_END = Date.UTC(2026, 11, 19, 23); /* midnight WAT: the Nexus stays lit until then */
  var DIST = 3.2, TRAIL = 72, SPARKS = 240, STREAKS = 140, CLOSE = 6.5;
  /* Close-up readout: the trip is drawn to galaxy scale, 40,000 light-years in the ten days. */
  var TRIP = 40000, KM_PER_SECOND = Math.round(TRIP * 9.4607e12 / ((START - OPEN) / 1000) / 1e9);

  /* The light's position depends on the clock only: never on page load, time zone or camera. */
  function journey(now) {
    var p = Math.min(1, Math.max(0, (now - OPEN) / (START - OPEN)));
    return { p: p, state: now >= DAY_END ? 'after' : now >= START ? 'arrived' : now >= OPEN ? 'travelling' : 'waiting' };
  }
  /* A comet's sweep from the edge of the galaxy straight in to the Nexus. */
  function path(p) {
    var from = [-0.9, 0.15, 0.8], bend = [-0.55, 0.3, 0.12], to = [0, 0.04, 0], q = 1 - p;
    return [0, 1, 2].map(function (i) { return q * q * from[i] + 2 * q * p * bend[i] + p * p * to[i]; });
  }

  function rng(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function build(density) {
    var R = rng(20261219);
    var gauss = function () { return (R() + R() + R() - 1.5) / 1.5; };
    var mix = function (a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
    var layer = function (n, make) {
      var data = new Float32Array(n * 8);
      for (var i = 0; i < n; i++) data.set(make(i), i * 8);
      return data;
    };
    var arm = function (min, spread, lag) {
      var r = min + Math.pow(R(), 1.35) * (1.55 - min);
      var a = (R() < 0.5 ? 0 : Math.PI) + 2.5 * Math.log(r / 0.12) + lag + gauss() * spread / (0.35 + r);
      var j = gauss() * spread * 0.18;
      return { r: r, x: (r + j) * Math.cos(a), z: (r + j) * Math.sin(a) };
    };
    var warm = [0.74, 0.97, 0.87], white = [0.92, 0.95, 1], blue = [0.43, 0.59, 0.94]; /* Ace-Opportunity blue and green */
    var tint = function (r) { return r < 0.55 ? mix(warm, white, r / 0.55) : mix(white, blue, Math.min(1, (r - 0.55) / 0.7)); };
    var n = function (count) { return Math.round(count * density); };

    return [
      { name: 'sky', soft: 0, spin: 0, data: layer(n(1500), function () {
        var u = R() * 2 - 1, a = R() * Math.PI * 2, d = 3.4 + R() * 4, s = Math.sqrt(1 - u * u);
        var c = R() < 0.2 ? warm : R() < 0.5 ? blue : white;
        return [d * s * Math.cos(a), d * u, d * s * Math.sin(a), 0.006 + Math.pow(R(), 4) * 0.03, c[0], c[1], c[2], 0.3 + R() * 0.65];
      }) },
      { name: 'gas', soft: 1, spin: 1, data: layer(n(520), function () {
        var q = arm(0.18, 0.2, 0), t = R();
        var c = t < 0.55 ? [0.04, 0.34, 0.86] : t < 0.82 ? [0.24, 0.44, 0.88] : [0.17, 0.65, 0.45];
        return [q.x, gauss() * 0.05, q.z, 0.16 + R() * 0.34, c[0], c[1], c[2], 0.035 + R() * 0.055];
      }) },
      { name: 'disc', soft: 0, spin: 1, data: layer(n(11000), function (i) {
        var bulge = i % 6 === 0, loose = i % 4 === 0, q;
        if (bulge) { q = { x: gauss() * 0.34, z: gauss() * 0.34 }; q.r = Math.hypot(q.x, q.z); }
        else q = arm(0.1, loose ? 0.75 : 0.22, 0);
        var c = tint(q.r);
        return [q.x, gauss() * (bulge ? 0.13 : 0.045), q.z, 0.004 + Math.pow(R(), 5) * 0.022, c[0], c[1], c[2], 0.25 + R() * 0.6];
      }) },
      { name: 'core', soft: 1, spin: 0, data: layer(5, function (i) {
        var s = [1.5, 0.95, 0.55, 0.3, 0.16][i], a = [0.09, 0.14, 0.2, 0.28, 0.36][i];
        var c = i < 2 ? [0.2, 0.52, 0.86] : [0.8, 0.92, 1];
        return [0, 0, 0, s, c[0], c[1], c[2], a];
      }) },
      { name: 'dust', soft: 1, spin: 1, over: 1, data: layer(n(900), function () {
        var q = arm(0.2, 0.16, -0.24);
        return [q.x, 0.015 + gauss() * 0.02, q.z, 0.035 + R() * 0.09, 0.02, 0.035, 0.08, (0.07 + R() * 0.13) * Math.min(1, 1.6 - q.r)];
      }) },
      { name: 'near', soft: 0, spin: 0, data: layer(n(110), function () {
        var c = R() < 0.3 ? warm : white;
        return [gauss() * 2.4, 0.25 + R() * 1.1, gauss() * 2.4, 0.007 + R() * 0.016, c[0], c[1], c[2], 0.35 + R() * 0.5];
      }) }
    ];
  }

  var VS = 'attribute vec3 p;attribute float s;attribute vec4 c;' +
    'uniform float uYaw,uPitch,uDist,uF,uSpin,uDpr,uMax;uniform vec2 uCenter,uRes;uniform vec3 uTarget;varying vec4 vC;' +
    'void main(){vec3 q=p;float a=cos(uSpin),b=sin(uSpin);q=vec3(a*q.x-b*q.z,q.y,b*q.x+a*q.z)-uTarget;' +
    'a=cos(uYaw);b=sin(uYaw);q=vec3(a*q.x+b*q.z,q.y,a*q.z-b*q.x);' +
    'a=cos(uPitch);b=sin(uPitch);q=vec3(q.x,a*q.y-b*q.z,b*q.y+a*q.z);' +
    'float d=uDist-q.z;if(d<0.2){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vC=vec4(0.);return;}' +
    'vec2 v=uCenter+vec2(q.x,-q.y)*uF/d;gl_Position=vec4(v.x/uRes.x*2.-1.,1.-v.y/uRes.y*2.,0.,1.);' +
    'float z=s*uF/d*uDpr;float m=max(1.4,uDpr);gl_PointSize=clamp(z,m,uMax);vC=vec4(c.rgb,c.a*clamp(z/m,0.35,1.));}';
  var FS = 'precision mediump float;uniform float uSoft,uGain;varying vec4 vC;' +
    'void main(){float a=1.;if(uSoft<1.5){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;' +
    'a=uSoft>.5?exp(-d*d*3.2)*(1.-d*d):1.-smoothstep(.35,1.,d);}a*=vC.a*uGain;gl_FragColor=vec4(vC.rgb*a,a);}';

  function project(pt, view) {
    var x = pt[0] - view.target[0], y = pt[1] - view.target[1], z = pt[2] - view.target[2];
    var a = Math.cos(view.yaw), b = Math.sin(view.yaw), t = a * x + b * z;
    z = a * z - b * x; x = t;
    a = Math.cos(view.pitch); b = Math.sin(view.pitch); t = a * y - b * z;
    z = b * y + a * z; y = t;
    var d = view.dist - z;
    return { x: view.x + x * view.f / d, y: view.y - y * view.f / d, d: d };
  }

  /* anchor() returns the framing in CSS px relative to the canvas: {x, y, s, yaw, pitch, zoom, target} */
  function mount(canvas, marks, options) {
    var still = options.reducedMotion;
    var layers = build(Math.min(window.innerWidth, 1200) < 700 ? 0.55 : 1);
    var gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
    var ctx2d = gl ? null : canvas.getContext('2d');
    var prog, loc = {}, trailBuf, maxPoint = 64, w = 1, h = 1, dpr = 1;
    var user = { zoom: 1, yaw: 0, pitch: 0 }, shown = { zoom: 1, yaw: 0, pitch: 0 }, lean = [0, 0];
    var following = false, followMix = 0, lightAt = null, streakBuf, streaks = new Float32Array(STREAKS * 16), seeds = [], S = rng(77);
    for (var m = 0; m < STREAKS; m++) {
      var around = S() * Math.PI * 2, off = 0.025 + S() * 0.115;
      seeds.push([off * Math.cos(around), off * Math.sin(around), S(), 0.02 + S() * 0.05]);
    }
    var active = true, last = 0, raf = 0, lit = null, burstFrom = -1;
    var trail = new Float32Array((TRAIL + SPARKS) * 8), sparks = [], R = rng(1912);
    for (var n = 0; n < SPARKS; n++) {
      var u = R() * 2 - 1, turn = R() * Math.PI * 2, far = 0.12 + Math.pow(R(), 0.6) * 0.8, flat = Math.sqrt(1 - u * u), green = R() < 0.6;
      sparks.push([far * flat * Math.cos(turn), far * u * 0.45, far * flat * Math.sin(turn), 0.024 + R() * 0.05, green ? 0.95 : 0.86, green ? 0.72 : 1, green ? 0.48 : 0.74]);
    }

    function init() {
      var shader = function (type, src) {
        var sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
        return sh;
      };
      prog = gl.createProgram();
      gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog); gl.useProgram(prog);
      ['p', 's', 'c'].forEach(function (k) { loc[k] = gl.getAttribLocation(prog, k); gl.enableVertexAttribArray(loc[k]); });
      ['uYaw', 'uPitch', 'uDist', 'uF', 'uSpin', 'uDpr', 'uMax', 'uCenter', 'uRes', 'uTarget', 'uSoft', 'uGain'].forEach(function (k) { loc[k] = gl.getUniformLocation(prog, k); });
      layers.forEach(function (l) {
        l.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, l.buf); gl.bufferData(gl.ARRAY_BUFFER, l.data, gl.STATIC_DRAW);
      });
      trailBuf = gl.createBuffer(); streakBuf = gl.createBuffer();
      maxPoint = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1];
      gl.enable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
    }

    function attribs(buf) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.vertexAttribPointer(loc.p, 3, gl.FLOAT, false, 32, 0);
      gl.vertexAttribPointer(loc.s, 1, gl.FLOAT, false, 32, 12);
      gl.vertexAttribPointer(loc.c, 4, gl.FLOAT, false, 32, 16);
    }

    function size() {
      var r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var cw = Math.round(w * dpr), ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    }

    function place(el, at, show) {
      if (!el) return;
      el.style.transform = 'translate3d(' + at.x.toFixed(1) + 'px,' + at.y.toFixed(1) + 'px,0)';
      el.style.visibility = show && at.d > 0.2 ? 'visible' : 'hidden';
    }

    function draw() {
      var now = Date.now(), a = options.anchor(), j = journey(now), k = still ? 1 : 0.16;
      var flying = j.state === 'waiting' || j.state === 'travelling', comet = path(j.p), base = a.target || [0, 0, 0];
      if (following && !flying) { following = false; user.zoom = 1; }
      followMix += ((following ? 1 : 0) - followMix) * (still ? 1 : 0.3);
      shown.zoom += (user.zoom - shown.zoom) * (still ? 1 : 0.1);
      ['yaw', 'pitch'].forEach(function (key) { shown[key] += (user[key] - shown[key]) * k; });
      var drift = still ? 0 : performance.now() / 1000;
      var view = {
        x: a.x, y: a.y, f: a.s * DIST, dist: DIST / (shown.zoom * (a.zoom || 1)),
        target: [0, 1, 2].map(function (n) { return base[n] + (comet[n] - base[n]) * followMix; }),
        yaw: (a.yaw || 0) + shown.yaw + (still ? 0 : lean[0] * 0.09 + Math.sin(drift / 23) * 0.04),
        pitch: Math.min(1.45, Math.max(0.2, (a.pitch || 0.95) + shown.pitch + (still ? 0 : lean[1] * 0.05)))
      };
      var spin = drift * 0.006;

      var i, p, q, fade;
      for (i = 0; i < TRAIL; i++) {
        p = j.p - i * 0.0042; q = path(p); fade = 1 - i / TRAIL;
        var flick = still ? 1 : 0.8 + 0.2 * Math.sin(i * 0.9 - drift * 5);
        trail.set([q[0], q[1], q[2], (0.02 + 0.12 * fade * fade) * (1 - 0.7 * followMix), 0.62, 0.84, 1, flying ? 0.55 * fade * fade * flick : 0], i * 8);
      }

      /* Dim until the comet lands, fully lit for the event day, a soft afterglow once it has burst. */
      var glow = j.state === 'arrived' ? 1 : j.state === 'after' ? 0.3 : 0;
      lit = lit === null || still ? glow : lit + (glow - lit) * 0.06;

      /* After the day the star bursts into smaller stars: plays once, then they stay. */
      var spread = 0;
      if (j.state === 'after') {
        if (burstFrom < 0) burstFrom = performance.now();
        spread = still ? 1 : 1 - Math.pow(1 - Math.min(1, (performance.now() - burstFrom) / 4500), 3);
      } else burstFrom = -1;
      for (i = 0; i < SPARKS; i++) {
        var d = sparks[i], twinkle = still ? 1 : 0.75 + 0.25 * Math.sin(drift * 2 + i);
        trail.set([d[0] * spread, 0.04 + d[1] * spread, d[2] * spread, d[3], d[6], d[4], d[5], j.state === 'after' ? 0.9 * twinkle : 0], (TRAIL + i) * 8);
      }

      if (gl) {
        gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(loc.uYaw, view.yaw); gl.uniform1f(loc.uPitch, view.pitch); gl.uniform1f(loc.uDist, view.dist);
        gl.uniform1f(loc.uF, view.f); gl.uniform1f(loc.uDpr, dpr); gl.uniform1f(loc.uMax, maxPoint);
        gl.uniform2f(loc.uCenter, view.x, view.y); gl.uniform2f(loc.uRes, w, h); gl.uniform3fv(loc.uTarget, view.target);
        var pass = function (buf, count, soft, over, turn, gain) {
          attribs(buf);
          gl.blendFunc(gl.ONE, over ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE);
          gl.uniform1f(loc.uSoft, soft); gl.uniform1f(loc.uSpin, turn); gl.uniform1f(loc.uGain, gain);
          gl.drawArrays(gl.POINTS, 0, count);
        };
        layers.forEach(function (l) {
          pass(l.buf, l.data.length / 8, l.soft, l.over, l.spin ? spin : 0, l.name === 'core' ? 0.35 + 1.45 * lit : l.over ? 1 : 0.92 + 0.3 * lit);
        });
        gl.bindBuffer(gl.ARRAY_BUFFER, trailBuf); gl.bufferData(gl.ARRAY_BUFFER, trail, gl.DYNAMIC_DRAW);
        pass(trailBuf, TRAIL + SPARKS, 1, 0, 0, 1);
        /* Up close, the dust the comet is tearing past. The comet's own position still comes from the clock. */
        var rush = j.state === 'travelling' ? Math.min(1, Math.max(0, (shown.zoom - 1.8) / 3.5)) * followMix : 0;
        if (rush > 0.01) {
          var ahead = path(j.p + 0.01), f = [ahead[0] - comet[0], ahead[1] - comet[1], ahead[2] - comet[2]];
          var len = Math.hypot(f[0], f[1], f[2]);
          f = [f[0] / len, f[1] / len, f[2] / len];
          var flat = Math.hypot(f[0], f[2]) || 1, side = [-f[2] / flat, 0, f[0] / flat];
          var up = [side[1] * f[2] - side[2] * f[1], side[2] * f[0] - side[0] * f[2], side[0] * f[1] - side[1] * f[0]];
          var t = still ? 0 : performance.now() / 1000;
          for (i = 0; i < STREAKS; i++) {
            var seed = seeds[i], ride = (((seed[2] - t * 2.2) % 1) + 1) % 1, along = (ride - 0.5) * 0.3;
            var edge = Math.sin(ride * Math.PI) * rush;
            for (var end = 0; end < 2; end++) {
              var reach = along + end * seed[3] * rush;
              streaks.set([0, 1, 2].map(function (n) { return comet[n] + side[n] * seed[0] + up[n] * seed[1] + f[n] * reach; })
                .concat([0.01, 0.75, 0.88, 1, end ? 0 : 0.95 * edge]), i * 16 + end * 8);
            }
          }
          attribs(streakBuf); gl.bufferData(gl.ARRAY_BUFFER, streaks, gl.DYNAMIC_DRAW);
          gl.blendFunc(gl.ONE, gl.ONE); gl.uniform1f(loc.uSoft, 2); gl.uniform1f(loc.uSpin, 0); gl.uniform1f(loc.uGain, 1);
          gl.drawArrays(gl.LINES, 0, STREAKS * 2);
        }
      } else if (ctx2d) {
        /* No WebGL: draw a lighter version of the same scene with the same camera. */
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0); ctx2d.clearRect(0, 0, w, h);
        var c = project([0, 0, 0], view), g = ctx2d.createRadialGradient(c.x, c.y, 0, c.x, c.y, a.s * 0.8);
        g.addColorStop(0, 'rgba(150,190,255,.75)'); g.addColorStop(1, 'rgba(0,82,204,0)');
        ctx2d.fillStyle = g; ctx2d.fillRect(0, 0, w, h);
        layers.forEach(function (l) {
          if (l.soft) return;
          for (var m = 0; m < l.data.length; m += 24) {
            var d = l.data, s = project([d[m], d[m + 1], d[m + 2]], view);
            if (s.d < 0.2) continue;
            ctx2d.fillStyle = 'rgba(' + (d[m + 4] * 255 | 0) + ',' + (d[m + 5] * 255 | 0) + ',' + (d[m + 6] * 255 | 0) + ',' + d[m + 7] + ')';
            ctx2d.fillRect(s.x, s.y, 1.4, 1.4);
          }
        });
      }

      var dest = project([0, 0.04, 0], view), light = project(path(j.p), view);
      place(marks.star, dest, true);
      place(marks.label, dest, true);
      place(marks.light, light, flying);
      lightAt = flying ? light : null;
      if (marks.light) marks.light.classList.toggle('close', followMix > 0.5);
      if (marks.follow) {
        marks.follow.hidden = !flying;
        var label = following ? 'Stop following' : 'Follow the comet';
        if (marks.follow.textContent !== label) marks.follow.textContent = label;
      }
      if (marks.readout) {
        marks.readout.hidden = !following;
        if (following) marks.readout.textContent = j.state === 'waiting'
          ? 'The comet is waiting. It sets off on 9 December at 2:00 p.m. WAT.'
          : (TRIP * (1 - j.p)).toLocaleString('en-GB', { minimumFractionDigits: 3, maximumFractionDigits: 3 }) +
            ' light-years to go. At galaxy scale that is ' + KM_PER_SECOND + ' billion km every second.';
      }
      if (marks.star) {
        marks.star.classList.toggle('arrived', j.state === 'arrived');
        marks.star.classList.toggle('after', j.state === 'after');
      }
    }

    function frame(t) {
      raf = 0;
      if (!active || document.hidden) return;
      if (t - last > 31) { last = t; draw(); }
      raf = requestAnimationFrame(frame);
    }
    function redraw() { if (still) { size(); draw(); } else wake(); }
    function wake() { if (!raf && !still && active && !document.hidden) raf = requestAnimationFrame(frame); }

    if (gl) {
      init();
      canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); });
      canvas.addEventListener('webglcontextrestored', function () { init(); redraw(); });
    }
    size(); draw();
    window.addEventListener('resize', function () { size(); draw(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) redraw(); });
    if (still) setInterval(draw, 1000); else wake();

    var clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };
    var api = {
      zoom: function (factor) {
        var z = user.zoom * factor;
        if (!following) user.zoom = clamp(z, 0.7, 2.6);
        else if (z < 2) { following = false; user.zoom = 1; }
        else user.zoom = Math.min(7.5, z);
        redraw(); return user.zoom;
      },
      follow: function (on) {
        var state = journey(Date.now()).state;
        following = !!on && (state === 'waiting' || state === 'travelling');
        user.zoom = following ? CLOSE : 1; user.yaw = 0; user.pitch = 0; lean = [0, 0];
        redraw(); return following;
      },
      orbit: function (dx, dy) { user.yaw += dx; user.pitch = clamp(user.pitch + dy, -0.6, 0.45); redraw(); },
      reset: function () { following = false; user.zoom = 1; user.yaw = 0; user.pitch = 0; lean = [0, 0]; redraw(); },
      lean: function (x, y) { lean = [x, y]; },
      setActive: function (on) { active = on; if (on) wake(); },
      redraw: redraw,
      view: function () { return { zoom: user.zoom, yaw: user.yaw, pitch: user.pitch, following: following, webgl: !!gl }; }
    };

    /* Drag to look around. Vertical swipes still scroll the page (touch-action: pan-y); the wheel is never captured. */
    var surface = options.surface;
    if (surface) {
      var from = null;
      surface.style.touchAction = 'pan-y';
      var press = null;
      surface.addEventListener('pointerdown', function (e) { from = press = [e.clientX, e.clientY]; surface.setPointerCapture(e.pointerId); });
      /* A tap on the comet itself starts the close-up. */
      surface.addEventListener('pointerup', function (e) {
        var box = canvas.getBoundingClientRect();
        if (press && lightAt && Math.hypot(e.clientX - press[0], e.clientY - press[1]) < 6 &&
            Math.hypot(e.clientX - box.left - lightAt.x, e.clientY - box.top - lightAt.y) < 44) api.follow(true);
        press = null;
      });
      surface.addEventListener('pointermove', function (e) {
        if (!from) return;
        api.orbit((e.clientX - from[0]) * 0.006, e.pointerType === 'mouse' ? (e.clientY - from[1]) * 0.004 : 0);
        from = [e.clientX, e.clientY];
      });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { surface.addEventListener(n, function () { from = null; }); });
      surface.addEventListener('keydown', function (e) {
        var turn = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.08], ArrowDown: [0, 0.08] }[e.key];
        if (turn) { e.preventDefault(); api.orbit(turn[0], turn[1]); }
        else if (e.key === '+' || e.key === '=') api.zoom(1.25);
        else if (e.key === '-') api.zoom(0.8);
        else if (e.key === '0') api.reset();
      });
    }
    return api;
  }

  window.NexusGalaxy = { mount: mount, journey: journey, path: path, OPEN: OPEN, START: START };
})();
