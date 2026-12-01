/*
  Caso de estudio de diseño de servicios: SENTIMIX.
  window.renderSXCase(p, nextHtml) devuelve el HTML; window.setupSXCase(root) añade la interacción.
  Los contenidos están en sx-data.js (fuente: memoria del proyecto). Los gráficos son SVG propios,
  sin librerías. Un bloque de datos en null no se muestra.
*/
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function li(a) { return a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); }
  function num(n, dec) { return n.toLocaleString("es-ES", { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 }); }
  function eur(n) { return (n < 0 ? "−" : "") + num(Math.abs(Math.round(n))) + " €"; }
  function keur(n) { var k = Math.abs(n) / 1000; return (n < 0 ? "−" : "") + num(k, k % 1 ? 1 : 0) + " k€"; }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }

  var D = window.SX_DATA;
  /* Paleta categórica validada (claro, superficie blanca), afinada a la identidad del caso:
     azul, terracota, verde azulado y violeta. */
  var C = ["#2B6A9E", "#C4683F", "#2E9C8A", "#8A6BB0"];

  /* ---------- Piezas comunes ---------- */
  function block(id, n, title, lead, cls, inner) {
    return '<section class="sxb' + (cls ? " sxb--" + cls : "") + '" id="' + id + '" aria-labelledby="' + id + 'H"><div class="wrap">' +
      '<header class="sxb__h"><span class="sxb__n" aria-hidden="true">' + n + '</span><div class="sxb__ht"><h2 id="' + id + 'H">' + title + "</h2>" +
      (lead ? '<p class="sxb__lead">' + esc(lead) + "</p>" : "") + "</div></header>" + inner + "</div></section>";
  }
  function band(id, cls, inner) { return '<div class="sxband sxband--' + cls + '"' + (id ? ' id="' + id + '"' : "") + '><div class="wrap">' + inner + "</div></div>"; }
  function who(k) { return k === "yo" ? '<span class="sx-who sx-who--me">Mi aportación</span>' : '<span class="sx-who">Equipo</span>'; }
  function more(summary, inner, cls) { return '<details class="sx-more' + (cls ? " " + cls : "") + '"><summary>' + esc(summary) + "</summary><div>" + inner + "</div></details>"; }
  function zoomBtn(img, label) { return '<button type="button" class="sx-link" data-zoom-src="' + img[0] + '" data-zoom-alt="' + esc(img[1]) + '">' + esc(label) + "</button>"; }
  function zimg(img, cls, extra) { return '<button type="button" class="sx-zi ' + (cls || "") + '" data-zoom-src="' + img[0] + '" data-zoom-alt="' + esc(img[1]) + '"><img src="' + img[0] + '" alt="' + esc(img[1]) + '" loading="lazy">' + (extra || "") + "</button>"; }

  /* ---------- Portada ---------- */
  function hero() {
    var meta = D.meta.filter(function (m) { return m[0] !== "Mi rol"; });
    return '<header class="sxh">' +
      '<div class="sxh__txt">' +
      '<a class="back sxh__back" href="#proyectos"><span aria-hidden="true">←</span> Proyectos</a>' +
      '<div class="sxh__main">' +
      '<img class="sxh__logo" src="' + D.logo + '" alt="Logotipo original de SENTIMIX" width="320" height="320">' +
      '<h1 class="sxh__t">SENTIMIX</h1>' +
      '<p class="sxh__claim">Viajar a través de los sentidos</p>' +
      '<p class="sxh__intro">Un servicio educativo para recorrer la cultura de un país con los cinco sentidos, sin salir de Madrid.</p>' +
      "</div>" +
      '<p class="sxh__role"><span>Mi rol</span>Diseño de servicios y estrategia de negocio</p>' +
      "</div>" +
      '<figure class="sxh__fig"><img src="' + D.heroImg[0] + '" alt="' + esc(D.heroImg[1]) + '" width="1400" height="933" fetchpriority="high">' +
      '<span class="sxh__v" lang="ja" aria-hidden="true">五感</span>' +
      "<figcaption>" + esc(D.heroImg[2]) + "</figcaption></figure>" +
      '<dl class="sxh__meta">' + meta.map(function (m) { return "<div><dt>" + esc(m[0]) + "</dt><dd>" + esc(m[1]) + "</dd></div>"; }).join("") + "</dl>" +
      "</header>";
  }
  function nav() {
    return '<nav class="sx-nav" aria-label="Bloques del caso"><div class="wrap"><ol>' +
      D.chapters.map(function (c) { return '<li><a href="#' + c[0] + '" data-scroll="' + c[0] + '" data-c="' + c[0] + '"><span></span>' + esc(c[1]) + "</a></li>"; }).join("") +
      "</ol></div></nav>";
  }

  /* ---------- 01 El concepto ---------- */
  function concepto() {
    var R = D.reto, S = D.senses;
    var top =
      '<div class="sxc">' +
      '<div class="sxc__l"><p class="sxc__lead">' + esc(R.lead) + "</p>" +
      '<ol class="sx-hyp">' + R.items.map(function (h) { return '<li title="' + esc(h[1]) + '"><b>' + esc(h[0]) + "</b></li>"; }).join("") + "</ol>" +
      '<p class="sxc__orig">Lema original del proyecto: <i>«El mundo al alcance de todos»</i>.</p></div>' +
      '<blockquote class="sxc__q"><p>' + esc(R.question) + "</p><footer>Pregunta de diseño</footer></blockquote>" +
      "</div>";
    var sen = S ? band("sxSentidos", "dark",
      '<div class="sen__head"><h3 class="sxs sxs--light">Una sala por sentido</h3><p>' + esc(S.lead) + "</p></div>" +
      '<div class="sen__tabs" role="tablist" aria-label="Sentidos">' + S.list.map(function (s, i) { return '<button type="button" role="tab" id="sxSt' + i + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ' aria-controls="sxSen"><span lang="ja" aria-hidden="true">' + s.kanji + "</span>" + esc(s.n) + "</button>"; }).join("") + "</div>" +
      '<div class="sen__body">' +
      '<div class="sen__panel" id="sxSen" role="tabpanel" aria-labelledby="sxSt0"></div>' +
      '<figure class="sen__plan"><div class="sen__planbox"><img src="' + S.plan.img + '" alt="' + esc(S.plan.alt) + '" width="817" height="781">' +
      S.list.map(function (s, i) { var z = s.zone; return '<button type="button" class="sen__z" data-s="' + i + '" style="left:' + z[0] + "%;top:" + z[1] + "%;width:" + z[2] + "%;height:" + z[3] + '%" aria-label="Zona de ' + esc(s.n.toLowerCase()) + ' en el plano" tabindex="-1"></button>'; }).join("") +
      "</div><figcaption>Plano original. Pulsa una zona.</figcaption></figure>" +
      "</div>" +
      '<p class="sx-note sx-note--light">' + esc(S.note) + " " + esc(S.gap) + "</p>") : "";
    return block("sxConcepto", "01", "El concepto", null, "ivory", top) + sen;
  }

  /* ---------- 02 Mi aportación individual ---------- */
  function aportacion() {
    var M = D.me, S = M.strategy, W = D.web;
    var strat = S ? more("Misión, visión, valores y objetivos SMART",
      '<div class="sx-strat"><div><p class="sx-strat__k">Visión</p><p class="sx-strat__q">«' + esc(S.vision) + '»</p><p class="sx-strat__k">Misión</p><p class="sx-strat__q">«' + esc(S.mission) + '»</p><p class="sx-strat__k">Valores</p><p>' + esc(S.values) + "</p></div>" +
      '<dl class="sx-smart">' + S.smart.map(function (s) { return "<div><dt>" + esc(s[0]) + "</dt><dd>" + esc(s[1]) + "</dd></div>"; }).join("") + "</dl></div>" +
      '<p class="sx-note sx-note--light">Objetivos planteados en el proyecto académico para un lanzamiento hipotético en 2025. No se llegaron a ejecutar.</p>', "sx-more--dark") : "";
    var layers =
      '<ol class="sxa__layers" aria-label="Tres capas de autoría">' +
      '<li class="is-team"><span class="sxa__k">Proyecto académico</span><b>Equipo de seis integrantes</b><p>Investigación, Service Blueprint y prototipo de las instalaciones.</p></li>' +
      '<li class="is-me"><span class="sxa__k">Mi aportación individual</span><b>Estrategia, diseño del servicio y negocio</b><p>Concepto, propuesta de valor, priorización, journeys, modelo de negocio y plan financiero, además de coordinar al equipo.</p></li>' +
      '<li class="is-ai"><span class="sxa__k">Extensión posterior</span><b>Experiencia digital con ayuda de IA</b><p>' + esc(W.who) + "</p></li>" +
      "</ol>";
    var areas = '<ol class="sxa__areas">' + M.areas.map(function (a, i) { return '<li><span class="sxa__i">' + (i + 1) + "</span><h3>" + esc(a[0]) + "</h3><p>" + esc(a[1]) + "</p></li>"; }).join("") + "</ol>";
    var map = '<div class="sxa__map"><h3 class="sxs sxs--light">Entregables</h3><ul class="sx-own">' + M.map.map(function (m) { return '<li class="' + (m[1] === "yo" ? "is-me" : "") + '"><span>' + esc(m[0]) + "</span>" + (m[1] === "yo" ? "" : who(m[1])) + "</li>"; }).join("") + "</ul>" + '<p class="sxa__legend"><i></i>Con mi aportación</p>' +
      '<p class="sxa__note">' + esc(M.note) + "</p></div>";
    return block("sxYo", "02", "Mi aportación individual", null, "blue", layers + '<div class="sxa">' + areas + map + "</div>" + strat);
  }

  /* ---------- 03 Diseño del servicio ---------- */
  function procStrip() {
    var P = D.process;
    return '<ol class="sx-proc" aria-label="Proceso de diseño">' + P.steps.map(function (s, i) {
      return '<li class="sx-proc__s' + (s.who === "yo" ? " is-me" : "") + '"><span class="sx-proc__n">' + (i + 1) + "</span><h3>" + esc(s.t) + '</h3><span class="sr">' + (s.who === "yo" ? "Con mi aportación" : "Equipo") + "</span></li>";
    }).join("") + "</ol>" +
      '<p class="sx-proc__key"><i class="is-me"></i> Fases con mi aportación <i></i> Fases del equipo</p>' +
      more("Qué se hizo en cada fase", '<ol class="sx-plain sx-plain--n">' + P.steps.map(function (s) { return "<li><b>" + esc(s.t) + ".</b> " + esc(s.d) + (s.tools && s.tools.length ? ' <span class="sx-proc__tools">' + s.tools.map(esc).join(" · ") + "</span>" : "") + "</li>"; }).join("") + "</ol>" + (P.note ? '<p class="sx-note">' + esc(P.note) + "</p>" : ""));
  }
  function pCliente() {
    var P = D.personas, U = D.cu;
    return '<div class="sx-cu">' +
      '<div class="sx-cu__col"><p class="sx-cu__k">Cliente · contrata</p><h4>' + esc(U.client[0]) + "</h4><ul>" + li(U.client[1]) + "</ul></div>" +
      '<div class="sx-cu__mid" aria-hidden="true"><i></i></div>' +
      '<div class="sx-cu__col"><p class="sx-cu__k">Usuario final · vive la experiencia</p><h4>' + esc(U.user[0]) + "</h4><ul>" + li(U.user[1]) + "</ul></div>" +
      "</div>" +
      (P && P.list.length ? '<div class="sx-pers"><div class="sx-pers__tabs" role="tablist" aria-label="Personas conceptuales">' +
        P.list.map(function (x, i) { return '<button type="button" role="tab" id="sxPt' + i + '" aria-controls="sxPp" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + "><b>" + esc(x.name) + "</b><span>" + esc(x.tag) + "</span></button>"; }).join("") +
        '</div><div class="sx-pers__panel" id="sxPp" role="tabpanel" aria-labelledby="sxPt0"></div><p class="sx-note">' + esc(P.note) + "</p></div>" : "");
  }
  function pValor() {
    var V = D.vpc; if (!V) return "";
    function col(key, title, cls) {
      return '<div class="vpc__b vpc__b--' + cls + '"><h4>' + title + "</h4><ul>" + V[key].map(function (x, i) {
        return '<li><button type="button" aria-pressed="false" data-v="' + cls + i + '"' + (x[1] ? ' data-links="' + esc(x[1].join(" ")) + '"' : "") + ">" + esc(x[0]) + "</button></li>";
      }).join("") + "</ul></div>";
    }
    return '<p class="sxd__intro">' + esc(V.lead) + "</p>" +
      '<div class="vpc" id="sxVpc">' +
      '<div class="vpc__map"><p class="vpc__t">Mapa de valor</p>' + col("products", "Productos y servicios", "ps") + col("relievers", "Aliviadores de frustraciones", "pr") + col("creators", "Creadores de alegrías", "gc") + "</div>" +
      '<div class="vpc__fit" aria-hidden="true"></div>' +
      '<div class="vpc__prof"><p class="vpc__t">Perfil · ' + esc(V.profile) + "</p>" + col("jobs", "Trabajos del cliente", "cj") + col("pains", "Frustraciones", "pa") + col("gains", "Alegrías", "ga") + "</div>" +
      "</div>" +
      '<p class="vpc__hint" id="sxVpcHint" aria-live="polite">' + esc(V.hint) + "</p>";
  }
  function pJourney() {
    var J = D.cjm; if (!J) return "";
    return '<p class="sxd__intro">' + esc(J.lead) + "</p>" +
      '<div class="sx-seg" role="tablist" aria-label="Recorrido">' + J.maps.map(function (m, i) { return '<button type="button" role="tab" id="sxJt' + i + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ' aria-controls="sxCjm">' + esc(m.tab) + "</button>"; }).join("") + "</div>" +
      '<div class="cjm2" id="sxCjm" role="tabpanel" aria-labelledby="sxJt0"></div>' +
      '<ul class="sx-take">' + li(J.takeaways) + "</ul>" +
      '<p class="sx-note">' + esc(J.note) + ' <span id="sxCjmImg"></span></p>';
  }
  function cjmPanel(m) {
    var R = D.cjm.rows.filter(function (r) { return r[0] !== "act"; });
    return '<p class="cjm2__who">' + esc(m.who) + "</p>" +
      '<ol class="cjm2">' + m.stages.map(function (s, i) {
        return '<li class="cjm2__st"><h3><span>' + (i + 1) + "</span>" + esc(s.t) + "</h3><dl>" +
          R.map(function (r) { var v = s[r[0]]; return '<div class="cjm2__r cjm2__r--' + r[0] + '"><dt>' + esc(r[1]) + "</dt><dd>" + (Array.isArray(v) ? v.map(function (t) { return '<span class="cjm2__tp">' + esc(t) + "</span>"; }).join("") : esc(v)) + "</dd></div>"; }).join("") +
          "</dl></li>";
      }).join("") + "</ol>";
  }
  function pBlueprint() {
    var B = D.blueprint; if (!B) return "";
    var bp = '<div class="bp2" role="table" aria-label="Service Blueprint resumido">' +
      '<div class="bp2__r bp2__r--h" role="row"><span role="columnheader"><span class="sr">Capa</span></span>' + B.phases.map(function (p) { return '<span role="columnheader">' + esc(p) + "</span>"; }).join("") + "</div>" +
      B.rows.map(function (r, k) { return '<div class="bp2__r' + (k === 2 ? " bp2__r--line" : k === 3 ? " bp2__r--vis" : "") + '" role="row"><span role="rowheader" class="bp2__l">' + esc(r[0]) + "</span>" + r[1].map(function (c, i) { return '<span role="cell" data-l="' + esc(B.phases[i]) + '">' + esc(c) + "</span>"; }).join("") + "</div>"; }).join("") +
      "</div>";
    return '<p class="sxd__intro">' + esc(B.text) + ' <span class="sx-who">Entregable del equipo</span></p>' +
      '<figure class="sx-bpimg">' + zimg(B.img, "", "<span>Ampliar</span>") + "</figure>" +
      more("Ver el blueprint resumido por fases", bp);
  }
  function diseno() {
    var tabs = [["Cliente y usuario", pCliente()], ["Propuesta de valor", pValor()], ["Customer Journeys", pJourney()], ["Service Blueprint", pBlueprint()]];
    return block("sxDiseno", "03", "Diseño del servicio", D.process.lead, "ivory",
      procStrip() +
      '<div class="sxd">' +
      '<div class="sxd__tabs" role="tablist" aria-label="Herramientas de diseño del servicio">' + tabs.map(function (t, i) { return '<button type="button" role="tab" id="sxDt' + i + '" aria-controls="sxDp' + i + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + '><span>' + String(i + 1).padStart(2, "0") + "</span>" + esc(t[0]) + "</button>"; }).join("") + "</div>" +
      tabs.map(function (t, i) { return '<div class="sxd__panel" role="tabpanel" id="sxDp' + i + '" aria-labelledby="sxDt' + i + '"' + (i ? " hidden" : "") + ">" + t[1] + "</div>"; }).join("") +
      "</div>");
  }

  /* ---------- 04 Decisiones y priorización ---------- */
  function decisiones() {
    var M = D.matrix;
    return block("sxMatriz", "04", "Decisiones y priorización", M.lead, "sand",
      '<div class="pm">' +
      '<div class="pm__chart"><div class="pm__plot" role="group" aria-label="Matriz de facilidad y valor. Eje horizontal: facilidad de implementación de 1 a 5. Eje vertical: valor para el usuario de 1 a 5.">' +
      '<div class="pm__zone" aria-hidden="true"><span>Alto valor y más fácil</span></div>' +
      '<div class="pm__grid" aria-hidden="true">' + [1, 2, 3, 4, 5].map(function (v) { return '<i style="--x:' + ((v - .5) / 5 * 100) + '%"></i><b style="--y:' + ((v - .5) / 5 * 100) + '%"></b>'; }).join("") + "</div>" +
      '<ol class="pm__ax pm__ax--x" aria-hidden="true">' + [1, 2, 3, 4, 5].map(function (v) { return "<li>" + v + "</li>"; }).join("") + "</ol>" +
      '<ol class="pm__ax pm__ax--y" aria-hidden="true">' + [5, 4, 3, 2, 1].map(function (v) { return "<li>" + v + "</li>"; }).join("") + "</ol>" +
      M.items.map(function (it, i) { return '<button type="button" class="pm__pt' + (it.top ? " is-top" : "") + '" data-i="' + i + '" style="--x:' + it.px + "%;--y:" + it.py + '%" aria-pressed="false" aria-label="' + esc(it.n) + ": facilidad " + it.f + ", valor " + it.v + '"><span aria-hidden="true">' + (i + 1) + "</span></button>"; }).join("") +
      "</div>" +
      '<p class="pm__lx" aria-hidden="true">Facilidad de implementación →</p><p class="pm__ly" aria-hidden="true">Valor para el usuario →</p></div>' +
      '<div class="pm__side"><div class="pm__detail" id="sxPmD" aria-live="polite"></div>' +
      '<ol class="pm__legend">' + M.items.map(function (it, i) {
        return '<li><button type="button" data-i="' + i + '" aria-pressed="false"><span class="pm__dot' + (it.top ? " is-top" : "") + '" aria-hidden="true">' + (i + 1) + "</span><b>" + esc(it.n) + '</b><span class="pm__fv">F ' + it.f + " · V " + it.v + "</span></button></li>";
      }).join("") + "</ol>" +
      '<p class="pm__key"><span class="pm__dot is-top" aria-hidden="true"></span> Valor ≥ 4 y facilidad ≥ 3 <span class="pm__dot" aria-hidden="true"></span> Resto</p></div>' +
      "</div>" +
      more("Cómo leer la matriz", '<div class="sx-two">' + M.reading.map(function (r) { return '<div><h3 class="sxs">' + esc(r[0]) + '</h3><p class="sx-p">' + esc(r[1]) + "</p></div>"; }).join("") + "</div>") +
      '<p class="sx-note">' + esc(M.note) + "</p>");
  }

  /* ---------- 05 Estrategia y viabilidad económica ---------- */
  function finanzas() {
    var F = D.fin; if (!F) return "";
    var K = calcFin(F), Y = F.years, i26 = 1;
    var firstPos = Y[K.res.findIndex(function (r) { return r > 0; })];
    var check = K.roiCheck.every(function (r, i) { return Math.abs(r - F.roi[i]) < 0.01; });
    var kpis = [
      ["Ingresos comerciales 2025", eur(F.incomeTotal[0]), "Sin subvenciones ni préstamos"],
      ["Gastos 2025 según la memoria", eur(F.costTotal[0]), "Con 75.000 € de inversión y 30.000 € de préstamo"],
      ["Primer año en positivo", String(firstPos), "Con la metodología original"],
      ["Resultado acumulado 2025–2030", eur(K.cum[K.cum.length - 1]), "Suma de los seis años"],
    ];
    var sh = Y.map(function (_, i) { return F.income[0][1][i] / F.incomeTotal[i] * 100; });
    var costRows = F.costs.filter(function (c) { return c[1] === "op"; }).map(function (c) { return [c[0], c[3][i26], c[2]]; }).sort(function (a, b) { return b[1] - a[1]; });
    var charts =
      '<div class="fx-grid">' +
      '<div class="fx-chart" data-chart><h3>Ingresos y gastos por año</h3><p>Ingresos comerciales frente a todos los gastos de la memoria.</p>' +
      chart({ cats: Y, series: [{ n: "Ingresos", c: C[0], v: F.incomeTotal }, { n: "Gastos", c: C[1], v: F.costTotal }], label: "Ingresos y gastos de 2025 a 2030", step: 100000 }) + "</div>" +
      '<div class="fx-chart" data-chart><h3>Ingresos por actividad</h3><p>Los centros educativos aportan entre el ' + num(Math.floor(Math.min.apply(null, sh))) + " % y el " + num(Math.ceil(Math.max.apply(null, sh))) + ' % de los ingresos.</p>' +
      chart({ cats: Y, stack: true, series: F.income.map(function (r, k) { return { n: r[0], c: C[k], v: r[1] }; }), label: "Ingresos por actividad de 2025 a 2030", step: 100000 }) + "</div>" +
      '<div class="fx-chart" data-chart><h3>Qué hay dentro de los gastos</h3><p>Cuatro naturalezas distintas mezcladas.</p>' +
      chart({ cats: Y, stack: true, series: [{ n: "Operativos", c: C[0], v: K.op }, { n: "Inversión inicial", c: C[3], v: K.inv }, { n: "«Impuestos» del 21 %", c: C[1], v: K.tax }, { n: "Devolución del préstamo", c: C[2], v: K.fin }], label: "Gastos por naturaleza de 2025 a 2030", step: 100000, h: 380 }) + "</div>" +
      '<div class="fx-chart" data-chart><h3>Principales costes operativos</h3><p>Año 2026. Total: ' + eur(K.op[i26]) + ".</p>" + hbars(costRows, C[0], "Costes operativos de 2026") + "</div>" +
      "</div>" +
      '<div class="fx-roi"><div><h3 class="sxs">El «ROI» de la memoria</h3><p class="sx-p">Se calcula como (ingresos − gastos) ÷ gastos. ' + (check ? "Recalculado, coincide en los seis años." : "Recalculado, hay diferencias.") + " Es un margen sobre costes, no el retorno de una inversión.</p></div>" +
      '<ol class="fx-roi__y">' + Y.map(function (y, i) { return '<li class="' + (F.roi[i] < 0 ? "is-neg" : "") + '"><b>' + y + "</b><span>" + num(F.roi[i], 2) + " %</span></li>"; }).join("") + "</ol></div>" +
      '<h3 class="sxs sxs--sp">Las incoherencias, una a una</h3><p class="sx-p">' + esc(F.assumptions) + "</p>" +
      '<ol class="fx-issues">' + F.issues.map(function (x) { return "<li><b>" + esc(x[0]) + ".</b> " + esc(x[1]) + "</li>"; }).join("") + "</ol>" +
      '<h3 class="sxs sxs--sp">Tabla completa 2025–2030</h3>' + table(F);
    return '<div class="fx" id="sxViabilidad">' +
      '<h3 class="sxs sxs--big">Viabilidad económica</h3><p class="fx__lead">' + esc(F.lead) + "</p>" +
      '<div class="fx__top">' +
      '<dl class="fx-kpis">' + kpis.map(function (k) { return "<div><dt>" + esc(k[0]) + "</dt><dd>" + esc(k[1]) + "<small>" + esc(k[2]) + "</small></dd></div>"; }).join("") + "</dl>" +
      '<div class="fx-chart fx-chart--wide" data-chart id="sxRes"><div class="fx-chart__h"><div><h4>Resultado previsto</h4><p id="sxResP"></p></div>' +
      '<div class="sx-seg sx-seg--sm" role="group" aria-label="Cómo calcular el resultado"><button type="button" aria-pressed="true" data-r="m">Según la memoria</button><button type="button" aria-pressed="false" data-r="o">Solo operativo</button></div></div>' +
      '<div id="sxResC"></div></div>' +
      "</div>" +
      '<div class="fx-flags"><h4>' + F.issues.length + " incoherencias detectadas al revisar las cifras</h4>" +
      "<ol>" + F.issues.map(function (x) { return "<li>" + esc(x[0]) + "</li>"; }).join("") + "</ol></div>" +
      more("Ver el análisis completo: gráficos, ROI y tabla", charts) +
      '<p class="sx-note">Cifras de las tablas 1 a 5 de la memoria; totales, acumulado y vista «solo operativo» son cálculos propios. Estimaciones académicas, no resultados.</p>' +
      "</div>";
  }
  function simulador() {
    var S = D.sim; if (!S) return "";
    return band("sxSimulador", "dark",
      '<div class="vsim__head"><h3 class="sxs sxs--big sxs--light">Simulador de viabilidad</h3><p>' + esc(S.lead) + ' <span class="sx-who sx-who--ai">Añadido para el portfolio</span></p></div>' +
      '<div class="vsim" id="sxSim">' +
      '<form class="vsim__in" novalidate>' +
      '<div class="vsim__act" role="group" aria-label="Escenarios de la memoria"><span class="vsim__k">Escenarios de la memoria</span>' + S.scenarios.map(function (s, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-sc="' + i + '">' + esc(s.n) + "</button>"; }).join("") + "</div>" +
      S.vars.map(function (v) {
        var h = v.hint && v.k === "oc";
        return '<div class="vsim__f' + (v.k === "oc" ? " is-key" : "") + '"><label for="vs-' + v.k + '">' + esc(v.l) + '</label><output id="vs-' + v.k + '-o" for="vs-' + v.k + '"></output>' +
          '<input type="range" id="vs-' + v.k + '" data-k="' + v.k + '" min="' + v.min + '" max="' + v.max + '" step="' + v.step + '" value="' + v.base + '"' + (h ? ' aria-describedby="vs-' + v.k + '-h"' : "") + ">" +
          (h ? '<p class="vsim__h" id="vs-' + v.k + '-h">' + esc(v.hint) + "</p>" : "") + "</div>";
      }).join("") +
      '<button type="button" class="vsim__reset" id="vsReset">Restablecer valores</button></form>' +
      '<div class="vsim__out" id="vsOut" aria-live="polite"></div>' +
      "</div>" +
      (S.insight ? '<p class="vsim__insight">' + esc(S.insight) + "</p>" : "") +
      more("Cómo se calcula", '<p class="sx-p">' + esc(S.method) + "</p>", "sx-more--dark") +
      '<p class="sx-note sx-note--light">' + esc(S.note) + "</p>");
  }
  function estrategia() {
    var B = D.bmc;
    var bmc = B ? '<div class="sbmc__wrap"><div class="sbmc__h"><h3 class="sxs sxs--big">Modelo de negocio</h3><p>' + esc(B.lead) + " " + zoomBtn(B.img, "Ver el Canvas original") + "</p></div>" +
      '<div class="sbmc">' + B.blocks.map(function (b) { return '<section class="sbmc__b sbmc__b--' + b[0] + '"><h4>' + esc(b[1]) + "</h4><ul>" + li(b[2].slice(0, 3)) + "</ul></section>"; }).join("") + "</div></div>" : "";
    return block("sxEstrategia", "05", "Estrategia y viabilidad económica", null, "ivory", bmc + finanzas()) + simulador();
  }

  /* ---------- 06 La experiencia digital ---------- */
  function experiencia() {
    var V = D.video, P = D.prototype, W = D.web;
    var idea =
      '<div class="sxw__step sxw__step--idea">' +
      '<div class="sxw__lab"><span class="sxw__k">La idea</span><h3>Prototipo del proyecto académico</h3><p>' + esc(V.text) + ' <span class="sx-who">Entregable del equipo</span></p></div>' +
      '<div class="sxw__idea">' +
      '<div class="sx-vid__f" id="sxVid"><img src="' + V.poster + '" alt="" loading="lazy">' +
      '<button type="button" class="sx-vid__play" id="sxVidPlay" data-id="' + V.id + '"><span aria-hidden="true">▶</span> Ver el vídeo del prototipo</button>' +
      '<p class="sx-vid__h">Se carga desde YouTube al pulsar · <a href="https://www.youtube.com/watch?v=' + V.id + '" target="_blank" rel="noopener">Abrir en YouTube ↗</a></p></div>' +
      '<div class="sxw__thumbs">' + P.imgs.map(function (im) { return zimg(im, "sxw__th", "<span>" + esc(im[1]) + "</span>"); }).join("") + "</div>" +
      "</div>" +
      more("Cómo se evaluó el prototipo", '<p class="sx-p">' + esc(P.eval) + "</p>", "sx-more--dark") +
      "</div>";
    var S = W.shots;
    var exp =
      '<div class="sxw__step sxw__step--exp">' +
      '<div class="sxw__lab"><span class="sxw__k">La experiencia</span><h3>' + esc(W.title) + "</h3><p>" + esc(W.text) + ' <span class="sx-who sx-who--ai">Extensión posterior con IA</span></p>' +
      '<a class="sxw__cta" href="' + W.url + '" target="_blank" rel="noopener">Abrir la experiencia digital <span aria-hidden="true">↗</span></a></div>' +
      '<div class="sxw__collage">' +
      zimg(S[0], "sxw__c sxw__c--main", "<span>" + esc(S[0][1]) + "</span>") +
      S.slice(1).map(function (s) { return zimg(s, "sxw__c", "<span>" + esc(s[1]) + "</span>"); }).join("") +
      "</div>" +
      '<p class="sx-note sx-note--light">' + esc(W.note) + "</p>" +
      "</div>";
    return block("sxWeb", "06", "La experiencia digital", null, "dark",
      '<p class="sxw__title">De la idea a la experiencia</p>' + idea + '<div class="sxw__arrow" aria-hidden="true"></div>' + exp);
  }

  /* ---------- Cierre ---------- */
  function cierre() {
    var X = D.close;
    return '<section class="sxz" id="sxCierre" aria-labelledby="sxCierreH"><div class="wrap">' +
      '<div class="sxz__grid"><div><h2 id="sxCierreH">Lo que demuestra el proyecto</h2><p class="sxz__lead">' + esc(X.lead) + "</p>" +
      '<ul class="sx-chips" aria-label="Competencias">' + X.skills.map(function (s) { return '<li title="' + esc(s[1]) + '">' + esc(s[0]) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="sxz__cols"><div><h3 class="sxs">Limitaciones</h3><ul class="sx-plain">' + li(X.limits) + '</ul></div><div><h3 class="sxs">Cómo se validaría</h3><ul class="sx-plain">' + li(X.next) + "</ul></div></div></div>" +
      "</div></section>";
  }

  window.renderSXCase = function (p, nextHtml) {
    CH = [];
    if (!document.getElementById("sxFont")) {
      [["sxFont", "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap"],
       ["sxFontJa", "https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@700&text=" + encodeURIComponent("五感視聴嗅触味") + "&display=swap"]].forEach(function (f) {
        var l = document.createElement("link"); l.id = f[0]; l.rel = "stylesheet"; l.href = f[1]; document.head.appendChild(l);
      });
    }
    return '<div class="view sx"><article>' + hero() + nav() + concepto() + aportacion() + diseno() + decisiones() + estrategia() + experiencia() + cierre() + (nextHtml || "") + "</article></div>";
  };

  /* ---------- Gráficos SVG ---------- */
  /* Cada gráfico se registra y se dibuja a la anchura real de su contenedor (texto a escala 1:1) */
  var CH = [];
  function chart(o) { CH.push(o); return '<div class="ch" data-ch="' + (CH.length - 1) + '">' + barChart(o) + "</div>"; }
  /* Barras verticales: agrupadas o apiladas, con valores negativos. series: [{n, c, v:[...]}] */
  function barChart(o) {
    var W = o.w || 640, H = o.h || 280, L = 58, R = 8, T = 12, B = 26, n = o.cats.length;
    var tops = o.cats.map(function (_, i) {
      if (!o.stack) return Math.max.apply(null, o.series.map(function (s) { return s.v[i]; }).concat([0]));
      return sum(o.series.map(function (s) { return Math.max(0, s.v[i]); }));
    });
    var bots = o.cats.map(function (_, i) { return Math.min.apply(null, o.series.map(function (s) { return s.v[i]; }).concat([0])); });
    var lv = o.line ? o.line.v : [];
    var max = o.max || Math.max.apply(null, tops.concat(lv)), min = Math.min.apply(null, bots.concat(lv));
    var step = o.step || 100000, yMax = Math.ceil(max / step) * step, yMin = Math.floor(min / step) * step;
    function y(v) { return T + (yMax - v) / (yMax - yMin) * (H - T - B); }
    var band = (W - L - R) / n, svg = "";
    for (var t = yMin; t <= yMax + 1; t += step) svg += '<line class="ch__g' + (t === 0 ? " ch__g--0" : "") + '" x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t) + '" y2="' + y(t) + '"/><text x="' + (L - 8) + '" y="' + (y(t) + 4) + '" text-anchor="end">' + keur(t) + "</text>";
    o.cats.forEach(function (c, i) {
      var x0 = L + band * i, inner = band * .62, pad = (band - inner) / 2;
      svg += '<text x="' + (x0 + band / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + c + "</text>";
      if (o.stack) {
        var acc = 0;
        o.series.forEach(function (s) {
          var v = s.v[i]; if (!v) return;
          var y1 = y(acc + v), y0 = y(acc); acc += v;
          svg += '<rect class="ch__m" x="' + (x0 + pad) + '" y="' + y1 + '" width="' + inner + '" height="' + Math.max(0, y0 - y1 - 2) + '" fill="' + s.c + '" data-t="' + esc(c + " · " + s.n) + '" data-v="' + esc(eur(v)) + '"/>';
        });
      } else {
        var w = (inner - (o.series.length - 1) * 2) / o.series.length;
        o.series.forEach(function (s, k) {
          var v = s.v[i], ya = y(Math.max(0, v)), yb = y(Math.min(0, v));
          var col = typeof s.c === "function" ? s.c(v) : s.c;
          svg += '<rect class="ch__m" x="' + (x0 + pad + k * (w + 2)) + '" y="' + ya + '" width="' + w + '" height="' + Math.max(1, yb - ya) + '" fill="' + col + '" data-t="' + esc(c + " · " + s.n) + '" data-v="' + esc(eur(v)) + '"/>';
          if (o.labels) svg += '<text class="ch__lbl" x="' + (x0 + pad + k * (w + 2) + w / 2) + '" y="' + (v >= 0 ? ya - 5 : yb + 13) + '" text-anchor="middle">' + keur(v) + "</text>";
        });
      }
    });
    if (o.line) {
      var pts = o.line.v.map(function (v, i) { return [L + band * (i + .5), y(v)]; });
      svg += '<polyline class="ch__line" points="' + pts.map(function (p) { return p.join(","); }).join(" ") + '" stroke="' + o.line.c + '"/>' +
        pts.map(function (p, i) { return '<circle class="ch__m ch__dot" cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + o.line.c + '" data-t="' + esc(o.cats[i] + " · " + o.line.n) + '" data-v="' + esc(eur(o.line.v[i])) + '"/>'; }).join("");
    }
    var items = o.legendItems || o.series.concat(o.line ? [o.line] : []);
    var legend = o.legend === false ? "" : '<p class="fx-leg">' + items.map(function (s) { return '<span><i style="background:' + (typeof s.c === "function" ? s.c(1) : s.c) + (s === o.line || s.line ? ";height:3px;vertical-align:3px" : "") + '"></i>' + esc(s.n) + "</span>"; }).join("") + "</p>";
    return legend + '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(o.label) + '">' + svg + "</svg>";
  }
  function hbars(rows, color, label) {
    var max = Math.max.apply(null, rows.map(function (r) { return r[1]; }));
    return '<ol class="hb" aria-label="' + esc(label) + '">' + rows.map(function (r) {
      return '<li><span class="hb__n">' + esc(r[0]) + (r[2] ? "<small>" + esc(r[2]) + "</small>" : "") + '</span><span class="hb__b"><i style="width:' + (r[1] / max * 100) + "%;background:" + color + '"></i></span><span class="hb__v">' + keur(r[1]) + "</span></li>";
    }).join("") + "</ol>";
  }
  function table(F) {
    var Y = F.years;
    function row(label, v, cls) { return '<tr class="' + (cls || "") + '"><th scope="row">' + esc(label) + "</th>" + v.map(function (x) { return '<td class="' + (x < 0 ? "is-neg" : "") + '">' + (typeof x === "number" ? num(x) : esc(x)) + "</td>"; }).join("") + "</tr>"; }
    return '<div class="fx-scroll"><table class="fx-table"><caption class="sr">Proyección de ingresos y gastos de SENTIMIX, 2025–2030, en euros</caption><thead><tr><th scope="col">Euros</th>' + Y.map(function (y) { return '<th scope="col">' + y + "</th>"; }).join("") + "</tr></thead><tbody>" +
      F.income.map(function (r) { return row(r[0], r[1]); }).join("") + row("Total ingresos", F.incomeTotal, "is-tot") +
      F.costs.map(function (r) { return row(r[0], r[3]); }).join("") + row("Total gastos", F.costTotal, "is-tot") +
      row("Resultado según la memoria", Y.map(function (_, i) { return F.incomeTotal[i] - F.costTotal[i]; }), "is-tot") +
      row("«ROI» de la memoria", F.roi.map(function (r) { return num(r, 2) + " %"; })) +
      "</tbody></table></div>";
  }

  /* ---------- Viabilidad económica ---------- */
  function calcFin(F) {
    var Y = F.years;
    function by(g) { return Y.map(function (_, i) { return sum(F.costs.filter(function (c) { return c[1] === g; }).map(function (c) { return c[3][i]; })); }); }
    var op = by("op"), inv = by("inv"), tax = by("tax"), fin = by("fin");
    var res = Y.map(function (_, i) { return F.incomeTotal[i] - F.costTotal[i]; });
    var opRes = Y.map(function (_, i) { return F.incomeTotal[i] - op[i]; });
    var cum = [], a = 0; res.forEach(function (r) { a += r; cum.push(a); });
    var roiCheck = Y.map(function (_, i) { return Math.round(res[i] / F.costTotal[i] * 10000) / 100; });
    return { op: op, inv: inv, tax: tax, fin: fin, res: res, opRes: opRes, cum: cum, roiCheck: roiCheck };
  }
  /* ---------- Interacción ---------- */
  function all(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function tablist(btns, on) {
    function pick(i) { btns.forEach(function (b, j) { b.setAttribute("aria-selected", String(i === j)); b.tabIndex = i === j ? 0 : -1; }); on(i); }
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { pick(i); });
      b.addEventListener("keydown", function (e) {
        var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], n;
        if (e.key === "Home") n = 0; else if (e.key === "End") n = btns.length - 1; else if (d) n = (i + d + btns.length) % btns.length; else return;
        e.preventDefault(); pick(n); btns[n].focus();
      });
    });
    return pick;
  }
  function tooltips(box) {
    var tip = document.createElement("div"); tip.className = "ch__tip"; tip.hidden = true; box.appendChild(tip);
    box.addEventListener("pointermove", function (e) {
      var m = e.target.closest(".ch__m");
      if (!m) { tip.hidden = true; return; }
      tip.innerHTML = "<b>" + esc(m.getAttribute("data-v")) + "</b>" + esc(m.getAttribute("data-t"));
      tip.hidden = false;
      var r = box.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      tip.style.left = Math.min(Math.max(x, 70), r.width - 70) + "px"; tip.style.top = (y - 12) + "px";
    });
    box.addEventListener("pointerleave", function () { tip.hidden = true; });
  }

  window.setupSXCase = function (root) {
    var sx = root.querySelector(".sx"); if (!sx) return;
    var zoom = window.meyZoom || function () {};
    var nv = document.querySelector(".nav"); if (nv) sx.style.setProperty("--navH", nv.offsetHeight + "px");
    sx.addEventListener("click", function (e) { var z = e.target.closest("[data-zoom-src]"); if (z) zoom(z.getAttribute("data-zoom-src"), z.getAttribute("data-zoom-alt")); });

    /* Capítulos: solo los que existen, numerados en orden */
    all(sx, ".sx-nav a").forEach(function (a) { if (!sx.querySelector("#" + a.getAttribute("data-c"))) a.parentNode.remove(); });
    var links = all(sx, ".sx-nav a");
    links.forEach(function (a, i) { a.querySelector("span").textContent = String(i + 1).padStart(2, "0"); });
    /* Diseño del servicio: pestañas principales */
    var dt = all(sx, ".sxd__tabs [role=tab]");
    if (dt.length) tablist(dt, function (i) { all(sx, ".sxd__panel").forEach(function (p, j) { p.hidden = i !== j; }); });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (x) {
          if (!x.isIntersecting) return;
          links.forEach(function (a) {
            var on = a.getAttribute("data-c") === x.target.id; a.classList.toggle("is-on", on);
            if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
            var bar = a.closest("ol");
            if (on && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: a.parentNode.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
          });
        });
      }, { rootMargin: "-35% 0px -60% 0px" });
      links.forEach(function (a) { io.observe(sx.querySelector("#" + a.getAttribute("data-c"))); });
    }

    /* Personas */
    var pp = sx.querySelector("#sxPp");
    if (pp) tablist(all(sx, ".sx-pers__tabs [role=tab]"), function (i) {
      var x = D.personas.list[i];
      pp.setAttribute("aria-labelledby", "sxPt" + i);
      pp.innerHTML = '<div class="sx-pers__head"><p class="sx-cu__k">' + esc(x.role) + "</p><h4>" + esc(x.name) + "</h4><p>" + esc(x.bio) + "</p></div>" +
        '<dl class="sx-pers__dl">' + x.rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl>";
    })(0);

    /* Propuesta de valor: resaltar relaciones */
    var vp = sx.querySelector("#sxVpc");
    if (vp) {
      var hint = sx.querySelector("#sxVpcHint"), base = hint.textContent, cur = null, vb = all(vp, "button[data-v]");
      vp.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-v]"); if (!b) return;
        var id = b.getAttribute("data-v");
        vb.forEach(function (x) { x.classList.remove("is-on", "is-link"); x.setAttribute("aria-pressed", "false"); });
        if (cur === id) { cur = null; vp.classList.remove("is-focus"); hint.textContent = base; return; }
        cur = id; vp.classList.add("is-focus"); b.classList.add("is-on"); b.setAttribute("aria-pressed", "true");
        var ids = (b.getAttribute("data-links") || "").split(" ").filter(Boolean);
        vb.forEach(function (x) { var xl = (x.getAttribute("data-links") || "").split(" "); if (ids.indexOf(x.getAttribute("data-v")) > -1 || xl.indexOf(id) > -1) x.classList.add("is-link"); });
        var names = vb.filter(function (x) { return x.classList.contains("is-link"); }).map(function (x) { return "«" + x.textContent + "»"; });
        hint.textContent = names.length ? "«" + b.textContent + "» se relaciona con " + names.join(", ") + "." : "«" + b.textContent + "» no tiene una relación directa en la síntesis.";
      });
    }

    /* Matriz */
    var det = sx.querySelector("#sxPmD");
    if (det) {
      var M = D.matrix, mb = all(sx, ".pm [data-i]");
      var pickM = function (i) {
        var it = M.items[i];
        mb.forEach(function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-i") === i)); });
        det.innerHTML = '<p class="sx-cu__k">Facilidad ' + it.f + " de 5 · valor " + it.v + " de 5 · " + esc(it.who) + "</p><h3>" + esc(it.n) + "</h3><p>" + esc(it.d) + '</p><p class="pm__why">' + esc(it.why) + "</p>";
      };
      mb.forEach(function (b) { b.addEventListener("click", function () { pickM(+b.getAttribute("data-i")); }); });
      pickM(M.items.length - 1);
    }

    /* Customer Journey Maps */
    var cj = sx.querySelector("#sxCjm");
    if (cj) {
      var cimg = sx.querySelector("#sxCjmImg");
      tablist(all(sx, ".sx-seg[role=tablist] [role=tab]"), function (k) {
        var m = D.cjm.maps[k];
        cj.setAttribute("aria-labelledby", "sxJt" + k);
        cj.innerHTML = cjmPanel(m);
        cimg.innerHTML = zoomBtn(m.img, "Ver el mapa original");
      })(0);
    }

    /* Sentidos */
    var sp = sx.querySelector("#sxSen");
    if (sp) {
      var SL = D.senses.list, zones = all(sx, ".sen__z");
      var pickS = tablist(all(sx, ".sen__tabs [role=tab]"), function (i) {
        var s = SL[i];
        sp.setAttribute("aria-labelledby", "sxSt" + i);
        zones.forEach(function (z, j) { z.classList.toggle("is-on", i === j); });
        sp.innerHTML = '<figure class="sen__fig"><img src="' + s.img + '" alt="' + esc(s.alt) + '" loading="lazy"></figure>' +
          '<div class="sen__txt"><p class="sen__k"><span lang="ja" aria-hidden="true">' + s.kanji + "</span> Sala " + (i + 1) + " · " + esc(s.n) + "</p><h3>" + esc(s.t) + "</h3><p>" + esc(s.d) + '</p><p class="sen__x"><b>Japón.</b> ' + esc(s.jp) + "</p></div>";
      });
      pickS(0);
      zones.forEach(function (z) { z.addEventListener("click", function () { var i = +z.getAttribute("data-s"); pickS(i); }); });
      /* Precarga suave de las imágenes de las salas */
      if ("requestIdleCallback" in window) requestIdleCallback(function () { SL.forEach(function (s) { var im = new Image(); im.src = s.img; }); });
    }

    /* Gráficos: tamaño real, tooltips y resultado */
    var drawAll = function () {
      all(sx, ".ch[data-ch]").forEach(function (el) {
        var o = CH[+el.getAttribute("data-ch")]; if (!o) return;
        var w = Math.max(280, Math.round(el.clientWidth));
        if (o._w === w) return; o._w = w; o.w = w;
        el.innerHTML = barChart(o);
      });
    };
    drawAll();
    all(sx, "details").forEach(function (d) { d.addEventListener("toggle", function () { if (d.open) drawAll(); }); });
    all(sx, "[data-chart]").forEach(tooltips);
    var rc = sx.querySelector("#sxResC");
    if (rc) {
      var F = D.fin, K = calcFin(F), rp = sx.querySelector("#sxResP");
      var neg = function (v) { return v < 0 ? C[1] : C[0]; };
      var drawRes = function (mode) {
        var vals = mode === "m" ? K.res : K.opRes;
        rp.textContent = mode === "m"
          ? "Ingresos − todos los gastos de la memoria, incluidos inversión, préstamo e impuestos. La línea es el resultado acumulado."
          : "Ingresos − gastos operativos. Sin inversión inicial, devolución del préstamo ni el 21 % sobre ingresos. Cálculo propio para separar negocio y financiación.";
        rc.innerHTML = barChart({ cats: F.years, series: [{ n: "Resultado anual", c: neg, v: vals }], line: mode === "m" ? { n: "Acumulado", c: "#4E4763", v: K.cum } : null, legendItems: (vals.some(function (v) { return v < 0; }) ? [{ n: "Pérdida del año", c: C[1] }] : []).concat([{ n: "Beneficio del año", c: C[0] }]).concat(mode === "m" ? [{ n: "Resultado acumulado", c: "#4E4763", line: 1 }] : []), labels: true, label: "Resultado anual de 2025 a 2030", step: 100000, w: Math.max(300, rc.clientWidth), h: 320, legend: true });
      };
      var resMode = "m";
      drawRes("m");
      var rt = null;
      window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (!document.body.contains(rc)) return; drawAll(); drawRes(resMode); }, 150); });
      all(sx, "#sxRes [data-r]").forEach(function (b) {
        b.addEventListener("click", function () { all(sx, "#sxRes [data-r]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); resMode = b.getAttribute("data-r"); drawRes(resMode); });
      });
    }

    /* Simulador */
    var form = sx.querySelector("#sxSim form");
    if (form) {
      var S = D.sim, out = sx.querySelector("#vsOut"), ins = all(form, "input[type=range]"), extra = S.extras;
      var fmt = function (v, x) { return x.u === "€" ? (x.k === "cf" ? eur(+x.v || v) : num(v, v % 1 ? 1 : 0) + " €") : x.u === "%" ? v + " %" : num(v); };
      var val = function () { var o = {}; ins.forEach(function (i) { o[i.getAttribute("data-k")] = +i.value; }); return o; };
      var calc = function () {
        var v = val();
        ins.forEach(function (i) { var x = S.vars.filter(function (q) { return q.k === i.getAttribute("data-k"); })[0]; sx.querySelector("#vs-" + x.k + "-o").textContent = x.k === "cf" ? eur(+i.value) : fmt(+i.value, x); });
        var seats = S.cap * v.dd, occ = v.oc / 100;
        var visC = seats * v.sc * occ, visP = seats * v.sp * occ, vis = visC + visP;
        var rev = visC * v.pc + visP * v.pp + extra, cost = v.cf + vis * v.cv, res = rev - cost, mar = rev ? res / rev * 100 : 0;
        var unit = seats * (v.sc * (v.pc - v.cv) + v.sp * (v.pp - v.cv));
        var be = unit > 0 ? (v.cf - extra) / unit * 100 : Infinity;
        var beTxt = be <= 0 ? "Se cubre con cualquier ocupación" : be > 100 ? "No se alcanza ni con el aforo completo" : "Ocupación media del " + num(Math.ceil(be)) + " % (" + num(Math.ceil(be / 100 * seats * (v.sc + v.sp))) + " visitantes al año)";
        var mx = Math.max(rev, cost);
        out.innerHTML =
          '<p class="vsim__k">Resultado operativo anual</p><p class="vsim__big' + (res < 0 ? " is-neg" : "") + '">' + eur(res) + '</p><p class="vsim__m">Margen sobre ingresos: ' + num(mar, 1) + " %</p>" +
          '<div class="vsim__bars"><div><span>Ingresos</span><i style="width:' + (rev / mx * 100) + "%;background:" + C[0] + '"></i><b>' + eur(rev) + '</b></div><div><span>Costes</span><i style="width:' + (cost / mx * 100) + "%;background:" + C[1] + '"></i><b>' + eur(cost) + "</b></div></div>" +
          '<dl class="vsim__dl"><div><dt>Visitantes al año</dt><dd>' + num(Math.round(vis)) + '</dd></div><div><dt>Sesiones al día</dt><dd>' + (v.sc + v.sp) + " × 25 plazas</dd></div>" +
          '<div><dt>Punto de equilibrio</dt><dd>' + beTxt + '</dd></div><div><dt>Incluye</dt><dd>' + eur(extra) + " de eventos privados y recuerdos</dd></div></dl>" +
          '<div class="vsim__be" aria-hidden="true"><span>Ocupación necesaria para no perder dinero</span><div class="vsim__track"><i style="width:' + Math.min(100, Math.max(0, be === Infinity ? 100 : be)) + '%"></i><b style="left:' + v.oc + '%"></b></div><p><span>0 %</span><span>Marca: ocupación elegida</span><span>100 %</span></p></div>';
      };
      var setVals = function (o) { ins.forEach(function (i) { var k = i.getAttribute("data-k"); if (o[k] != null) i.value = o[k]; }); };
      var scb = all(form, "[data-sc]");
      var pressSc = function (k) { scb.forEach(function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-sc") === k)); }); };
      scb.forEach(function (b) { b.addEventListener("click", function () { var s = S.scenarios[+b.getAttribute("data-sc")]; setVals(s.v); extra = s.ex; pressSc(+b.getAttribute("data-sc")); calc(); }); });
      ins.forEach(function (i) { i.addEventListener("input", function () { pressSc(-1); calc(); }); });
      sx.querySelector("#vsReset").addEventListener("click", function () { var s = S.scenarios[0]; setVals(s.v); extra = s.ex; pressSc(0); calc(); });
      form.addEventListener("submit", function (e) { e.preventDefault(); });
      calc();
    }

    /* Vídeo con carga diferida */
    var vbt = sx.querySelector("#sxVidPlay");
    if (vbt) vbt.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + vbt.getAttribute("data-id") + "?autoplay=1&rel=0";
      f.title = "Vídeo del prototipo de SENTIMIX";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      f.setAttribute("allowfullscreen", "");
      f.className = "sx-vid__frame";
      var box = sx.querySelector("#sxVid"); box.innerHTML = ""; box.appendChild(f); f.focus();
    });
  };
})();
