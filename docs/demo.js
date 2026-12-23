/* Famulus-Demo: die Szene "Er erinnert sich".
   Jedes Bild der Animation ist eine reine Funktion der Zeit (renderAt).
   Dadurch läuft sie live im Browser und lässt sich Bild für Bild
   als GIF oder Video aufnehmen (siehe tools/render.mjs). */
(function () {
  "use strict";

  var TEXT = {
    name: "Fridolin",
    u1: "Im Mai will ich eine Woche im Allgäu wandern. Unser Hund Bruno kommt mit.",
    a1: "Notiert. Ich lege einen Reiseplan an. Offen ist noch die Unterkunft.",
    u2: "Was fehlt noch für die Reise?",
    a2: "Für die Wanderwoche im Allgäu fehlt noch die Unterkunft. Soll ich Hütten suchen, in denen Bruno mit darf?",
    placeholder: "Schreib, was Du brauchst",
    pillA: "Montag",
    pillB: "Drei Wochen später",
    c1: "Du erzählst. <b>Dein Assistent schreibt mit.</b>",
    c2: "Neues Gespräch. <b>Er weiß es noch.</b>",
    reading: "liest Reiseplan",
    read: "Reiseplan gelesen",
    introPre: "Ein Geschenk für Dich",
    introPost: "Das ist Famulus.",
    endTitle: "Famulus",
    endSub: "Dein KI-Kollege mit Gedächtnis"
  };

  /* Zeitplan in Millisekunden. Zuerst das Auspacken, danach die zwei Szenen. */
  var INTRO = 5700;
  var I = { fadeIn: 0, wobble: 500, open: 1750, robot: 1900, title: 2300, sub: 2700, blink: 4050, out: INTRO - 700 };
  var T = {
    u1Type: 1000, u1Send: 3900,
    a1Think: 4300, a1Text: 5200, a1Done: 7300,
    folder: 5800, file: 6300, note: 6800,
    lines: [7250, 7600, 7950, 8300],
    switchAt: 10400,
    divider: 11000,
    u2Type: 11700, u2Send: 13100,
    chip: 13500, a2Think: 13700, a2Text: 14900, a2Done: 18000,
    endIn: 21200,
    total: 24200
  };
  Object.keys(T).forEach(function (k) {
    T[k] = Array.isArray(T[k]) ? T[k].map(function (v) { return v + INTRO; }) : T[k] + INTRO;
  });

  var ICON = {
    folder: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h3.6c.7 0 1.3.3 1.8.8L12.6 6.5h5.9A2.5 2.5 0 0 1 21 9v8.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h7l4.5 4.5v11a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5z"/><path d="M9 12.5h6M9 16h4"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V6M6.5 11.5 12 6l5.5 5.5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4"/></svg>'
  };

  /* Der Roboter von der Geschenkkarte */
  var ROBOT = '<svg viewBox="0 0 320 336" aria-hidden="true">' +
    '<rect x="154" y="34" width="12" height="62" rx="6" fill="#f5f1e6"/>' +
    '<circle class="fd-ball" cx="160" cy="22" r="20" fill="#caa24b"/>' +
    '<rect x="3" y="173" width="40" height="75" rx="12" fill="#d9ceb8"/>' +
    '<rect x="277" y="173" width="40" height="75" rx="12" fill="#d9ceb8"/>' +
    '<rect x="30" y="92" width="260" height="236" rx="42" fill="#f5f1e6"/>' +
    '<g class="fd-eye"><circle cx="106" cy="184" r="27" fill="#1f3d33"/><circle cx="113" cy="177" r="7" fill="#f5f1e6"/></g>' +
    '<g class="fd-eye"><circle cx="214" cy="184" r="27" fill="#1f3d33"/><circle cx="221" cy="177" r="7" fill="#f5f1e6"/></g>' +
    '<rect x="105" y="249" width="110" height="32" rx="16" fill="#1f3d33"/>' +
    '<rect x="129" y="254" width="7" height="22" rx="3.5" fill="#f5f1e6"/>' +
    '<rect x="156.5" y="254" width="7" height="22" rx="3.5" fill="#f5f1e6"/>' +
    '<rect x="184" y="254" width="7" height="22" rx="3.5" fill="#f5f1e6"/>' +
    '</svg>';

  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function prog(t, start, dur) { return clamp((t - start) / dur); }
  function easeOut(x) { return 1 - Math.pow(1 - x, 3); }
  function easeBack(x) {
    var c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }
  /* Fester Zufall, damit jedes Abspielen und jede Aufnahme gleich aussieht */
  function seeded(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      var x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function build(root) {
    root.innerHTML = "";
    var stage = el("div", "fd-stage");

    var top = el("div", "fd-top");
    top.appendChild(el("div", "fd-brand", "<i></i>Famulus"));
    var pill = el("div", "fd-pill");
    var pillA = el("span", "", ICON.sun + TEXT.pillA);
    var pillB = el("span", "", ICON.cal + TEXT.pillB);
    pill.appendChild(pillA); pill.appendChild(pillB);
    top.appendChild(pill);
    stage.appendChild(top);

    var panels = el("div", "fd-panels");

    /* Chat */
    var chat = el("div", "fd-chat");
    chat.appendChild(el("div", "fd-head",
      '<span class="fd-avatar fd-avatar--bot">' + ROBOT + '</span><div><b>' + TEXT.name + "</b><small>Dein Assistent</small></div>"));
    var body = el("div", "fd-body");
    var s1 = el("div", "fd-scene");
    var u1 = el("div", "fd-msg fd-user");
    var a1 = el("div", "fd-msg fd-bot");
    s1.appendChild(u1); s1.appendChild(a1);
    var s2 = el("div", "fd-scene");
    var divider = el("div", "fd-divider", "Neues Gespräch");
    var u2 = el("div", "fd-msg fd-user");
    var chip = el("div", "fd-chip");
    var a2 = el("div", "fd-msg fd-bot");
    s2.appendChild(divider); s2.appendChild(u2); s2.appendChild(chip); s2.appendChild(a2);
    body.appendChild(s1); body.appendChild(s2);
    chat.appendChild(body);
    var input = el("div", "fd-input");
    var clip = el("div", "fd-input-clip");
    var inputText = el("span", "fd-input-text");
    clip.appendChild(inputText);
    input.appendChild(clip);
    input.appendChild(el("span", "fd-send", ICON.up));
    chat.appendChild(input);
    panels.appendChild(chat);

    /* Ordner */
    var vault = el("div", "fd-vault");
    vault.appendChild(el("div", "fd-head",
      '<span class="fd-avatar">' + ICON.folder + "</span><div><b>Dein Ordner</b><small>auf Deinem Rechner</small></div>"));
    var tree = el("ul", "fd-tree");
    function row(cls, icon, label) {
      var li = el("li", cls, icon + "<span>" + label + "</span>");
      tree.appendChild(li);
      return li;
    }
    row("fd-dim fd-opt", ICON.folder, "00 Inbox");
    row("", ICON.folder, "10 Projekte");
    var rFolder = row("fd-l1 fd-new", ICON.folder, "Wanderurlaub Allgäu");
    var rFile = row("fd-l2 fd-new", ICON.file, "Reiseplan");
    row("fd-dim", ICON.folder, "20 Bereiche");
    row("fd-dim fd-opt", ICON.folder, "30 Wissen");
    row("fd-dim fd-opt", ICON.folder, "40 Journal");
    vault.appendChild(tree);
    var note = el("article", "fd-note",
      "<h4>Reiseplan</h4>" +
      '<div class="fd-meta">🤖 ' + TEXT.name + " hat diese Notiz angelegt.</div>" +
      "<dl>" +
      "<div><dt>Wann</dt><dd>Mai, eine Woche</dd></div>" +
      "<div><dt>Wo</dt><dd>Allgäu</dd></div>" +
      "<div><dt>Mit</dt><dd>Bruno (Hund)</dd></div>" +
      "<div><dt>Offen</dt><dd>Unterkunft</dd></div>" +
      "</dl>");
    vault.appendChild(note);
    panels.appendChild(vault);
    stage.appendChild(panels);

    var caption = el("div", "fd-caption");
    var c1 = el("span", "", TEXT.c1);
    var c2 = el("span", "", TEXT.c2);
    caption.appendChild(c1); caption.appendChild(c2);
    stage.appendChild(caption);

    var end = el("div", "fd-end",
      '<div class="fd-end-in"><div class="fd-bot-mark">' + ROBOT + '</div><h3>' + TEXT.endTitle + "</h3><hr><p>" +
      TEXT.endSub + "</p></div>");
    stage.appendChild(end);

    /* Das Auspacken */
    var intro = el("div", "fd-intro",
      '<div class="fd-intro-title"><span>' + TEXT.introPre + "</span><span>" + TEXT.introPost + "</span></div>" +
      '<div class="fd-gift"><i class="fd-glow"></i><div class="fd-gift-in"><i class="fd-gshadow"></i>' +
      '<div class="fd-grobot">' + ROBOT + '</div><div class="fd-glid"><span class="fd-bow"><i></i><i></i><b></b></span></div>' +
      '<div class="fd-gbox"></div></div><div class="fd-confetti"></div></div>' +
      '<div class="fd-intro-sub">' + TEXT.endSub + "</div>");
    stage.appendChild(intro);
    var rnd = seeded(7), bits = [], colors = ["#caa24b", "#e3c57c", "#f5f1e6", "#d9ceb8"];
    var holder = intro.querySelector(".fd-confetti");
    for (var k = 0; k < 64; k++) {
      var ang = -Math.PI / 2 + (rnd() - 0.5) * 2.5, sp = 9 + rnd() * 25, bit = el("i");
      bit.style.width = (0.26 + rnd() * 0.34).toFixed(2) + "em";
      bit.style.height = (0.16 + rnd() * 0.22).toFixed(2) + "em";
      bit.style.background = colors[k % colors.length];
      holder.appendChild(bit);
      bits.push({ node: bit, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, rot: rnd() * 360,
        vr: (rnd() - 0.5) * 700, life: 1.5 + rnd() * 1.2 });
    }

    root.appendChild(stage);

    return {
      stage: stage, pillA: pillA, pillB: pillB, s1: s1, s2: s2,
      u1: u1, a1: a1, u2: u2, a2: a2, divider: divider, chip: chip,
      inputText: inputText, rFolder: rFolder, rFile: rFile, note: note,
      lines: note.querySelectorAll("dl div"), c1: c1, c2: c2, end: end,
      endIn: end.firstChild, tree: tree, intro: intro, bits: bits,
      titlePre: intro.querySelector(".fd-intro-title").children[0],
      titlePost: intro.querySelector(".fd-intro-title").children[1],
      giftIn: intro.querySelector(".fd-gift-in"), lid: intro.querySelector(".fd-glid"),
      grobot: intro.querySelector(".fd-grobot"), glow: intro.querySelector(".fd-glow"),
      sub: intro.querySelector(".fd-intro-sub"), eyes: intro.querySelectorAll(".fd-eye"),
      ball: intro.querySelector(".fd-ball")
    };
  }

  /* ---------- Bausteine ---------- */
  function pop(node, t, at, dur) {
    var p = prog(t, at, dur || 380);
    node.style.opacity = String(easeOut(prog(t, at, 220)));
    node.style.transform = "translateY(" + ((1 - easeOut(p)) * 14).toFixed(2) + "px) scale(" +
      (0.94 + 0.06 * easeBack(p)).toFixed(4) + ")";
    node.style.visibility = p > 0 ? "visible" : "hidden";
  }
  function dots(t) {
    var out = '<span class="fd-dots">';
    for (var i = 0; i < 3; i++) {
      var ph = ((t / 900) - i * 0.18) % 1;
      if (ph < 0) ph += 1;
      var o = 0.3 + 0.7 * Math.max(0, Math.sin(ph * Math.PI * 2));
      out += '<i style="opacity:' + o.toFixed(2) + '"></i>';
    }
    return out + "</span>";
  }
  /* Antwort erscheint Wort für Wort */
  function stream(node, text, t, think, start, done, cache, key) {
    var state;
    if (t < start) state = "d" + Math.floor(t / 40);
    else {
      var words = text.split(" ");
      var n = Math.ceil(prog(t, start, done - start) * words.length);
      state = "w" + n;
    }
    if (cache[key] === state) return;
    cache[key] = state;
    if (t < start) node.innerHTML = dots(t);
    else node.textContent = text.split(" ").slice(0, Math.max(1, +state.slice(1))).join(" ");
  }
  function setHTML(node, html, cache, key) {
    if (cache[key] === html) return;
    cache[key] = html;
    node.innerHTML = html;
  }

  function mount(root, opts) {
    opts = opts || {};
    var layout = opts.layout || "auto";
    var d, cache = {}, current = null;
    /* Ohne Auspacken (auf der Geschenkseite) beginnt die Schleife erst danach. */
    var withIntro = opts.intro !== false;
    var lo = withIntro ? 0 : I.out, span = T.total - lo;

    function applyLayout() {
      var w = root.clientWidth || 1200;
      var want = layout === "auto" ? (w < 620 ? "portrait" : "landscape") : layout;
      if (want !== current) {
        current = want;
        root.className = "fd fd--" + want + (withIntro ? "" : " fd--nointro") + (opts.className ? " " + opts.className : "");
        d = build(root);
        cache = {};
      }
      var base = current === "portrait" ? 440 : 1200;
      d.stage.style.transform = "scale(" + (w / base) + ")";
    }

    function renderAt(ms) {
      var t = lo + (((ms % span) + span) % span);

      /* Schlusskarte: blendet am Ende ein. Ihr Inhalt verschwindet kurz vor dem Neustart. */
      var endO = easeOut(prog(t, T.endIn, 800));
      d.end.style.opacity = endO.toFixed(3);
      d.end.style.visibility = endO > 0.001 ? "visible" : "hidden";
      d.endIn.style.opacity = String(1 - prog(t, T.total - 500, 420));

      /* Auspacken */
      var io = 1 - easeOut(prog(t, I.out, 700));
      d.intro.style.opacity = io.toFixed(3);
      d.intro.style.visibility = io > 0.001 ? "visible" : "hidden";
      if (withIntro && io > 0.001) {
        var fin = easeOut(prog(t, I.fadeIn, 450));
        var wob = 0;
        if (t > I.wobble && t < I.open) {
          var u = (t - I.wobble) / (I.open - I.wobble);
          wob = 3.6 * Math.sin(u * Math.PI * 6) * Math.sin(u * Math.PI);
        }
        d.giftIn.style.opacity = String(fin);
        d.giftIn.style.transform = "rotate(" + wob.toFixed(3) + "deg)";
        var op = prog(t, I.open, 900), oe = easeOut(op);
        d.lid.style.transform = "translate(" + (-58 * oe).toFixed(2) + "%," + (-330 * oe).toFixed(2) + "%) rotate(" +
          (-38 * oe).toFixed(2) + "deg)";
        d.lid.style.opacity = String(1 - clamp((op - 0.4) / 0.6));
        var rp = prog(t, I.robot, 800), rb = easeBack(rp);
        var bob = t > I.robot + 900 ? Math.sin((t - I.robot - 900) / 520) * 1.5 : 0;
        d.grobot.style.opacity = String(clamp(rp * 6));
        d.grobot.style.transform = "translateY(" + (8 - 93 * rb + bob).toFixed(2) + "%) scale(" + (0.86 + 0.14 * rb).toFixed(4) + ")";
        d.glow.style.opacity = String(easeOut(op));
        d.glow.style.transform = "scale(" + (0.5 + 0.5 * easeOut(prog(t, I.open, 1300))).toFixed(3) + ")";
        d.titlePre.style.opacity = String(fin * (1 - prog(t, I.open - 50, 350)));
        d.titlePre.style.transform = "translateY(" + (-prog(t, I.open - 50, 350) * 12).toFixed(2) + "px)";
        var tp = easeOut(prog(t, I.title, 500));
        d.titlePost.style.opacity = String(tp);
        d.titlePost.style.transform = "translateY(" + ((1 - tp) * 12).toFixed(2) + "px)";
        var sp2 = easeOut(prog(t, I.sub, 500));
        d.sub.style.opacity = String(sp2);
        d.sub.style.transform = "translateY(" + ((1 - sp2) * 10).toFixed(2) + "px)";
        var blink = Math.max(0, 1 - Math.abs(t - I.blink) / 130);
        for (var e = 0; e < d.eyes.length; e++) d.eyes[e].style.transform = "scaleY(" + (1 - 0.92 * blink).toFixed(3) + ")";
        var pulse = t > I.robot + 900 ? Math.max(0, Math.sin((t - I.robot - 900) / 330)) : 0;
        d.ball.style.transform = "scale(" + (1 + 0.2 * pulse).toFixed(3) + ")";
        var tau = (t - I.open - 60) / 1000;
        for (var b = 0; b < d.bits.length; b++) {
          var c = d.bits[b];
          if (tau <= 0 || tau >= c.life) { c.node.style.opacity = "0"; continue; }
          var drag = (1 - Math.exp(-1.7 * tau)) / 1.7;
          c.node.style.opacity = String(1 - Math.pow(tau / c.life, 3));
          c.node.style.transform = "translate(" + (c.vx * drag).toFixed(3) + "em," +
            (c.vy * drag + 15 * tau * tau).toFixed(3) + "em) rotate(" + (c.rot + c.vr * tau).toFixed(1) + "deg)";
        }
      }

      /* Tagesanzeige */
      var sw = prog(t, T.switchAt + 150, 500);
      d.pillA.style.opacity = String(1 - clamp(sw * 2));
      d.pillA.style.transform = "translateY(" + (-sw * 100) + "%)";
      d.pillB.style.opacity = String(clamp(sw * 2 - 0.6));
      d.pillB.style.transform = "translateY(" + ((1 - easeOut(sw)) * 100) + "%)";

      /* Unterzeile */
      var cs = prog(t, T.switchAt + 200, 600);
      d.c1.style.opacity = String(1 - clamp(cs * 2));
      d.c2.style.opacity = String(clamp(cs * 2 - 1));
      d.c2.style.transform = "translateY(" + ((1 - easeOut(cs)) * 8) + "px)";

      /* Eingabefeld */
      var typed = "", typing = false;
      if (t >= T.u1Type && t < T.u1Send) {
        typed = TEXT.u1.slice(0, Math.floor(prog(t, T.u1Type, T.u1Send - T.u1Type - 350) * TEXT.u1.length));
        typing = true;
      } else if (t >= T.u2Type && t < T.u2Send) {
        typed = TEXT.u2.slice(0, Math.floor(prog(t, T.u2Type, T.u2Send - T.u2Type - 350) * TEXT.u2.length));
        typing = true;
      }
      var caretOn = typing && (typed.length < 3 || Math.floor(t / 420) % 2 === 0 ||
        (t < T.u1Send - 350 && t >= T.u1Type) || (t < T.u2Send - 350 && t >= T.u2Type));
      var esc = typed.replace(/&/g, "&amp;").replace(/</g, "&lt;");
      setHTML(d.inputText,
        typing ? esc + (caretOn ? '<span class="fd-caret"></span>' : "") : "<em>" + TEXT.placeholder + "</em>",
        cache, "input");
      d.inputText.parentNode.scrollLeft = typing ? 100000 : 0;

      /* Szene 1 */
      var out1 = 1 - easeOut(prog(t, T.switchAt, 450));
      d.s1.style.opacity = out1.toFixed(3);
      d.s1.style.transform = "translateY(" + (-(1 - out1) * 16).toFixed(2) + "px)";
      d.s1.style.visibility = out1 > 0.001 ? "visible" : "hidden";
      setHTML(d.u1, TEXT.u1.replace(/</g, "&lt;"), cache, "u1");
      pop(d.u1, t, T.u1Send);
      pop(d.a1, t, T.a1Think);
      stream(d.a1, TEXT.a1, t, T.a1Think, T.a1Text, T.a1Done, cache, "a1");

      /* Szene 2 */
      d.s2.style.visibility = t >= T.switchAt ? "visible" : "hidden";
      var dv = easeOut(prog(t, T.divider, 400));
      d.divider.style.opacity = String(dv);
      setHTML(d.u2, TEXT.u2, cache, "u2");
      pop(d.u2, t, T.u2Send);
      pop(d.chip, t, T.chip);
      setHTML(d.chip, ICON.file + "<span>" + (t < T.a2Text ? TEXT.reading : TEXT.read) + "</span>", cache, "chip");
      pop(d.a2, t, T.a2Think);
      stream(d.a2, TEXT.a2, t, T.a2Think, T.a2Text, T.a2Done, cache, "a2");

      /* Ordner: neuer Unterordner und neue Notiz klappen auf */
      [[d.rFolder, T.folder], [d.rFile, T.file]].forEach(function (pair) {
        var node = pair[0], p = easeOut(prog(t, pair[1], 420));
        var rowH = parseFloat(getComputedStyle(d.tree).getPropertyValue("--row")) || 30;
        node.style.height = (p * rowH).toFixed(2) + "px";
        node.style.opacity = String(clamp(p * 1.4 - 0.2));
        var flash = prog(t, pair[1], 1600);
        var a = flash > 0 && flash < 1 ? 0.30 * (1 - flash) : 0;
        node.style.background = "rgba(202,162,75," + a.toFixed(3) + ")";
      });

      /* Beim Wiederlesen leuchtet die Notiz in der Liste */
      var reading = t >= T.chip && t < T.a2Done ? 0.5 + 0.5 * Math.sin((t - T.chip) / 260) : 0;
      var settle = easeOut(prog(t, T.chip, 300)) * (1 - easeOut(prog(t, T.a2Done, 600)));
      if (t >= T.chip) {
        d.rFile.style.background = "rgba(202,162,75," + (settle * (0.22 + 0.16 * reading)).toFixed(3) + ")";
      }

      /* Notizkarte */
      var np = prog(t, T.note, 480);
      d.note.style.opacity = String(easeOut(prog(t, T.note, 260)));
      d.note.style.transform = "translateY(" + ((1 - easeOut(np)) * 18).toFixed(2) + "px)";
      d.note.style.boxShadow = "0 0 0 " + (settle * (2.5 + 1.5 * reading)).toFixed(2) + "px rgba(202,162,75," +
        (settle * 0.95).toFixed(3) + ")";
      for (var i = 0; i < d.lines.length; i++) {
        var lp = easeOut(prog(t, T.lines[i], 320));
        d.lines[i].style.opacity = String(lp);
        d.lines[i].style.transform = "translateX(" + ((1 - lp) * -8).toFixed(2) + "px)";
        d.lines[i].style.background = "transparent";
      }
      /* Die offene Stelle wird hervorgehoben, wenn er sie braucht */
      var hl = easeOut(prog(t, T.a2Think + 300, 400)) * (1 - easeOut(prog(t, T.a2Done + 400, 600)));
      d.lines[3].style.background = "rgba(241,227,189," + hl.toFixed(3) + ")";
    }

    var raf = 0, startAt = 0, visible = true, playing = false;
    function frame(now) {
      if (!playing) return;
      if (visible) renderAt(now - startAt);
      raf = requestAnimationFrame(frame);
    }
    function play(fromMs) {
      startAt = performance.now() - (fromMs || 0);
      if (playing) return;
      playing = true;
      raf = requestAnimationFrame(frame);
    }
    function stop() { playing = false; cancelAnimationFrame(raf); }

    applyLayout();
    renderAt(opts.still != null ? opts.still : 0);

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(function () {
        applyLayout();
        if (!playing) renderAt(opts.still != null ? opts.still : 0);
      }).observe(root);
    }
    if (typeof IntersectionObserver !== "undefined") {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.05 }).observe(root);
    }

    return { renderAt: renderAt, play: play, stop: stop, duration: span, relayout: applyLayout };
  }

  /* STILL: ein gutes Standbild, gezählt ab dem Ende des Auspackens */
  window.FamulusDemo = { mount: mount, duration: T.total, STILL: 19500 + 700, ROBOT: ROBOT };
})();
