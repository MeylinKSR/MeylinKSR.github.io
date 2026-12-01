/*
  Contenidos del caso SENTIMIX. Fuente: memoria del proyecto (CompletoSENTIMIX.pdf)
  y las indicaciones de Meylin sobre su aportación. Un bloque en null no se muestra.
*/
(function () {
  var IMG = "assets/img/sentimix/";

  /* Matriz de facilidad y valor: puntuaciones originales del equipo */
  var items = [
    { n: "Actividad sensorial", f: 3, v: 4 },
    { n: "Storytelling", f: 2, v: 4 },
    { n: "Actividades de movimiento libre", f: 2, v: 3 },
    { n: "Instalaciones adaptadas", f: 2, v: 5 },
    { n: "Personalización", f: 2, v: 4 },
    { n: "Descansos interactivos", f: 3, v: 5 },
    { n: "Personal de apoyo", f: 5, v: 5 },
  ];
  /* Posición en % y separación de los puntos que comparten coordenadas */
  var seen = {};
  items.forEach(function (it) { var k = it.f + "," + it.v; (seen[k] = seen[k] || []).push(it); });
  Object.keys(seen).forEach(function (k) {
    var g = seen[k];
    g.forEach(function (it, j) {
      var off = g.length > 1 ? (j - (g.length - 1) / 2) * 6.5 : 0;
      it.px = (it.f - 0.5) / 5 * 100 + off;
      it.py = (5 - it.v + 0.5) / 5 * 100;
      it.top = it.v >= 4 && it.f >= 3;
    });
  });

  window.SX_DATA = {
    meta: [
      ["Contexto", "Proyecto académico"],
      ["Universidad", "Universidad Rey Juan Carlos"],
      ["Grado", "Ciencia, Gestión e Ingeniería de Servicios"],
      ["Equipo", "Proyecto colaborativo de seis integrantes"],
      ["Mi rol", "Diseño de servicios y estrategia de negocio"],
    ],
    heroImg: [IMG + "japon.webp", "Tres visitantes de espaldas frente a una proyección de cerezos y una pagoda.", "Recreación visual de la sala de proyección de la edición de Japón."],
    chapters: [
      ["sxReto", "Reto"], ["sxYo", "Mi parte"], ["sxCliente", "Cliente y usuario"], ["sxValor", "Propuesta de valor"],
      ["sxProceso", "Proceso"], ["sxMatriz", "Priorización"], ["sxJourney", "Journey maps"], ["sxSentidos", "Cinco sentidos"],
      ["sxNegocio", "Modelo de negocio"], ["sxViabilidad", "Viabilidad"], ["sxSimulador", "Simulador"], ["sxBlueprint", "Blueprint y prototipo"], ["sxCierre", "Conclusiones"],
    ],
    reto: {
      lead: "Necesidades e hipótesis de partida identificadas durante el trabajo académico. No son hechos demostrados: son el punto desde el que se diseñó el servicio.",
      items: [
        ["Motivación del alumnado", "A los métodos tradicionales les cuesta mantener el interés de los estudiantes."],
        ["Cultura más dinámica", "Hacen falta experiencias culturales que se vivan, no solo que se lean."],
        ["Viajar no está al alcance de todos", "El dinero y el tiempo limitan la posibilidad de conocer otros países."],
        ["Tecnología que aísla", "Algunas experiencias tecnológicas individuales dificultan aprender en grupo."],
      ],
      note: "",
      question: "¿Cómo podríamos acercar la diversidad cultural a los estudiantes mediante una experiencia educativa, accesible, inmersiva y compartida?",
    },
    me: {
      lead: "Trabajé sobre todo en el diseño conceptual y estratégico del servicio, en la planificación empresarial y en la coordinación del equipo.",
      areas: [
        ["Estrategia", "Concepto del servicio, misión, visión y valores, público objetivo y objetivos SMART."],
        ["Diseño del servicio", "Diagramas de persona, propuesta de valor, generación y priorización de ideas y Customer Journey Maps."],
        ["Negocio y viabilidad", "Business Model Canvas y plan financiero."],
        ["Gestión del proyecto", "Coordinación del equipo, redacción y documentación."],
      ],
      map: [
        ["Concepto, misión, visión y objetivos", "yo"],
        ["Personas y propuesta de valor", "yo"],
        ["Divergencia, convergencia y priorización", "yo"],
        ["Customer Journey Maps", "yo"],
        ["Business Model Canvas y plan financiero", "yo"],
        ["Service Blueprint", "equipo"],
        ["Prototipo de las instalaciones", "equipo"],
      ],
      note: "El Service Blueprint y el prototipo los desarrollaron otras integrantes del equipo. El resultado final es un trabajo de las seis.",
    },
    cu: {
      lead: "Una de las decisiones estratégicas del proyecto: separar a quien contrata el servicio de quien lo utiliza. Cada uno necesita cosas distintas, y el servicio tiene que responder a los dos.",
      client: ["Profesor o responsable del centro educativo", ["Organizar actividades con valor pedagógico", "Motivar a los estudiantes", "Facilitar la planificación de excursiones", "Contar con apoyo durante la experiencia"]],
      user: ["Estudiante de Secundaria o Bachillerato", ["Aprender de forma dinámica", "Disfrutar de actividades interactivas", "Compartir experiencias con sus compañeros", "Romper con la rutina académica"]],
      consequence: "",
    },
    personas: null,
    vpc: null,
    process: {
      lead: "Un proceso de Design Thinking que va de las necesidades al modelo de negocio. Se indica qué partes desarrolló el equipo y en cuáles participé yo.",
      steps: [
        { t: "Comprensión de las necesidades", d: "", tools: [], who: "equipo" },
        { t: "Perfiles e insights", d: "", tools: [], who: "yo" },
        { t: "Divergencia de ideas", d: "", tools: [], who: "yo" },
        { t: "Convergencia y priorización", d: "", tools: ["Matriz de facilidad y valor"], who: "yo" },
        { t: "Recorrido del cliente", d: "", tools: ["Customer Journey Map"], who: "yo" },
        { t: "Modelo de negocio", d: "", tools: ["Business Model Canvas", "Plan financiero"], who: "yo" },
        { t: "Prototipado y propuesta de evaluación", d: "", tools: ["Service Blueprint", "Prototipo"], who: "equipo" },
      ],
      note: "",
    },
    matrix: {
      lead: "Las siete propuestas que salieron de la fase de ideas se puntuaron de 1 a 5 según lo fácil que sería implantarlas y el valor que aportarían a quien vive la experiencia.",
      items: items,
      reading: [
        ["Lo primero: personal de apoyo y descansos interactivos", "Son las dos propuestas con más valor (5) y, a la vez, de las más fáciles de poner en marcha. El personal de apoyo es el único elemento que obtuvo la máxima puntuación en ambos ejes."],
        ["La apuesta difícil: instalaciones adaptadas", "Tiene el valor máximo, pero es de las más costosas de implantar (2). No se descarta: pasa a planificarse como inversión, no como victoria rápida."],
      ],
      note: "Las puntuaciones son valoraciones del equipo durante el ejercicio académico, no resultados de una medición real con usuarios ni de un estudio de mercado.",
    },
    cjm: null,
    senses: null,
    bmc: null,
    fin: null,
    sim: null,
    blueprint: null,
    team: {
      lead: "Dos entregables colectivos que desarrollaron otras integrantes del equipo: el Service Blueprint, que ordena lo que ocurre delante y detrás del servicio, y el prototipo, una representación conceptual de las instalaciones y de la experiencia.",
    },
    video: {
      id: "H6wP5QQO0a8",
      poster: IMG + "maqueta.webp",
      text: "El equipo desarrolló una representación conceptual de las instalaciones y de la experiencia multisensorial. Es un prototipo para comunicar la idea: no es una instalación construida ni un espacio en funcionamiento.",
    },
    close: {
      lead: "SENTIMIX es una propuesta académica, no un negocio en marcha. Lo que deja es un método: pasar de una idea a un servicio estructurado, con sus usuarios, su propuesta de valor, su modelo de negocio y sus números.",
      skills: [
        ["Entender perfiles distintos", "Necesidades de profesorado y alumnado, trabajadas con personas conceptuales."],
        ["Separar cliente y usuario", "Diseñar para quien contrata y para quien vive la experiencia a la vez."],
        ["Diseñar centrado en las personas", "Recorridos, emociones y puntos de dolor antes que soluciones."],
        ["Priorizar con criterio", "Ordenar propuestas por valor y facilidad en lugar de hacerlo todo a la vez."],
        ["Conectar servicio y negocio", "Llevar la propuesta de valor al Business Model Canvas."],
        ["Estudiar la viabilidad", "Ingresos, costes, inversión y financiación en un plan financiero."],
        ["Coordinar un equipo", "Repartir tareas y unificar la documentación de seis personas."],
        ["De idea a propuesta", "Transformar un concepto inicial en un servicio estructurado."],
      ],
      limits: [
        "Las necesidades de partida son hipótesis de trabajo, no se validaron con centros educativos reales.",
        "Las personas son perfiles conceptuales, no clientes entrevistados.",
        "Las puntuaciones de la matriz reflejan el criterio del equipo.",
        "Las cifras económicas son estimaciones académicas, no resultados.",
      ],
      next: [
        "Entrevistas con profesorado y responsables de centros para contrastar las necesidades y el precio.",
        "Una prueba de una sala con un grupo de estudiantes para observar si el aprendizaje en grupo funciona como se espera.",
        "Revisar el plan financiero con costes reales de local, personal y montaje.",
      ],
    },
  };
})();
