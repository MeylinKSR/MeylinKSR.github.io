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

  /* ---------- Piezas comunes (sistema visual compartido con el caso Conexia: clases cx-*) ---------- */
  var IMG = "assets/img/sentimix/";
  var WEB = "demos/sentimix/index.html";
  function head(id, n, h, lead) {
    return '<header class="cx-h"><p class="cx-h__n">' + n + '</p><h2 id="' + id + 'H">' + esc(h) + "</h2>" + (lead ? '<p class="cx-h__lead">' + esc(lead) + "</p>" : "") + "</header>";
  }
  function sec(id, n, h, lead, cls, inner) {
    return '<section class="cx-sec' + (cls ? " cx-sec--" + cls : "") + '" id="' + id + '" aria-labelledby="' + id + 'H"><div class="wrap">' + head(id, n, h, lead) + inner + "</div></section>";
  }
  function more(summary, inner, cls) { return '<details class="sx-more' + (cls ? " " + cls : "") + '"><summary>' + esc(summary) + "</summary><div>" + inner + "</div></details>"; }
  function zoomBtn(img, label) { return '<button type="button" class="mini-link" data-zoom-src="' + img[0] + '" data-zoom-alt="' + esc(img[1]) + '">' + esc(label) + "</button>"; }
  function zimg(img, cls, extra) { return '<button type="button" class="sx-zi ' + (cls || "") + '" data-zoom-src="' + img[0] + '" data-zoom-alt="' + esc(img[1]) + '"><img src="' + img[0] + '" alt="' + esc(img[1]) + '" loading="lazy">' + (extra || "") + "</button>"; }
  /* Material original: páginas y figuras de la memoria, sin datos personales (la portada con nombres y DNI no se publica) */
  function orig(items, dark) {
    return '<div class="sx-orig' + (dark ? " sx-orig--dark" : "") + '"><p class="sx-orig__k"><span aria-hidden="true">✦</span> Del trabajo original</p><ul>' +
      items.map(function (o) {
        var page = /\/mem-/.test(o[0]);
        return '<li><button type="button" class="sx-orig__i' + (page ? " is-page" : "") + '" data-zoom-src="' + o[0] + '" data-zoom-alt="' + esc(o[1]) + '"><span class="sx-orig__th"><img src="' + o[0] + '" alt="" loading="lazy"></span>' +
          "<b>" + esc(o[1]) + "</b><small>" + esc(o[2]) + "</small></button></li>";
      }).join("") + "</ul></div>";
  }
  function m(n, label, pg) { return [IMG + "mem-" + n + ".webp", label, "Memoria · página " + pg]; }
  function f(file, label, src) { return [IMG + file, label, src || "Figura de la memoria"]; }

  /* ---------- Portada ---------- */
  function hero() {
    var meta = D.meta.filter(function (x) { return x[0] !== "Mi rol" && x[0] !== "Equipo"; });
    return '<header class="cx-hero sx-hero"><div class="wrap">' +
      '<a class="back" href="#proyectos"><span aria-hidden="true">←</span> Proyectos</a>' +
      '<div class="cx-hero__grid"><div class="cx-hero__txt">' +
      '<p class="eyebrow">Caso de estudio · Creación de negocio e ingeniería de servicios</p>' +
      '<h1 class="cx-hero__t"><img class="cx-hero__logo sx-hero__logo" src="' + D.logo + '" alt="">SENTIMIX</h1>' +
      '<p class="cx-hero__sub">Viajar a través de los sentidos.</p>' +
      '<p class="cx-hero__intro">Un negocio creado desde cero: un espacio en Madrid para recorrer la cultura de un país con los cinco sentidos. De la primera idea al servicio que se puede visitar.</p>' +
      '<div class="cx-hero__go"><a class="btn btn--small" href="#sxProceso" data-scroll="sxProceso">Explorar el proceso <span aria-hidden="true">↓</span></a><a class="btn btn--small btn--ghost" href="#sxMaterializacion" data-scroll="sxMaterializacion">Ver la web experiencial</a></div>' +
      "</div>" +
      '<figure class="cx-duo sx-duo" aria-label="La web experiencial y el plano original">' +
      '<div class="bz"><div class="bz__bar" aria-hidden="true"><i></i><i></i><i></i><span>Web experiencial · extensión posterior con IA</span></div><img src="' + IMG + 'web-maqueta.webp" alt="Maqueta 3D interactiva del local en la web de SENTIMIX." width="1800" height="1147" fetchpriority="high"></div>' +
      '<div class="sx-paper"><img src="' + IMG + 'plano.webp" alt="Plano original del local con las cinco salas, recepción y almacén." width="817" height="781"><span>Plano del proyecto académico</span></div>' +
      "<figcaption>Del plano del proyecto académico a la web navegable.</figcaption></figure>" +
      "</div>" +
      '<dl class="cx-meta">' + meta.map(function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" +
      "</div></header>";
  }
  function nav() {
    return '<nav class="cx-nav" aria-label="Capítulos del caso"><div class="wrap"><ol>' + D.chapters.map(function (c, i) { return '<li><a href="#' + c[0] + '" data-scroll="' + c[0] + '" data-c="' + c[0] + '"><span>' + String(i + 1).padStart(2, "0") + "</span>" + esc(c[1]) + "</a></li>"; }).join("") + "</ol></div></nav>";
  }
  /* Pestañas dentro de un bloque: reducen la longitud sin ocultar contenido */
  function tabs(id, label, list) {
    return '<div class="sx-tabs" id="' + id + '"><div class="seg sx-tabs__bar" role="tablist" aria-label="' + esc(label) + '">' +
      list.map(function (t, i) { return '<button type="button" role="tab" id="' + id + "T" + i + '" aria-controls="' + id + "P" + i + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ">" + esc(t[0]) + "</button>"; }).join("") + "</div>" +
      list.map(function (t, i) { return '<div class="sx-tabs__p" role="tabpanel" id="' + id + "P" + i + '" aria-labelledby="' + id + "T" + i + '"' + (i ? " hidden" : "") + ">" + t[1] + "</div>"; }).join("") + "</div>";
  }
  function who(k) {
    var L = { yo: "Mi aportación", eq: "Equipo", comp: "Compañeras del equipo", ia: "Extensión con IA" };
    return '<span class="sx-who sx-who--' + k + '">' + L[k] + "</span>";
  }

  /* ---------- Explorador de fases ---------- */
  var PH = [
    { n: "Conceptualización", go: "sxConcepto", q: "¿Qué oportunidad hay en acercar otras culturas a los estudiantes?",
      m: ["Perspectivas por extremos", "Insights «necesita… porque…»", "Pregunta de diseño"],
      d: ["Un país distinto cada semestre, empezando por Japón", "Los cinco sentidos como hilo de la visita", "Inmersión compartida, sin gafas ni pantallas individuales"],
      r: "El concepto de SENTIMIX y la pregunta que guía todo el proyecto.", w: ["eq", "yo"] },
    { n: "Estrategia", go: "sxEstrategia", q: "¿Para quién es el servicio y qué quiere conseguir?",
      m: ["Misión, visión y valores", "Objetivos SMART", "Diagramas de persona", "Propuesta de valor"],
      d: ["El centro educativo contrata; el alumnado de 12 a 18 años vive la experiencia", "El público general, como segundo segmento", "Competir en experiencia compartida, no en tecnología"],
      r: "Público objetivo definido y una propuesta de valor para cliente y usuario.", w: ["yo"] },
    { n: "Diseño del servicio", go: "sxDiseno", q: "¿Qué ideas merecen la pena y cómo se vive la visita?",
      m: ["Crazy Eight", "Matriz de facilidad y valor", "Customer Journey Maps", "Service Blueprint"],
      d: ["Priorizar la actividad sensorial, el personal de apoyo y los descansos interactivos", "Resolver el pre-servicio para el profesor", "Enganchar al alumnado apático con relato y juego"],
      r: "Un recorrido antes, durante y después de la visita.", w: ["yo", "comp"] },
    { n: "Modelo de negocio", go: "sxModelo", q: "¿Cómo se sostiene el servicio?",
      m: ["Business Model Canvas", "Plan financiero a seis años"],
      d: ["Los centros, a la vez cliente principal y socio clave", "Ingresos por entradas, eventos privados y recuerdos", "Revisar las cifras antes de darlas por buenas"],
      r: "Un modelo de negocio coherente con la propuesta de valor y su estudio de viabilidad.", w: ["yo"] },
    { n: "Materialización", go: "sxMaterializacion", q: "¿Cómo se ve y cómo se vive SENTIMIX?",
      m: ["Plano y maquetas 2D y 3D", "Vídeo del recorrido", "Web experiencial"],
      d: ["Cinco salas alrededor de la recepción", "Probar la idea con personas mediante la maqueta", "Llevar el concepto a una web navegable"],
      r: "El prototipo académico y, después, una web 3D que se puede recorrer.", w: ["comp", "ia"] },
  ];
  function explorador() {
    return '<div class="sx-phx" id="sxProceso"><div class="sx-phx__h"><p class="cx-k">Explorador del proceso</p><h3>De la idea al servicio, en cinco fases</h3></div>' +
      '<div class="sx-phx__g"><ol class="sx-phx__list" role="tablist" aria-label="Fases de creación de SENTIMIX" aria-orientation="vertical">' +
      PH.map(function (p, i) { return '<li role="presentation"><button type="button" role="tab" id="sxPhT' + i + '" aria-controls="sxPhP" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + '><span>' + String(i + 1).padStart(2, "0") + "</span>" + esc(p.n) + "</button></li>"; }).join("") +
      '</ol><div class="sx-phx__p" id="sxPhP" role="tabpanel" aria-labelledby="sxPhT0" aria-live="polite"></div></div></div>';
  }
  function phasePanel(i) {
    var p = PH[i];
    return '<p class="sx-phx__q">' + esc(p.q) + "</p>" +
      '<div class="sx-phx__cols"><div><p class="cx-k">Metodologías</p><ul class="sx-phx__m">' + li(p.m) + "</ul></div>" +
      '<div><p class="cx-k">Decisiones</p><ul class="sx-phx__d">' + li(p.d) + "</ul></div></div>" +
      '<div class="sx-phx__r"><p><b>Resultado.</b> ' + esc(p.r) + "</p><p class=\"sx-phx__w\">" + p.w.map(who).join(" ") + '</p><a class="mini-link" href="#' + p.go + '" data-scroll="' + p.go + '">Ver en detalle ↓</a></div>';
  }

  /* ---------- 01 Concepto y oportunidad ---------- */
  function concepto() {
    var R = D.reto;
    var short = ["clases densas que cuestan de seguir", "faltan salidas que unan juego y aprendizaje", "por precio, horarios o edad", "gafas y pantallas que dejan a cada uno solo"];
    return sec("sxConcepto", "01", "Una oportunidad entre el aula y el viaje", "Cuatro hipótesis sobre el aula y el ocio cultural apuntaban a un hueco: conocer otro país podía vivirse en grupo, sin salir de Madrid.", "",
      '<div class="flowin"><ul class="flowin__ch" aria-label="Hipótesis de partida">' + R.items.map(function (h, i) { return '<li style="--i:' + i + '" title="' + esc(h[1]) + '"><b>' + esc(h[0]) + "</b><span>" + esc(short[i]) + "</span></li>"; }).join("") + "</ul>" +
      '<svg class="flowin__lines" viewBox="0 0 120 300" preserveAspectRatio="none" aria-hidden="true">' + [37, 112, 188, 263].map(function (y) { return '<path d="M0,' + y + " C60," + y + ' 60,150 120,150"/>'; }).join("") + "</svg>" +
      '<div class="flowin__to sx-q"><p class="cx-k">Pregunta de diseño</p><p class="sx-q__t">' + esc(R.question) + '</p><p class="sx-q__s">Lema del proyecto: <i>«El mundo al alcance de todos»</i></p></div></div>' +
      explorador());
  }

  /* ---------- 02 Mi aportación ---------- */
  function aportacion() {
    var M = D.me;
    var map = M.map.map(function (x) { return [x[0], x[1] === "yo" ? "yo" : "comp"]; });
    return sec("sxAporte", "02", "Mi aportación", "SENTIMIX fue un proyecto de seis personas. Yo me centré en la estrategia, el diseño del servicio y el modelo de negocio, y coordiné el desarrollo del trabajo.", "paper",
      '<ol class="sx-layers" aria-label="Tres capas del caso">' +
      '<li class="sx-layers__eq"><p class="cx-k">Proyecto académico</p><b>Trabajo colectivo del equipo</b><span>Concepto, memoria, prototipo y presentación.</span></li>' +
      '<li class="sx-layers__yo"><p class="cx-k">Mi aportación</p><b>Estrategia, servicio, negocio y coordinación</b><span>Lo que se marca como mío en esta página.</span></li>' +
      '<li class="sx-layers__ia"><p class="cx-k">Después del proyecto</p><b>Web experiencial hecha con IA</b><span>Una extensión para el portfolio, no parte de la entrega.</span></li>' +
      "</ol>" +
      '<div class="sx-me"><dl class="sx-me__areas">' + M.areas.map(function (a) { return '<div class="' + (a[0] === "Gestión del proyecto" ? "is-key" : "") + '"><dt>' + esc(a[0] === "Gestión del proyecto" ? "Coordinación del proyecto" : a[0]) + "</dt><dd>" + esc(a[1]) + "</dd></div>"; }).join("") + "</dl>" +
      '<div class="sx-me__map"><p class="cx-k">Quién hizo cada entregable</p><ul>' + map.map(function (x) { return '<li class="is-' + x[1] + '"><span>' + esc(x[0]) + "</span>" + who(x[1]) + "</li>"; }).join("") + "</ul></div></div>");
  }

  /* ---------- 03 Estrategia y público objetivo ---------- */
  function estrategia() {
    var U = D.cu, P = D.personas, St = D.me.strategy, V = D.vpc;
    function col(k, r, a) { return '<div class="actor actor--' + k + '"><p class="actor__r">' + esc(r) + "</p><h3>" + esc(a[0]) + "</h3><ul>" + li(a[1]) + "</ul></div>"; }
    var publico = '<div class="tri">' + col("adm", "Cliente · contrata", U.client) +
      '<div class="tri__mid" aria-hidden="true"><svg viewBox="0 0 200 220"><circle cx="100" cy="110" r="46"/><text x="100" y="114">SENTIMIX</text>' +
      '<path d="M54,110 H6"/><path d="M146,110 H194"/><text class="lbl" x="30" y="100">contrata</text><text class="lbl" x="170" y="100">vive</text></svg></div>' +
      col("vec", "Usuario final · vive la experiencia", U.user) + "</div>" +
      '<div class="sx-pers"><p class="cx-k">Explorador de perfiles</p><div class="seg" role="tablist" aria-label="Personas conceptuales">' +
      P.list.map(function (x, i) { return '<button type="button" role="tab" id="sxPt' + i + '" aria-controls="sxPp" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ">" + esc(x.name) + " · " + esc(x.tag.toLowerCase()) + "</button>"; }).join("") +
      '</div><div class="sx-pers__panel" id="sxPp" role="tabpanel" aria-labelledby="sxPt0"></div><p class="cx-note">' + esc(P.note) + "</p></div>";
    function vcol(key, title, cls) {
      return '<div class="vpc__b vpc__b--' + cls + '"><h4>' + title + "</h4><ul>" + V[key].map(function (x, i) {
        return '<li><button type="button" aria-pressed="false" data-v="' + cls + i + '"' + (x[1] ? ' data-links="' + esc(x[1].join(" ")) + '"' : "") + ">" + esc(x[0]) + "</button></li>";
      }).join("") + "</ul></div>";
    }
    var valor = '<p class="cx-p">' + esc(V.lead) + "</p>" +
      '<div class="vpc" id="sxVpc"><div class="vpc__map"><p class="vpc__t">Mapa de valor</p>' + vcol("products", "Productos y servicios", "ps") + vcol("relievers", "Aliviadores de frustraciones", "pr") + vcol("creators", "Creadores de alegrías", "gc") + "</div>" +
      '<div class="vpc__fit" aria-hidden="true"></div><div class="vpc__prof"><p class="vpc__t">Perfil · ' + esc(V.profile) + "</p>" + vcol("jobs", "Trabajos del cliente", "cj") + vcol("pains", "Frustraciones", "pa") + vcol("gains", "Alegrías", "ga") + "</div></div>" +
      '<p class="vpc__hint" id="sxVpcHint" aria-live="polite">' + esc(V.hint) + "</p>";
    var rumbo = '<div class="sx-mv"><blockquote><p class="cx-k">Misión</p><p>«' + esc(St.mission) + '»</p></blockquote><blockquote><p class="cx-k">Visión</p><p>«' + esc(St.vision) + '»</p></blockquote></div>' +
      '<p class="cx-p sx-mv__v"><b>Valores.</b> ' + esc(St.values) + "</p>" +
      '<ol class="sx-smart2">' + St.smart.map(function (x) { return "<li><b>" + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></li>"; }).join("") + "</ol>" +
      '<p class="cx-note">Objetivos SMART planteados para un lanzamiento hipotético en 2025. No se llegaron a ejecutar.</p>';
    return sec("sxEstrategia", "03", "Para quién y con qué rumbo", "Antes de diseñar nada decidimos a quién servía SENTIMIX. La clave fue separar a quien contrata de quien vive la experiencia.", "",
      tabs("sxEt", "Estrategia del negocio", [["Público objetivo", publico], ["Propuesta de valor", valor], ["Misión y objetivos", rumbo]]) +
      orig([m("07", "Cliente objetivo y persona del profesor", 6), m("13", "Lienzo de propuesta de valor", 12)]));
  }

  /* ---------- 04 Diseño del servicio y decisiones ---------- */
  function diseno() {
    var M = D.matrix, J = D.cjm, B = D.blueprint;
    var matriz = '<p class="cx-p">' + esc(M.lead) + "</p>" +
      '<div class="pm"><div class="pm__chart"><div class="pm__plot" role="group" aria-label="Matriz de facilidad y valor. Eje horizontal: facilidad de implementación de 1 a 5. Eje vertical: valor para el usuario de 1 a 5.">' +
      '<div class="pm__zone" aria-hidden="true"><span>Alto valor y más fácil</span></div>' +
      '<div class="pm__grid" aria-hidden="true">' + [1, 2, 3, 4, 5].map(function (v) { return '<i style="--x:' + ((v - .5) / 5 * 100) + '%"></i><b style="--y:' + ((v - .5) / 5 * 100) + '%"></b>'; }).join("") + "</div>" +
      '<ol class="pm__ax pm__ax--x" aria-hidden="true">' + [1, 2, 3, 4, 5].map(function (v) { return "<li>" + v + "</li>"; }).join("") + "</ol>" +
      '<ol class="pm__ax pm__ax--y" aria-hidden="true">' + [5, 4, 3, 2, 1].map(function (v) { return "<li>" + v + "</li>"; }).join("") + "</ol>" +
      M.items.map(function (it, i) { return '<button type="button" class="pm__pt' + (it.top ? " is-top" : "") + '" data-i="' + i + '" style="--x:' + it.px + "%;--y:" + it.py + '%" aria-pressed="false" aria-label="' + esc(it.n) + ": facilidad " + it.f + ", valor " + it.v + '"><span aria-hidden="true">' + (i + 1) + "</span></button>"; }).join("") +
      '</div><p class="pm__lx" aria-hidden="true">Facilidad de implementación →</p><p class="pm__ly" aria-hidden="true">Valor para el usuario →</p></div>' +
      '<div class="pm__side"><div class="pm__detail" id="sxPmD" aria-live="polite"></div><ol class="pm__legend">' + M.items.map(function (it, i) {
        return '<li><button type="button" data-i="' + i + '" aria-pressed="false"><span class="pm__dot' + (it.top ? " is-top" : "") + '" aria-hidden="true">' + (i + 1) + "</span><b>" + esc(it.n) + '</b><span class="pm__fv">F ' + it.f + " · V " + it.v + "</span></button></li>";
      }).join("") + '</ol><p class="pm__key"><span class="pm__dot is-top" aria-hidden="true"></span> Valor ≥ 4 y facilidad ≥ 3 <span class="pm__dot" aria-hidden="true"></span> Resto</p></div></div>' +
      '<p class="cx-note">' + esc(M.note) + "</p>";
    var cjm = '<div class="cjm sx-cjm"><div class="seg seg--sm" role="tablist" aria-label="Recorrido">' + J.maps.map(function (x, i) { return '<button type="button" role="tab" id="sxJt' + i + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ' aria-controls="sxCjm">' + esc(x.tab) + "</button>"; }).join("") + "</div>" +
      '<p class="cjm__who" id="sxCjmWho"></p><div class="cjm__scroll" tabindex="0" role="region" aria-label="Customer Journey Map"><div class="cjm__grid sx-cjm__grid" id="sxCjm" role="tabpanel" aria-labelledby="sxJt0"></div></div>' +
      '<ul class="sx-take">' + li(J.takeaways) + "</ul></div>";
    var lane = ["t", "u", "t", "b", "b"], lines = { 1: "Línea de interacción", 2: "Línea de visibilidad", 3: "Línea de interacción interna" };
    var bp = '<p class="cx-p">' + esc(B.text) + " " + who("comp") + "</p>" +
      '<div class="bp sx-bp" tabindex="0" role="region" aria-label="Service Blueprint"><div class="bp__grid"><div class="sx-bp__ph"></div>' + B.phases.map(function (p, i) { return '<div class="sx-bp__ph"><span>' + (i + 1) + "</span>" + esc(p) + "</div>"; }).join("") +
      B.rows.map(function (r, k) {
        return (lines[k] ? '<div class="bp__line' + (k === 2 ? " bp__line--v" : "") + '">' + lines[k] + "</div>" : "") +
          '<div class="bp__lane bp__lane--' + lane[k] + '">' + esc(r[0]) + "</div>" + r[1].map(function (c) { return '<div class="bp__c bp__c--' + lane[k] + '">' + esc(c) + "</div>"; }).join("");
      }).join("") + "</div></div>" +
      '<p class="cx-note">Lo desarrollaron otras integrantes del equipo; aquí está reconstruido a partir del original. ' + zoomBtn(B.img, "Ampliar el original") + "</p>";
    return sec("sxDiseno", "04", "Diseñar el servicio, decidir qué hacer", "Generamos ideas para cada perfil y las puntuamos de 1 a 5 en facilidad y valor. Con las elegidas, dibujamos el recorrido del profesor y del alumnado.", "paper",
      '<ol class="steps sx-steps" aria-label="Fases de diseño">' + D.process.steps.slice(0, 5).map(function (s) { return "<li>" + esc(s.t) + "</li>"; }).join("") + "</ol>" +
      tabs("sxDt", "Herramientas de diseño", [["Priorización de ideas", matriz], ["Customer Journey Maps", cjm], ["Service Blueprint", bp]]) +
      orig([m("27", "Tablas de priorización", 26), m("29", "Customer Journey Map del profesor", 28), m("31", "Service Blueprint", 30)]));
  }

  /* ---------- 05 Modelo de negocio ---------- */
  function modelo() {
    var B = D.bmc, F = D.fin, K = calcFin(F), Y = F.years;
    var firstPos = Y[K.res.findIndex(function (r) { return r > 0; })];
    var canvas = '<div class="cbmc sx-cbmc" role="group" aria-label="Business Model Canvas: pulsa un bloque">' + B.blocks.map(function (b, i) {
      return '<button type="button" class="cbmc__b cbmc__b--' + b[0] + '" data-b="' + i + '" aria-pressed="' + (b[0] === "vp") + '"><b>' + esc(b[1]) + "</b><span>" + esc(b[2][0]) + (b[2].length > 1 ? ' <i>+' + (b[2].length - 1) + "</i>" : "") + "</span></button>";
    }).join("") + '</div><div class="sx-bmcd" id="sxBmcD" aria-live="polite"></div>';
    var kpis = [["Ingresos comerciales previstos en 2025", eur(F.incomeTotal[0])], ["Primer año con resultado positivo", String(firstPos)], ["Resultado acumulado 2025–2030", eur(K.cum[K.cum.length - 1])]];
    return sec("sxModelo", "05", "Un modelo de negocio que se sostiene", B.lead + " Pulsa un bloque del canvas para verlo entero.", "",
      canvas +
      '<div class="sx-via"><div class="sx-via__h"><p class="cx-k">Viabilidad, en resumen</p><p>Estudiamos la viabilidad con un plan a seis años. Al revisarlo para este portfolio encontré ' + F.issues.length + " incoherencias, que se explican en el análisis.</p></div>" +
      '<dl class="sx-via__k">' + kpis.map(function (k) { return "<div><dt>" + esc(k[0]) + "</dt><dd>" + esc(k[1]) + "</dd></div>"; }).join("") + "</dl></div>" +
      more("Ver el análisis financiero", finanzas()) +
      more("Abrir el simulador de viabilidad", simulador(), "sx-more--sim") +
      orig([m("37", "Construcción del Business Model Canvas", 36), f("canvas.webp", "Canvas del modelo de negocio", "Figura 13 de la memoria"), m("43", "Plan financiero y retorno", 42)]));
  }
  function finanzas() {
    var F = D.fin, K = calcFin(F), Y = F.years, i26 = 1;
    var check = K.roiCheck.every(function (r, i) { return Math.abs(r - F.roi[i]) < 0.01; });
    var sh = Y.map(function (_, i) { return F.income[0][1][i] / F.incomeTotal[i] * 100; });
    var costRows = F.costs.filter(function (c) { return c[1] === "op"; }).map(function (c) { return [c[0], c[3][i26], c[2]]; }).sort(function (a, b) { return b[1] - a[1]; });
    return '<div class="fx" id="sxFin">' +
      '<div class="fx-chart fx-chart--wide" data-chart id="sxRes"><div class="fx-chart__h"><div><h4>Resultado previsto</h4><p id="sxResP"></p></div>' +
      '<div class="sx-seg sx-seg--sm" role="group" aria-label="Cómo calcular el resultado"><button type="button" aria-pressed="true" data-r="m">Según la memoria</button><button type="button" aria-pressed="false" data-r="o">Solo operativo</button></div></div>' +
      '<div id="sxResC"></div></div>' +
      '<div class="fx-flags"><h4>' + F.issues.length + " incoherencias detectadas al revisar las cifras</h4><ol>" + F.issues.map(function (x) { return "<li>" + esc(x[0]) + "</li>"; }).join("") + "</ol></div>" +
      '<div class="fx-grid">' +
      '<div class="fx-chart" data-chart><h3>Ingresos y gastos por año</h3><p>Ingresos comerciales frente a todos los gastos de la memoria.</p>' +
      chart({ cats: Y, series: [{ n: "Ingresos", c: C[0], v: F.incomeTotal }, { n: "Gastos", c: C[1], v: F.costTotal }], label: "Ingresos y gastos de 2025 a 2030", step: 100000 }) + "</div>" +
      '<div class="fx-chart" data-chart><h3>Ingresos por actividad</h3><p>Los centros educativos aportan entre el ' + num(Math.floor(Math.min.apply(null, sh))) + " % y el " + num(Math.ceil(Math.max.apply(null, sh))) + ' % de los ingresos.</p>' +
      chart({ cats: Y, stack: true, series: F.income.map(function (r, k) { return { n: r[0], c: C[k], v: r[1] }; }), label: "Ingresos por actividad de 2025 a 2030", step: 100000 }) + "</div>" +
      '<div class="fx-chart" data-chart><h3>Qué hay dentro de los gastos</h3><p>Cuatro naturalezas distintas mezcladas.</p>' +
      chart({ cats: Y, stack: true, series: [{ n: "Operativos", c: C[0], v: K.op }, { n: "Inversión inicial", c: C[3], v: K.inv }, { n: "«Impuestos» del 21 %", c: C[1], v: K.tax }, { n: "Devolución del préstamo", c: C[2], v: K.fin }], label: "Gastos por naturaleza de 2025 a 2030", step: 100000, h: 380 }) + "</div>" +
      '<div class="fx-chart" data-chart><h3>Principales costes operativos</h3><p>Año 2026. Total: ' + eur(K.op[i26]) + ".</p>" + hbars(costRows, C[0], "Costes operativos de 2026") + "</div>" +
      "</div>" +
      '<div class="fx-roi"><div><h3 class="sxs">El «ROI» de la memoria</h3><p class="cx-p">Se calcula como (ingresos − gastos) ÷ gastos. ' + (check ? "Recalculado, coincide en los seis años." : "Recalculado, hay diferencias.") + " Es un margen sobre costes, no el retorno de una inversión.</p></div>" +
      '<ol class="fx-roi__y">' + Y.map(function (y, i) { return '<li class="' + (F.roi[i] < 0 ? "is-neg" : "") + '"><b>' + y + "</b><span>" + num(F.roi[i], 2) + " %</span></li>"; }).join("") + "</ol></div>" +
      '<h3 class="sxs sxs--sp">Las incoherencias, una a una</h3><p class="cx-p">' + esc(F.assumptions) + "</p>" +
      '<ol class="fx-issues">' + F.issues.map(function (x) { return "<li><b>" + esc(x[0]) + ".</b> " + esc(x[1]) + "</li>"; }).join("") + "</ol>" +
      '<h3 class="sxs sxs--sp">Tabla completa 2025–2030</h3>' + table(F) +
      '<p class="cx-note">Cifras de las tablas 1 a 5 de la memoria; totales, acumulado y vista «solo operativo» son cálculos propios. Estimaciones académicas, no resultados.</p>' +
      "</div>";
  }
  function simulador() {
    var S = D.sim; if (!S) return "";
    return '<div class="sx-dark" id="sxSimulador">' +
      '<div class="vsim__head"><h3 class="sxs sxs--big sxs--light">Simulador de viabilidad</h3><p>' + esc(S.lead) + "</p></div>" +
      '<div class="vsim" id="sxSim"><form class="vsim__in" novalidate>' +
      '<div class="vsim__act" role="group" aria-label="Escenarios de la memoria"><span class="vsim__k">Escenarios de la memoria</span>' + S.scenarios.map(function (s, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-sc="' + i + '">' + esc(s.n) + "</button>"; }).join("") + "</div>" +
      S.vars.map(function (v) {
        var h = v.hint && v.k === "oc";
        return '<div class="vsim__f' + (v.k === "oc" ? " is-key" : "") + '"><label for="vs-' + v.k + '">' + esc(v.l) + '</label><output id="vs-' + v.k + '-o" for="vs-' + v.k + '"></output>' +
          '<input type="range" id="vs-' + v.k + '" data-k="' + v.k + '" min="' + v.min + '" max="' + v.max + '" step="' + v.step + '" value="' + v.base + '"' + (h ? ' aria-describedby="vs-' + v.k + '-h"' : "") + ">" +
          (h ? '<p class="vsim__h" id="vs-' + v.k + '-h">' + esc(v.hint) + "</p>" : "") + "</div>";
      }).join("") +
      '<button type="button" class="vsim__reset" id="vsReset">Restablecer valores</button></form>' +
      '<div class="vsim__out" id="vsOut" aria-live="polite"></div></div>' +
      (S.insight ? '<p class="vsim__insight">' + esc(S.insight) + "</p>" : "") +
      '<p class="cx-note cx-note--night">' + esc(S.method) + " " + esc(S.note) + "</p></div>";
  }

  /* ---------- 06 Materialización ---------- */
  var TOUR = [["model", "Maqueta 3D", "", "Gírala y acércate"], ["r1", "Vista", "視", "Japón desde un tren"], ["r2", "Oído", "聴", "Sonidos del país"], ["r3", "Olfato", "嗅", "Adivina el aroma"], ["r4", "Tacto", "触", "Materiales y texturas"], ["r5", "Gusto", "味", "Sabores de Japón"], ["entradas", "Organizar una visita", "", "Cálculo orientativo"]];
  function materializacion() {
    var V = D.video, P = D.prototype, W = D.web, X = D.close;
    return sec("sxMaterializacion", "06", "Del plano a una experiencia que se puede recorrer", "El resultado final del proceso: el concepto convertido en un espacio con cinco salas. Primero como prototipo del equipo y, después, como una web 3D.", "night",
      '<div class="sx-live">' +
      '<div class="sx-live__h"><p class="cx-k">Web experiencial ' + who("ia") + '</p><p>Una extensión que hice después del proyecto académico, con ayuda de IA. Elige una sala y se abre aquí mismo.</p></div>' +
      '<div class="bz bz--live" id="sxBz"><div class="bz__bar"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><span>' + esc(W.title) + '</span><button type="button" class="bz__max" id="sxMax" aria-pressed="false">Ampliar</button></div>' +
      '<div class="bz__view" id="sxView"><img src="' + IMG + 'web-maqueta.webp" alt="" width="1800" height="1147"><button type="button" class="btn btn--small bz__load" id="sxLoad">Cargar la web aquí</button></div></div>' +
      '<div class="tour sx-tour" role="group" aria-label="Partes de la web">' + TOUR.map(function (t) { return '<button type="button" data-go="' + t[0] + '">' + (t[2] ? '<i lang="ja" aria-hidden="true">' + t[2] + "</i>" : "") + "<b>" + esc(t[1]) + "</b><span>" + esc(t[3]) + "</span></button>"; }).join("") + "</div>" +
      '<p class="lab__links"><a href="' + W.url + '" target="_blank" rel="noopener">Abrir la web en otra pestaña <span aria-hidden="true">↗</span></a> · ' + esc(W.note) + "</p>" +
      "</div>" +
      '<div class="sx-proto"><div class="sx-proto__txt"><p class="cx-k">Prototipo académico ' + who("comp") + "</p><p>" + esc(V.text) + "</p>" +
      '<div class="sx-proto__th">' + P.imgs.map(function (im) { return zimg(im, "sx-proto__i"); }).join("") + "</div>" +
      more("Cómo se evaluó", '<p class="cx-p">' + esc(P.eval) + "</p>", "sx-more--dark") + "</div>" +
      '<div class="sx-vid__f" id="sxVid"><img src="' + V.poster + '" alt="" loading="lazy">' +
      '<button type="button" class="sx-vid__play" id="sxVidPlay" data-id="' + V.id + '"><span aria-hidden="true">▶</span> Ver el vídeo del prototipo</button>' +
      '<p class="sx-vid__h">Se carga desde YouTube al pulsar · <a href="https://www.youtube.com/watch?v=' + V.id + '" target="_blank" rel="noopener">Abrir en YouTube ↗</a></p></div></div>' +
      more("Límites del proyecto y cómo se validaría", '<div class="cx-two"><div><p class="cx-k">Límites</p><ul class="plain">' + li(X.limits) + '</ul></div><div><p class="cx-k">Cómo se validaría</p><ul class="plain">' + li(X.next) + "</ul></div></div>", "sx-more--dark") +
      orig([m("32", "Prototipo: la sala de la vista", 31), f("ref-vista.webp", "Imagen de referencia de la sala de la vista", "Incluida en la memoria"), f("ref-olfato.webp", "Imagen de referencia de la sala del olfato", "Incluida en la memoria")], true));
  }

  window.renderSXCase = function (p, nextHtml) {
    CH = [];
    if (!document.getElementById("sxFontJa")) {
      var l = document.createElement("link"); l.id = "sxFontJa"; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@700&text=" + encodeURIComponent("五感視聴嗅触味") + "&display=swap";
      document.head.appendChild(l);
    }
    return '<div class="view sx"><article>' + hero() + nav() + concepto() + aportacion() + estrategia() + diseno() + modelo() + materializacion() + (nextHtml || "") + "</article></div>";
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
    all(sx, ".cx-nav a").forEach(function (a) { if (!sx.querySelector("#" + a.getAttribute("data-c"))) a.parentNode.remove(); });
    var links = all(sx, ".cx-nav a");
    links.forEach(function (a, i) { a.querySelector("span").textContent = String(i + 1).padStart(2, "0"); });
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

    /* Pestañas de bloque */
    all(sx, ".sx-tabs").forEach(function (t) {
      var ps = all(t, ".sx-tabs__p").filter(function (p) { return p.parentNode === t; });
      tablist(all(t, ".sx-tabs__bar [role=tab]"), function (i) { ps.forEach(function (p, j) { p.hidden = i !== j; }); });
    });

    /* Explorador de fases */
    var php = sx.querySelector("#sxPhP");
    if (php) {
      var phb = all(sx, ".sx-phx__list [role=tab]");
      var pickPh = tablist(phb, function (i) { php.setAttribute("aria-labelledby", "sxPhT" + i); php.classList.remove("is-in"); php.innerHTML = phasePanel(i); void php.offsetWidth; php.classList.add("is-in"); });
      phb.forEach(function (b, i) { b.addEventListener("keydown", function (e) { var d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); var n = (i + d + phb.length) % phb.length; pickPh(n); phb[n].focus(); }); });
      pickPh(0);
    }

    /* Business Model Canvas */
    var bd = sx.querySelector("#sxBmcD");
    if (bd) {
      var bb = all(sx, ".sx-cbmc [data-b]");
      var pickB = function (i) {
        var b = D.bmc.blocks[i];
        bb.forEach(function (x) { x.setAttribute("aria-pressed", String(+x.getAttribute("data-b") === i)); });
        bd.innerHTML = "<h4>" + esc(b[1]) + "</h4><ul>" + li(b[2]) + "</ul>";
      };
      bb.forEach(function (x) { x.addEventListener("click", function () { pickB(+x.getAttribute("data-b")); }); });
      pickB(D.bmc.blocks.findIndex(function (b) { return b[0] === "vp"; }));
    }

    /* Personas */
    var pp = sx.querySelector("#sxPp");
    if (pp) tablist(all(sx, ".sx-pers [role=tab]"), function (i) {
      var x = D.personas.list[i];
      pp.setAttribute("aria-labelledby", "sxPt" + i);
      pp.innerHTML = '<div class="sx-pers__head"><p class="cx-k">' + esc(x.role) + "</p><h4>" + esc(x.name) + "</h4><p>" + esc(x.bio) + "</p></div>" +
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
        det.innerHTML = '<p class="cx-k">Facilidad ' + it.f + " de 5 · valor " + it.v + " de 5 · " + esc(it.who) + "</p><h3>" + esc(it.n) + "</h3><p>" + esc(it.d) + '</p><p class="pm__why">' + esc(it.why) + "</p>";
      };
      mb.forEach(function (b) { b.addEventListener("click", function () { pickM(+b.getAttribute("data-i")); }); });
      pickM(M.items.length - 1);
    }

    /* Customer Journey Maps */
    var cj = sx.querySelector("#sxCjm");
    if (cj) {
      var cwho = sx.querySelector("#sxCjmWho"), CR = D.cjm.rows.filter(function (r) { return r[0] !== "act"; });
      tablist(all(sx, ".sx-cjm [role=tab]"), function (k) {
        var mp = D.cjm.maps[k];
        cj.setAttribute("aria-labelledby", "sxJt" + k);
        cwho.innerHTML = esc(mp.who) + " " + zoomBtn(mp.img, "Ver el mapa original");
        cj.style.gridTemplateColumns = "8rem repeat(" + mp.stages.length + ", minmax(10rem, 1fr))";
        cj.innerHTML = '<div class="cjm__lab">Momento</div>' + mp.stages.map(function (st, i) { return '<div class="cjm__m"><span>' + (i + 1) + "</span>" + esc(st.t) + "</div>"; }).join("") +
          CR.map(function (r) {
            return '<div class="cjm__lab">' + esc(r[1]) + "</div>" + mp.stages.map(function (st) {
              var v = st[r[0]];
              return '<div class="cjm__t sx-cjm__' + r[0] + '">' + (Array.isArray(v) ? v.map(function (t) { return '<span class="sx-tag">' + esc(t) + "</span>"; }).join("") : esc(v)) + "</div>";
            }).join("");
          }).join("");
      })(0);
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
      all(sx, "details").forEach(function (d) { d.addEventListener("toggle", function () { if (d.open && d.contains(rc)) drawRes(resMode); }); });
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

    /* Web experiencial en vivo (misma web que demos/sentimix, cargada al pulsar) */
    var bz = sx.querySelector("#sxBz");
    if (bz) {
      var view = sx.querySelector("#sxView"), maxB = sx.querySelector("#sxMax"), frame = null, pending = null;
      var fit = function () {
        if (!frame) return; var w = view.clientWidth, base = bz.classList.contains("is-max") ? w : Math.max(1100, w), s = w / base;
        frame.style.width = base + "px"; frame.style.height = (view.clientHeight / s) + "px"; frame.style.transform = s === 1 ? "" : "scale(" + s + ")";
      };
      var go = function (v) {
        try {
          var win = frame.contentWindow, d = frame.contentDocument; if (!d || !v) return;
          var to = function (el) { if (el) win.scrollTo(0, el.getBoundingClientRect().top + win.scrollY - 70); };
          if (v === "model") { var rs = d.getElementById("model-reset"); if (rs) rs.click(); to(d.getElementById("model")); }
          else if (v.charAt(0) === "r") { var b = d.querySelector('.station-strip [data-room="' + v.slice(1) + '"]'); if (b) b.click(); to(d.getElementById("model")); }
          else to(d.getElementById(v));
        } catch (e) {}
      };
      var loadWeb = function (v) {
        if (frame) { go(v); return; }
        pending = v; frame = document.createElement("iframe"); frame.src = WEB; frame.title = "Web experiencial de SENTIMIX";
        frame.addEventListener("load", function () { if (pending) setTimeout(function () { go(pending); pending = null; }, 300); });
        view.innerHTML = ""; view.appendChild(frame); view.classList.add("is-live"); fit();
      };
      sx.querySelector("#sxLoad").addEventListener("click", function () { loadWeb(null); });
      all(sx, ".tour [data-go]").forEach(function (b) { b.addEventListener("click", function () { all(sx, ".tour [data-go]").forEach(function (x) { x.classList.toggle("is-on", x === b); }); loadWeb(b.getAttribute("data-go")); }); });
      var setMax = function (on) { bz.classList.toggle("is-max", on); maxB.setAttribute("aria-pressed", String(on)); maxB.textContent = on ? "Cerrar" : "Ampliar"; document.body.style.overflow = on ? "hidden" : ""; if (on && !frame) loadWeb(null); requestAnimationFrame(fit); };
      maxB.addEventListener("click", function () { setMax(!bz.classList.contains("is-max")); });
      bz.addEventListener("keydown", function (e) { if (e.key === "Escape" && bz.classList.contains("is-max")) { setMax(false); maxB.focus(); } });
      window.addEventListener("resize", fit);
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
