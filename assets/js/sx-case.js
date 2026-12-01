/*
  Caso de estudio de diseño de servicios: SENTIMIX.
  window.renderSXCase(p, nextHtml) devuelve el HTML; window.setupSXCase(root) añade la interacción.
  Los contenidos salen de la memoria del proyecto (CompletoSENTIMIX.pdf). Las secciones cuyo
  bloque de datos está vacío (null) no se muestran.
*/
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function li(a) { return a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); }
  function eur(n, dec) { return n.toLocaleString("es-ES", { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 }) + " €"; }
  var IMG = "assets/img/sentimix/";

  var D = window.SX_DATA;

  /* ---------- Piezas comunes ---------- */
  function head(id, n, title, lead) {
    return '<header class="sx-h"><p class="sx-h__n">' + n + '</p><h2 id="' + id + 'H">' + title + "</h2>" + (lead ? '<p class="sx-h__lead">' + lead + "</p>" : "") + "</header>";
  }
  function who(k) {
    return k === "yo" ? '<span class="sx-who sx-who--me">Con mi participación</span>' : '<span class="sx-who">Equipo</span>';
  }
  function more(summary, inner) {
    return '<details class="sx-more"><summary>' + summary + "</summary><div>" + inner + "</div></details>";
  }

  /* ---------- 1. Portada ---------- */
  function hero(p) {
    return '<header class="sx-hero"><div class="wrap">' +
      '<a class="back" href="#proyectos"><span aria-hidden="true">←</span> Proyectos</a>' +
      '<div class="sx-hero__grid">' +
      '<div class="sx-hero__txt">' +
      '<h1 class="sx-hero__t">SENTIMIX</h1>' +
      '<p class="sx-hero__sub">El mundo al alcance de todos.</p>' +
      '<p class="sx-hero__intro">Diseño de una experiencia cultural y educativa multisensorial que conecta aprendizaje, tecnología y entretenimiento sin necesidad de viajar.</p>' +
      '<dl class="sx-meta">' + D.meta.map(function (m) { return "<div><dt>" + esc(m[0]) + "</dt><dd>" + esc(m[1]) + "</dd></div>"; }).join("") + "</dl>" +
      "</div>" +
      '<figure class="sx-hero__fig"><img src="' + D.heroImg[0] + '" alt="' + esc(D.heroImg[1]) + '" width="1400" height="933" fetchpriority="high">' +
      '<figcaption>' + esc(D.heroImg[2]) + "</figcaption>" +
      '<span class="sx-hero__v" aria-hidden="true">五感</span></figure>' +
      "</div></div></header>";
  }

  function nav() {
    var list = D.chapters.filter(function (c) { return document.getElementById ? true : true; });
    return '<nav class="sx-nav" aria-label="Capítulos del caso"><div class="wrap"><ol>' +
      list.map(function (c, i) { return '<li><a href="#' + c[0] + '" data-scroll="' + c[0] + '" data-c="' + c[0] + '"><span>' + String(i + 1).padStart(2, "0") + "</span>" + esc(c[1]) + "</a></li>"; }).join("") +
      "</ol></div></nav>";
  }

  /* ---------- 2. El reto ---------- */
  function reto() {
    return '<section class="sx-sec" id="sxReto" aria-labelledby="sxRetoH"><div class="wrap">' +
      '<div class="sx-reto">' +
      '<div>' + head("sxReto", "01", "El reto", D.reto.lead) +
      '<ol class="sx-hyp">' + D.reto.items.map(function (h) { return "<li><b>" + esc(h[0]) + "</b><span>" + esc(h[1]) + "</span></li>"; }).join("") + "</ol>" +
      '<p class="sx-note">' + esc(D.reto.note) + "</p></div>" +
      '<blockquote class="sx-q"><p class="sx-q__k">Pregunta de diseño</p><p class="sx-q__t">' + esc(D.reto.question) + "</p></blockquote>" +
      "</div></div></section>";
  }

  /* ---------- 3. Mi participación ---------- */
  function yo() {
    return '<section class="sx-sec sx-sec--ai" id="sxYo" aria-labelledby="sxYoH"><div class="wrap">' +
      head("sxYo", "02", "Mi participación", D.me.lead) +
      '<div class="sx-me">' +
      '<ol class="sx-me__areas">' + D.me.areas.map(function (a, i) { return '<li><span class="sx-me__n">' + (i + 1) + "</span><h3>" + esc(a[0]) + "</h3><p>" + esc(a[1]) + "</p></li>"; }).join("") + "</ol>" +
      '<aside class="sx-me__team"><p class="sx-me__k">Entregables del equipo</p>' +
      '<ul class="sx-own">' + D.me.map.map(function (m) { return '<li class="' + (m[1] === "yo" ? "is-me" : "") + '"><span>' + esc(m[0]) + "</span>" + who(m[1]) + "</li>"; }).join("") + "</ul>" +
      '<p class="sx-me__note">' + esc(D.me.note) + "</p></aside>" +
      "</div></div></section>";
  }

  /* ---------- 4. Cliente frente a usuario ---------- */
  function personas() {
    var P = D.personas;
    var sel = P && P.list && P.list.length
      ? '<div class="sx-pers"><div class="sx-pers__tabs" role="tablist" aria-label="Personas conceptuales">' +
        P.list.map(function (x, i) { return '<button type="button" role="tab" id="sxPt' + i + '" aria-controls="sxPp" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ' data-p="' + i + '"><b>' + esc(x.name) + "</b><span>" + esc(x.tag) + "</span></button>"; }).join("") +
        '</div><div class="sx-pers__panel" id="sxPp" role="tabpanel" aria-labelledby="sxPt0" aria-live="polite"></div>' +
        '<p class="sx-note">' + esc(P.note) + "</p></div>"
      : "";
    return '<section class="sx-sec sx-sec--paper" id="sxCliente" aria-labelledby="sxClienteH"><div class="wrap">' +
      head("sxCliente", "03", "Quien contrata no es quien vive la experiencia", D.cu.lead) +
      '<div class="sx-cu">' +
      '<div class="sx-cu__col"><p class="sx-cu__k">Cliente</p><h3>' + esc(D.cu.client[0]) + "</h3><ul>" + li(D.cu.client[1]) + "</ul></div>" +
      '<div class="sx-cu__mid" aria-hidden="true"><span>contrata</span><i></i><span>vive</span></div>' +
      '<div class="sx-cu__col"><p class="sx-cu__k">Usuario final</p><h3>' + esc(D.cu.user[0]) + "</h3><ul>" + li(D.cu.user[1]) + "</ul></div>" +
      "</div>" + (D.cu.consequence ? '<p class="sx-cu__so">' + esc(D.cu.consequence) + "</p>" : "") + sel +
      "</div></section>";
  }

  /* ---------- 5. Propuesta de valor ---------- */
  function vpc() {
    var V = D.vpc; if (!V) return "";
    function col(key, title, cls) { return '<div class="vpc__b vpc__b--' + cls + '"><h4>' + title + "</h4><ul>" + V[key].map(function (x, i) { return '<li><button type="button" data-v="' + cls + i + '"' + (x[1] ? ' data-links="' + esc(x[1].join(" ")) + '"' : "") + ">" + esc(x[0]) + "</button></li>"; }).join("") + "</ul></div>"; }
    return '<section class="sx-sec" id="sxValor" aria-labelledby="sxValorH"><div class="wrap">' +
      head("sxValor", "04", "Propuesta de valor", V.lead) +
      '<div class="vpc" id="sxVpc">' +
      '<div class="vpc__map"><p class="vpc__t">Mapa de valor</p>' + col("products", "Productos y servicios", "ps") + col("relievers", "Aliviadores de frustraciones", "pr") + col("creators", "Creadores de alegrías", "gc") + "</div>" +
      '<div class="vpc__fit" aria-hidden="true"></div>' +
      '<div class="vpc__prof"><p class="vpc__t">Perfil del cliente · ' + esc(V.profile) + "</p>" + col("jobs", "Trabajos del cliente", "cj") + col("pains", "Frustraciones", "pa") + col("gains", "Alegrías", "ga") + "</div>" +
      "</div>" +
      '<p class="sx-note" id="sxVpcHint" aria-live="polite">' + esc(V.hint) + "</p>" +
      "</div></section>";
  }

  /* ---------- 6. Proceso ---------- */
  function proceso() {
    return '<section class="sx-sec sx-sec--paper" id="sxProceso" aria-labelledby="sxProcesoH"><div class="wrap">' +
      head("sxProceso", "05", "Proceso de diseño del servicio", D.process.lead) +
      '<ol class="sx-proc">' + D.process.steps.map(function (s, i) {
        return '<li class="sx-proc__s' + (s.who === "yo" ? " is-me" : "") + '"><span class="sx-proc__n">' + (i + 1) + '</span><div><h3>' + esc(s.t) + "</h3><p>" + esc(s.d) + "</p>" +
          (s.tools && s.tools.length ? '<p class="sx-proc__tools">' + s.tools.map(esc).join(" · ") + "</p>" : "") + who(s.who) + "</div></li>";
      }).join("") + "</ol>" +
      (D.process.note ? '<p class="sx-note">' + esc(D.process.note) + "</p>" : "") +
      "</div></section>";
  }

  /* ---------- 7. Matriz de priorización ---------- */
  function matriz() {
    var M = D.matrix;
    return '<section class="sx-sec" id="sxMatriz" aria-labelledby="sxMatrizH"><div class="wrap">' +
      head("sxMatriz", "06", "Qué hacer primero: facilidad frente a valor", M.lead) +
      '<div class="pm">' +
      '<div class="pm__chart"><div class="pm__plot" id="sxMx" role="group" aria-label="Matriz de facilidad y valor. Eje horizontal: facilidad de implementación de 1 a 5. Eje vertical: valor para el usuario de 1 a 5.">' +
      '<div class="pm__zone" aria-hidden="true"><span>Alto valor y más fácil</span></div>' +
      '<div class="pm__grid" aria-hidden="true">' + [1, 2, 3, 4, 5].map(function (v) { return '<i style="--x:' + ((v - .5) / 5 * 100) + '%"></i><b style="--y:' + ((v - .5) / 5 * 100) + '%"></b>'; }).join("") + "</div>" +
      '<ol class="pm__ax pm__ax--x" aria-hidden="true">' + [1, 2, 3, 4, 5].map(function (v) { return "<li>" + v + "</li>"; }).join("") + "</ol>" +
      '<ol class="pm__ax pm__ax--y" aria-hidden="true">' + [5, 4, 3, 2, 1].map(function (v) { return "<li>" + v + "</li>"; }).join("") + "</ol>" +
      M.items.map(function (it, i) { return '<button type="button" class="pm__pt' + (it.top ? " is-top" : "") + '" data-i="' + i + '" style="--x:' + it.px + "%;--y:" + it.py + '%" aria-pressed="false" aria-label="' + esc(it.n) + ": facilidad " + it.f + ", valor " + it.v + '"><span>' + (i + 1) + "</span></button>"; }).join("") +
      "</div>" +
      '<p class="pm__lx" aria-hidden="true">Facilidad de implementación →</p><p class="pm__ly" aria-hidden="true">Valor para el usuario →</p></div>' +
      '<div class="pm__side"><ol class="pm__legend">' + M.items.map(function (it, i) {
        return '<li><button type="button" data-i="' + i + '" aria-pressed="false"><span class="pm__dot' + (it.top ? " is-top" : "") + '">' + (i + 1) + "</span><b>" + esc(it.n) + '</b><span class="pm__fv">F ' + it.f + " · V " + it.v + "</span></button></li>";
      }).join("") + "</ol>" +
      '<p class="pm__key"><span class="pm__dot is-top"></span> Valor ≥ 4 y facilidad ≥ 3 <span class="pm__dot"></span> Resto de propuestas</p>' +
      '<div class="pm__detail" id="sxMxD" aria-live="polite"></div></div>' +
      "</div>" +
      '<div class="sx-two">' + M.reading.map(function (r) { return "<div><h3 class=\"sx-h3\">" + esc(r[0]) + '</h3><p class="sx-p">' + esc(r[1]) + "</p></div>"; }).join("") + "</div>" +
      '<p class="sx-note">' + esc(M.note) + "</p>" +
      "</div></section>";
  }

  /* ---------- 8. Customer Journey Maps ---------- */
  function cjm() {
    var C = D.cjm; if (!C) return "";
    return '<section class="sx-sec sx-sec--paper" id="sxJourney" aria-labelledby="sxJourneyH"><div class="wrap">' +
      head("sxJourney", "07", "Dos recorridos para un mismo servicio", C.lead) +
      '<div class="sx-seg" role="tablist" aria-label="Recorrido">' + C.maps.map(function (m, i) { return '<button type="button" role="tab" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ' aria-controls="sxCjm" data-j="' + i + '">' + esc(m.tab) + "</button>"; }).join("") + "</div>" +
      '<div class="cjm2" id="sxCjm" role="tabpanel" aria-live="polite"></div>' +
      '<p class="sx-note">' + esc(C.note) + "</p>" +
      "</div></section>";
  }

  /* ---------- 9. Cinco sentidos ---------- */
  function sentidos() {
    var S = D.senses; if (!S) return "";
    return '<section class="sx-sec sx-sec--sumi" id="sxSentidos" aria-labelledby="sxSentidosH"><div class="wrap">' +
      head("sxSentidos", "08", "Japón con los cinco sentidos", S.lead) +
      '<div class="sen">' +
      '<div class="sen__tabs" role="tablist" aria-label="Sentidos">' + S.list.map(function (s, i) { return '<button type="button" role="tab" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ' aria-controls="sxSen" data-s="' + i + '"><span lang="ja" aria-hidden="true">' + s.kanji + "</span>" + esc(s.n) + "</button>"; }).join("") + "</div>" +
      '<div class="sen__panel" id="sxSen" role="tabpanel" aria-live="polite"></div>' +
      "</div>" +
      '<p class="sx-note sx-note--light">' + esc(S.note) + "</p>" +
      "</div></section>";
  }

  /* ---------- 10. Modelo de negocio ---------- */
  function bmc() {
    var B = D.bmc; if (!B) return "";
    return '<section class="sx-sec" id="sxNegocio" aria-labelledby="sxNegocioH"><div class="wrap">' +
      head("sxNegocio", "09", "Modelo de negocio", B.lead) +
      '<div class="sbmc">' + B.blocks.map(function (b) { return '<section class="sbmc__b sbmc__b--' + b[0] + '"><h3>' + esc(b[1]) + "</h3><ul>" + li(b[2]) + "</ul></section>"; }).join("") + "</div>" +
      (B.note ? '<p class="sx-note">' + esc(B.note) + "</p>" : "") +
      "</div></section>";
  }

  /* ---------- 11 y 12. Viabilidad y simulador ---------- */
  function finanzas() {
    var F = D.fin; if (!F) return "";
    return '<section class="sx-sec sx-sec--paper" id="sxViabilidad" aria-labelledby="sxViabilidadH"><div class="wrap">' +
      head("sxViabilidad", "10", "Viabilidad económica", F.lead) +
      F.html() +
      "</div></section>" + (D.vsim ? simulador() : "");
  }
  function simulador() {
    var S = D.vsim;
    return '<section class="sx-sec" id="sxSimulador" aria-labelledby="sxSimuladorH"><div class="wrap">' +
      head("sxSimulador", "11", "Simulador de viabilidad", S.lead) +
      '<div class="vsim" id="sxSim">' +
      '<form class="vsim__in" onsubmit="return false">' + S.vars.map(function (v) {
        return '<div class="vsim__f"><label for="vsim-' + v.k + '">' + esc(v.l) + '</label><output id="vsim-' + v.k + '-o" for="vsim-' + v.k + '"></output>' +
          '<input type="range" id="vsim-' + v.k + '" data-k="' + v.k + '" min="' + v.min + '" max="' + v.max + '" step="' + v.step + '" value="' + v.base + '">' +
          (v.hint ? '<p class="vsim__h">' + esc(v.hint) + "</p>" : "") + "</div>";
      }).join("") +
      '<div class="vsim__act">' + (S.scenarios ? S.scenarios.map(function (s, i) { return '<button type="button" class="vsim__sc" data-sc="' + i + '">' + esc(s.n) + "</button>"; }).join("") : "") +
      '<button type="button" class="vsim__reset" id="simReset">Restablecer</button></div></form>' +
      '<div class="vsim__out" aria-live="polite" id="simOut"></div>' +
      "</div>" +
      more("Cómo se calcula", '<p class="sx-p">' + S.method + "</p>") +
      '<p class="sx-note">' + esc(S.note) + "</p>" +
      "</div></section>";
  }

  /* ---------- 13. Service Blueprint y prototipo ---------- */
  function blueprint() {
    var B = D.blueprint, V = D.video;
    var bp = B ? '<div class="bp2" role="table" aria-label="Service Blueprint resumido">' +
      '<div class="bp2__r bp2__r--h" role="row"><span role="columnheader"></span>' + B.phases.map(function (p) { return '<span role="columnheader">' + esc(p) + "</span>"; }).join("") + "</div>" +
      B.rows.map(function (r) { return '<div class="bp2__r" role="row"><span role="rowheader" class="bp2__l">' + esc(r[0]) + "</span>" + r[1].map(function (c, i) { return '<span role="cell" data-l="' + esc(B.phases[i]) + '">' + esc(c) + "</span>"; }).join("") + "</div>"; }).join("") +
      "</div>" + (B.img ? '<p class="sx-note"><button type="button" class="sx-link" data-zoom-src="' + B.img[0] + '" data-zoom-alt="' + esc(B.img[1]) + '">Ver el Service Blueprint original</button></p>' : "") : "";
    return '<section class="sx-sec sx-sec--paper" id="sxBlueprint" aria-labelledby="sxBlueprintH"><div class="wrap">' +
      head("sxBlueprint", "12", "Service Blueprint y prototipo", D.team.lead) +
      bp +
      '<div class="sx-vid">' +
      '<div class="sx-vid__f" id="sxVid"><img src="' + V.poster + '" alt="" loading="lazy">' +
      '<button type="button" class="sx-vid__play" id="sxVidPlay" data-id="' + V.id + '"><span aria-hidden="true">▶</span> Ver el vídeo del prototipo</button>' +
      '<p class="sx-vid__h">Se carga desde YouTube al pulsar.</p></div>' +
      '<div class="sx-vid__t"><p class="sx-p">' + esc(V.text) + '</p><p class="sx-p"><a href="https://www.youtube.com/watch?v=' + V.id + '" target="_blank" rel="noopener">Abrir en YouTube ↗</a></p></div>' +
      "</div></div></section>";
  }

  /* ---------- 14. Conclusiones ---------- */
  function cierre() {
    var C = D.close;
    return '<section class="sx-sec" id="sxCierre" aria-labelledby="sxCierreH"><div class="wrap">' +
      head("sxCierre", "13", "Lo que demuestra el proyecto", C.lead) +
      '<ol class="sx-skills">' + C.skills.map(function (s) { return "<li><b>" + esc(s[0]) + "</b><span>" + esc(s[1]) + "</span></li>"; }).join("") + "</ol>" +
      '<div class="sx-two"><div><h3 class="sx-h3">Limitaciones</h3><ul class="sx-plain">' + li(C.limits) + '</ul></div><div><h3 class="sx-h3">Cómo se validaría</h3><ul class="sx-plain">' + li(C.next) + "</ul></div></div>" +
      "</div></section>";
  }

  window.renderSXCase = function (p, nextHtml) {
    if (!document.getElementById("sxFont")) {
      var l = document.createElement("link"); l.id = "sxFont"; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;700&display=swap";
      document.head.appendChild(l);
    }
    return '<div class="view sx"><article>' + hero(p) + nav() + reto() + yo() + personas() + vpc() + proceso() + matriz() + cjm() + sentidos() + bmc() + finanzas() + blueprint() + cierre() + (nextHtml || "") + "</article></div>";
  };

  /* ---------- Interacción ---------- */
  function tablist(btns, on) {
    function pick(i) { btns.forEach(function (b, j) { b.setAttribute("aria-selected", String(i === j)); b.tabIndex = i === j ? 0 : -1; }); on(i); }
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { pick(i); });
      b.addEventListener("keydown", function (e) { var d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); var n = (i + d + btns.length) % btns.length; pick(n); btns[n].focus(); });
    });
    return pick;
  }
  function all(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }

  window.setupSXCase = function (root) {
    var sx = root.querySelector(".sx"); if (!sx) return;
    var zoom = window.meyZoom || function () {};
    var nv = document.querySelector(".nav"); if (nv) sx.style.setProperty("--navH", nv.offsetHeight + "px");
    sx.addEventListener("click", function (e) { var z = e.target.closest("[data-zoom-src]"); if (z) zoom(z.getAttribute("data-zoom-src"), z.getAttribute("data-zoom-alt")); });

    /* Capítulo visible en la barra */
    var links = all(sx, ".sx-nav a");
    links.forEach(function (a) { if (!sx.querySelector("#" + a.getAttribute("data-c"))) a.parentNode.remove(); });
    links = all(sx, ".sx-nav a");
    links.forEach(function (a, i) { a.querySelector("span").textContent = String(i + 1).padStart(2, "0"); });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (x) {
          if (!x.isIntersecting) return;
          links.forEach(function (a) {
            var on = a.getAttribute("data-c") === x.target.id; a.classList.toggle("is-on", on);
            var bar = a.closest("ol");
            if (on && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: a.parentNode.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
          });
        });
      }, { rootMargin: "-35% 0px -60% 0px" });
      links.forEach(function (a) { var s = sx.querySelector("#" + a.getAttribute("data-c")); if (s) io.observe(s); });
    }
    /* Numeración real de las secciones visibles */
    all(sx, ".sx-h__n").forEach(function (n, i) { n.textContent = String(i + 1).padStart(2, "0"); });

    /* Personas */
    var pp = sx.querySelector("#sxPp");
    if (pp) {
      var PL = D.personas.list;
      tablist(all(sx, ".sx-pers__tabs [role=tab]"), function (i) {
        var x = PL[i];
        pp.setAttribute("aria-labelledby", "sxPt" + i);
        pp.innerHTML = '<div class="sx-pers__head"><p class="sx-cu__k">' + esc(x.role) + "</p><h3>" + esc(x.name) + (x.age ? ", " + esc(x.age) : "") + "</h3>" + (x.bio ? "<p>" + esc(x.bio) + "</p>" : "") + "</div>" +
          '<dl class="sx-pers__dl">' + x.rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + (Array.isArray(r[1]) ? "<ul>" + li(r[1]) + "</ul>" : esc(r[1])) + "</dd></div>"; }).join("") + "</dl>";
      })(0);
    }

    /* Propuesta de valor: resaltar las relaciones */
    var vp = sx.querySelector("#sxVpc");
    if (vp) {
      var hint = sx.querySelector("#sxVpcHint"), base = hint.textContent, cur = null;
      vp.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-v]"); if (!b) return;
        var id = b.getAttribute("data-v");
        all(vp, "button[data-v]").forEach(function (x) { x.classList.remove("is-on", "is-link"); x.setAttribute("aria-pressed", "false"); });
        if (cur === id) { cur = null; vp.classList.remove("is-focus"); hint.textContent = base; return; }
        cur = id; vp.classList.add("is-focus");
        b.classList.add("is-on"); b.setAttribute("aria-pressed", "true");
        var ids = (b.getAttribute("data-links") || "").split(" ").filter(Boolean);
        all(vp, "button[data-v]").forEach(function (x) {
          var xl = (x.getAttribute("data-links") || "").split(" ");
          if (ids.indexOf(x.getAttribute("data-v")) > -1 || xl.indexOf(id) > -1) x.classList.add("is-link");
        });
        var names = all(vp, ".is-link").map(function (x) { return "«" + x.textContent + "»"; });
        hint.textContent = names.length ? "«" + b.textContent + "» se relaciona con " + names.join(", ") + "." : "«" + b.textContent + "» no tiene una relación directa marcada.";
      });
    }

    /* Matriz */
    var pm = sx.querySelector("#sxMx");
    if (pm) {
      var M = D.matrix, det = sx.querySelector("#sxMxD"), mbtn = all(sx, ".pm [data-i]");
      function pickM(i) {
        var it = M.items[i];
        mbtn.forEach(function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-i") === i)); });
        det.innerHTML = '<p class="sx-cu__k">Facilidad ' + it.f + " de 5 · valor " + it.v + " de 5</p><h3>" + esc(it.n) + "</h3>" + (it.d ? "<p>" + esc(it.d) + "</p>" : "") + (it.why ? '<p class="pm__why">' + esc(it.why) + "</p>" : "");
      }
      mbtn.forEach(function (b) { b.addEventListener("click", function () { pickM(+b.getAttribute("data-i")); }); });
      var first = M.items.reduce(function (best, it, i) { return (it.f + it.v) > (M.items[best].f + M.items[best].v) ? i : best; }, 0);
      pickM(first);
    }

    /* Customer Journey Maps */
    var cj = sx.querySelector("#sxCjm");
    if (cj) {
      var C = D.cjm;
      tablist(all(sx, ".sx-seg [data-j]"), function (k) {
        var m = C.maps[k];
        cj.innerHTML = '<p class="cjm2__who">' + esc(m.who) + "</p>" +
          '<div class="cjm2__scroll"><div class="cjm2__grid" style="--n:' + m.stages.length + '">' +
          '<div class="cjm2__lab"></div>' + m.stages.map(function (s, i) { return '<div class="cjm2__st"><span>' + (i + 1) + "</span>" + esc(s.t) + "</div>"; }).join("") +
          C.rows.map(function (r) {
            if (r[0] === "emo") {
              var W = 100 * m.stages.length, H = 70;
              var pts = m.stages.map(function (s, i) { return [(i + .5) * 100, s.emoLevel == null ? null : (H - 10 - (s.emoLevel + 1) / 2 * (H - 20))]; }).filter(function (p) { return p[1] != null; });
              var svg = pts.length > 1 ? '<svg class="cjm2__curve" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + pts.map(function (p) { return p[0] + "," + p[1].toFixed(1); }).join(" ") + '"/></svg>' : "";
              return '<div class="cjm2__lab">' + esc(r[1]) + '<small>cualitativa</small></div><div class="cjm2__emo">' + svg + m.stages.map(function (s, i) { return '<div style="grid-column:' + (i + 1) + '"><b>' + esc(s.emo) + "</b></div>"; }).join("") + "</div>";
            }
            return '<div class="cjm2__lab">' + esc(r[1]) + "</div>" + m.stages.map(function (s) { var v = s[r[0]]; return '<div class="cjm2__c cjm2__c--' + r[0] + '" data-l="' + esc(r[1]) + '">' + (Array.isArray(v) ? "<ul>" + li(v) + "</ul>" : esc(v || "—")) + "</div>"; }).join("");
          }).join("") +
          "</div></div>";
      })(0);
    }

    /* Sentidos */
    var sp = sx.querySelector("#sxSen");
    if (sp) {
      var S = D.senses.list;
      tablist(all(sx, ".sen__tabs [data-s]"), function (i) {
        var s = S[i];
        sp.innerHTML = '<figure class="sen__fig"><img src="' + s.img + '" alt="' + esc(s.alt) + '" loading="lazy"><figcaption>' + esc(s.cap) + "</figcaption></figure>" +
          '<div class="sen__txt"><p class="sen__k"><span lang="ja">' + s.kanji + "</span> " + esc(s.n) + "</p><h3>" + esc(s.t) + "</h3><p>" + esc(s.d) + "</p>" + (s.items ? "<ul>" + li(s.items) + "</ul>" : "") + (s.extra ? '<p class="sen__x">' + esc(s.extra) + "</p>" : "") + "</div>";
      })(0);
    }

    /* Finanzas y simulador */
    if (D.fin && D.fin.setup) D.fin.setup(sx);
    if (D.vsim && D.vsim.setup) D.vsim.setup(sx);

    /* Vídeo con carga diferida */
    var vb = sx.querySelector("#sxVidPlay");
    if (vb) vb.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + vb.getAttribute("data-id") + "?autoplay=1&rel=0";
      f.title = "Vídeo del prototipo de SENTIMIX";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      f.setAttribute("allowfullscreen", "");
      f.className = "sx-vid__frame";
      var box = sx.querySelector("#sxVid"); box.innerHTML = ""; box.appendChild(f); f.focus();
    });
  };
})();
