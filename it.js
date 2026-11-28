(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function sstore(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement;
  var saved = store('me-theme');
  if (saved === 'green' || saved === 'cyan') root.setAttribute('data-theme', saved);
  var tbtn = document.getElementById('theme-btn');
  if (tbtn) tbtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'green' ? 'cyan' : 'green';
    root.setAttribute('data-theme', next);
    store('me-theme', next);
  });
  function accent() { return getComputedStyle(root).getPropertyValue('--acc-rgb').trim() || '19,181,200'; }

  /* ---------- Boot screen (once per session) ---------- */
  var boot = document.getElementById('boot');
  if (boot && !reduce && !sstore('me-booted')) {
    root.classList.add('booting');
    var lines = [
      'POST check ....................... <span class="okb">[ OK ]</span>',
      'Network interface ................ <span class="okb">[ UP ]</span>',
      'Routing &amp; switching ............ <span class="okb">[ OK ]</span>',
      'Windows Server / Active Directory  <span class="okb">[ OK ]</span>',
      'Azure fundamentals ............... <span class="okb">[ OK ]</span>',
      'Welcome. Loading portfolio_'
    ];
    var box = document.getElementById('boot-lines'), bar = document.getElementById('boot-progress'), n = 0, finished = false;
    function finish() {
      if (finished) return; finished = true;
      sstore('me-booted', '1');
      boot.classList.add('done');
      setTimeout(function () { root.classList.remove('booting'); }, 480);
    }
    (function next() {
      if (finished) return;
      if (n < lines.length) {
        var d = document.createElement('div'); d.innerHTML = lines[n]; box.appendChild(d);
        n++; bar.style.width = (n / lines.length * 100) + '%';
        setTimeout(next, 230);
      } else setTimeout(finish, 350);
    })();
    document.getElementById('boot-skip').addEventListener('click', finish);
    boot.addEventListener('click', finish);
    window.addEventListener('keydown', finish, { once: true });
  }

  /* ---------- Network particles background ---------- */
  var cv = document.getElementById('net-bg');
  if (cv && !reduce && cv.getContext) {
    var ctx = cv.getContext('2d'), pts = [], W = 0, H = 0, raf = null, running = true;
    function size() {
      var r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(70, Math.max(26, W * H / 22000)));
      pts = [];
      for (var i = 0; i < count; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 });
    }
    function draw() {
      if (!running) return;
      var a = accent();
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 16000) { ctx.strokeStyle = 'rgba(' + a + ',' + (0.22 * (1 - d / 16000)) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        ctx.fillStyle = 'rgba(' + a + ',.7)'; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    size(); draw();
    window.addEventListener('resize', function () { size(); });
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden; if (running) { cancelAnimationFrame(raf); draw(); }
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) {
      running = e[0].isIntersecting && !document.hidden; if (running) { cancelAnimationFrame(raf); draw(); }
    }).observe(cv);
  }

  /* ---------- Interactive terminal ---------- */
  var body = document.getElementById('term-body'), form = document.getElementById('term-form'), input = document.getElementById('term-in');
  if (body && form) {
    var cvLink = document.querySelector('a[download][href$=".pdf"]'); var CV = cvLink ? cvLink.getAttribute('href') : 'Mohamed_Elsayed_CV.pdf';
    var cmds = {
      help: function () { return out('Available commands:\n  <span class="hl">whoami</span>      who is this?\n  <span class="hl">skills</span>      technical skills\n  <span class="hl">experience</span>  work history\n  <span class="hl">courses</span>     training courses\n  <span class="hl">education</span>   degree\n  <span class="hl">contact</span>     phone & email\n  <span class="hl">cv</span>          download my CV\n  <span class="hl">whatsapp</span>    open WhatsApp\n  <span class="hl">theme</span>       switch cyan / green\n  <span class="hl">clear</span>       clear the screen'); },
      whoami: function () { return out('<span class="hl">Mohamed Elsayed Mohamed</span>\nSystem Administrator & IT Support · Khaitan, Kuwait'); },
      skills: function () { return out('networking : router & switch configuration, TCP/IP, VLAN, IP addressing & subnetting\nsystems    : Windows Server, Active Directory, hardware & software troubleshooting\ncloud      : Microsoft Azure Fundamentals (AZ-900 course)\nerp        : Odoo ERP administrator\nweb        : HTML, CSS, JavaScript, Node.js'); },
      experience: function () { return out('2025-09 → now   Executive Secretary & IT Support · Golden Engineering Group\n2024-01 → 2025-08  Range Technician · Diamond International\n2022-06 → 2023-12  Data Entry & Odoo System Administrator · Al-Moallim Markets\n2019-11 → 2022-05  HR & Administrative Coordinator · Qalyubia Water Company'); },
      courses: function () { return out('CCNA · MCSA · AZ-900 (training courses)\nWeb Design · ICDL · Microsoft Office Specialist'); },
      education: function () { return out('Bachelor of Management Information Systems (MIS) — May 2019'); },
      contact: function () { return out('phone : +965 94010372\nemail : emooz461@gmail.com\nwhere : Khaitan, Kuwait'); },
      cv: function () { var a = document.createElement('a'); a.href = CV; a.download = ''; document.body.appendChild(a); a.click(); a.remove(); return out('<span class="ok">Downloading Mohamed_Elsayed_CV.pdf ...</span>'); },
      whatsapp: function () { window.open('https://wa.me/96594010372', '_blank', 'noopener'); return out('<span class="ok">Opening WhatsApp ...</span>'); },
      theme: function () { if (tbtn) tbtn.click(); return out('theme → ' + root.getAttribute('data-theme')); },
      clear: function () { body.innerHTML = ''; return ''; },
      ping: function (arg) { var h = arg || 'golden-engineering'; return out('PING ' + esc(h) + ' ...\n<span class="ok">Reply from ' + esc(h) + ': status=online</span>'); },
      ls: function () { return out('about.txt  skills.txt  experience.log  courses.txt  Mohamed_Elsayed_CV.pdf'); },
      sudo: function (arg) { if (/hire/i.test(arg || '')) { setTimeout(function () { window.open('https://wa.me/96594010372', '_blank', 'noopener'); }, 700); return out('<span class="ok">[sudo] permission granted ✔ — opening WhatsApp ...</span>'); } return out('<span class="err">Nice try 🙂 — try: sudo hire mohamed</span>'); }
    };
    cmds['cat'] = function (arg) {
      var f = (arg || '').trim();
      if (f === 'skills.txt') return cmds.skills();
      if (f === 'about.txt') return cmds.whoami();
      if (f === 'courses.txt') return cmds.courses();
      if (f === 'experience.log') return cmds.experience();
      return out('<span class="err">cat: ' + esc(f || '?') + ': No such file</span>');
    };
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function out(html) { return '<div class="out">' + html + '</div>'; }
    function line(prompt, cmd) { var d = document.createElement('div'); d.innerHTML = '<span class="p">' + prompt + '</span> ' + esc(cmd); body.appendChild(d); }
    function run(raw, prompt) {
      var cmd = raw.trim(); if (!cmd) return;
      line(prompt || 'guest@portfolio:~$', cmd);
      var parts = cmd.split(/\s+/), name = parts[0].toLowerCase(), arg = parts.slice(1).join(' ');
      var fn = cmds[name], html = fn ? fn(arg) : out('<span class="err">command not found: ' + esc(name) + '</span> — type <span class="hl">help</span>');
      if (html) { var d = document.createElement('div'); d.innerHTML = html; body.appendChild(d); }
      body.scrollTop = body.scrollHeight;
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); run(input.value); input.value = ''; });

    // Auto demo
    var demo = ['whoami', 'cat skills.txt', 'ping golden-engineering'];
    var prompt = 'mohamed@portfolio:~$';
    function typeCmd(c, done) {
      if (reduce) { run(c, prompt); return done(); }
      var d = document.createElement('div'); d.innerHTML = '<span class="p">' + prompt + '</span> <span class="t"></span>'; body.appendChild(d);
      var t = d.querySelector('.t'), i = 0;
      (function k() {
        if (i <= c.length) { t.textContent = c.slice(0, i++); setTimeout(k, 55); }
        else {
          d.remove(); run(c, prompt); setTimeout(done, 650);
        }
      })();
    }
    var startDemo = function () {
      var idx = 0;
      (function step() {
        if (idx < demo.length) typeCmd(demo[idx++], step);
        else { var d = document.createElement('div'); d.innerHTML = out('Your turn → type <span class="hl">help</span>'); body.appendChild(d); body.scrollTop = body.scrollHeight; }
      })();
    };
    var delay = root.classList.contains('booting') ? 1900 : 500;
    setTimeout(startDemo, delay);
  }

  /* ---------- Topology tooltips ---------- */
  var tip = document.getElementById('topo-tip');
  var nodes = document.querySelectorAll('.topo .node');
  function show(n) {
    nodes.forEach(function (x) { x.classList.remove('active'); });
    n.classList.add('active');
    var label = n.querySelector('text').textContent;
    var t = n.getAttribute('data-tip'), parts = t.split(' — ');
    tip.innerHTML = '<b>' + label + '</b> — ' + (parts[1] || t);
  }
  nodes.forEach(function (n) {
    n.addEventListener('mouseenter', function () { show(n); });
    n.addEventListener('focus', function () { show(n); });
    n.addEventListener('click', function () { show(n); });
  });
})();
