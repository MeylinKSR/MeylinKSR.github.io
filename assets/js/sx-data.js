/*
  Contenidos del caso SENTIMIX.
  Fuente: memoria del proyecto (CompletoSENTIMIX.pdf, URJC) y las indicaciones de Meylin
  sobre su aportación. Las cifras económicas se copian tal cual de las tablas 1 a 5 de la
  memoria; los cálculos propios están en sx-case.js y se explican en la página.
  Un bloque en null no se muestra.
*/
(function () {
  var IMG = "assets/img/sentimix/";

  /* ---------- Matriz de facilidad y valor (puntuaciones originales del equipo) ---------- */
  var items = [
    { n: "Actividad sensorial", f: 3, v: 4, who: "Estudiante curioso",
      d: "En cada sala, adivinar qué se huele, se escucha o se toca usando solo ese sentido.",
      why: "Facilidad intermedia porque necesita materiales para cada sentido; valor alto porque estimula la curiosidad." },
    { n: "Storytelling", f: 2, v: 4, who: "Estudiante apático",
      d: "Un relato educativo en cinco fragmentos, uno por sala, contado por el guía sin exigir participación.",
      why: "La memoria la describe como fácil de desarrollar (basta un narrador), pero la puntúa con un 2 en facilidad. Se respeta la puntuación original." },
    { n: "Actividades de movimiento libre", f: 2, v: 3, who: "Persona sin discapacidad física",
      d: "Actividades concretas con libertad de movimiento, como una sesión improvisada de baile.",
      why: "Necesita un espacio amplio y seguro; aporta un valor moderado." },
    { n: "Instalaciones adaptadas", f: 2, v: 5, who: "Persona con discapacidad física",
      d: "Rampas, ascensores y ayudas técnicas para moverse libremente por el local.",
      why: "Exige una inversión considerable en infraestructura y tiempo; su valor es máximo porque permite que cualquier persona disfrute de la experiencia." },
    { n: "Personalización", f: 2, v: 4, who: "Persona con discapacidad física",
      d: "Modificar la experiencia inmersiva completa a petición del grupo.",
      why: "Obliga a reservar las instalaciones en exclusiva y a disponer de personal adicional." },
    { n: "Descansos interactivos", f: 3, v: 5, who: "Niños",
      d: "Pausas con actividades sensoriales breves en lugar de descansos sin contenido.",
      why: "Facilidad moderada; valor alto porque ayuda a mantener la concentración." },
    { n: "Personal de apoyo", f: 5, v: 5, who: "Profesores",
      d: "Personal que acompaña al grupo y libera al docente de parte de la responsabilidad.",
      why: "Muy fácil y de alto valor: mejora la seguridad, la diversión y la calidad de la visita para profesorado y alumnado." },
  ];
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
    logo: IMG + "logo.webp",
    heroImg: [IMG + "japon.webp", "Tres visitantes de espaldas frente a una proyección de cerezos y una pagoda.", "Recreación visual de la edición de Japón hecha para el portfolio. No forma parte de la memoria original."],
    chapters: [
      ["sxReto", "Reto"], ["sxYo", "Mi parte"], ["sxCliente", "Cliente y usuario"], ["sxValor", "Propuesta de valor"],
      ["sxProceso", "Proceso"], ["sxMatriz", "Priorización"], ["sxJourney", "Journey maps"], ["sxSentidos", "Cinco sentidos"],
      ["sxNegocio", "Modelo de negocio"], ["sxViabilidad", "Viabilidad"], ["sxSimulador", "Simulador"], ["sxBlueprint", "Blueprint y prototipo"], ["sxCierre", "Conclusiones"],
    ],

    reto: {
      lead: "SENTIMIX es la propuesta de un espacio en la Comunidad de Madrid que cada semestre se ambienta con la cultura de un país para recorrerla con los cinco sentidos. Japón fue el país elegido para conceptualizar la primera edición. El servicio partía de cuatro necesidades, planteadas como hipótesis de trabajo y no como hechos demostrados.",
      items: [
        ["Motivación del alumnado", "Las clases basadas en diapositivas y apuntes cuestan de seguir, sobre todo en asignaturas densas como Geografía e Historia."],
        ["Cultura más dinámica", "Al profesorado le faltan salidas que unan entretenimiento y aprendizaje, y recursos interactivos para mantener el interés."],
        ["Viajar no está al alcance de todos", "Muchos estudiantes no han podido viajar, y para los jóvenes adultos el precio y los horarios lo hacen poco frecuente."],
        ["Tecnología que aísla", "La inmersión basada en pantallas individuales o gafas de realidad virtual deja a cada participante solo, cuando el aprendizaje que se buscaba era compartido."],
      ],
      question: "¿Cómo podríamos acercar la diversidad cultural a los estudiantes mediante una experiencia educativa, accesible, inmersiva y compartida?",
    },

    me: {
      lead: "Mi trabajo se centró en el diseño conceptual y estratégico del servicio, en la planificación empresarial y en la coordinación del equipo.",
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
      strategy: {
        vision: "Convertirnos en referentes de experiencias culturales inmersivas a través de formas innovadoras que transformen el aprendizaje.",
        mission: "Transportar y enseñar la diversidad cultural por medio de los sentidos, con innovación tecnológica, en una experiencia inmersiva.",
        values: "Compromiso con la educación, respeto a la diversidad cultural e innovación. Se vinculó con tres Objetivos de Desarrollo Sostenible: educación de calidad (ODS 4), reducción de las desigualdades (ODS 10) y producción y consumo responsables (ODS 12).",
        smart: [
          ["Lanzar la oferta", "Cinco experiencias inmersivas listas antes de julio de 2025."],
          ["Alianzas educativas", "Contactar con 10 centros en seis meses y cerrar al menos 3 colaboraciones antes de finales de 2025."],
          ["Inauguración", "Un evento preparado en un máximo de tres meses, con el objetivo de que al menos el 60 % de los asistentes muestre interés."],
          ["Marketing", "Tres campañas en cuatro meses, con una media de 4.000 interacciones por campaña."],
          ["Feedback", "Respuesta de 8 de cada 10 clientes y ajustes en las cuatro semanas siguientes al análisis."],
          ["A cinco años", "Actualizar los contenidos con expertos de al menos 10 países y posicionarse a nivel nacional."],
        ],
      },
    },

    cu: {
      lead: "Una de las decisiones estratégicas del proyecto fue separar a quien contrata el servicio de quien lo vive: el profesorado y la dirección de los centros como clientes, y el alumnado de 12 a 18 años como usuario final. Cada uno necesita cosas distintas, y el servicio tiene que responder a los dos.",
      client: ["Profesor o responsable del centro educativo", ["Organizar actividades con valor pedagógico", "Motivar a los estudiantes", "Facilitar la planificación de excursiones", "Contar con apoyo durante la experiencia"]],
      user: ["Estudiante de Secundaria o Bachillerato", ["Aprender de forma dinámica", "Disfrutar de actividades interactivas", "Compartir experiencias con sus compañeros", "Romper con la rutina académica"]],
      consequence: "El profesor carga con todo el pre-servicio: busca, reserva y coordina. Durante la visita, el alumnado es el usuario principal, aunque los dos participan. Al final, ambos opinan, pero solo el profesorado puede evaluar si se cumplieron los objetivos pedagógicos.",
    },

    personas: {
      note: "Personas conceptuales creadas durante el proceso de diseño, no clientes reales ni personas entrevistadas.",
      list: [
        { name: "Juan", tag: "Cliente", role: "Profesor de Geografía e Historia · cliente",
          bio: "Quiere que sus alumnos se interesen por otras culturas y por su asignatura.",
          rows: [["Situación", "Sabe que la asignatura es densa y busca otra forma de motivar al grupo."], ["Frustración", "Diapositivas y apuntes aburren: los alumnos pierden el hilo y confunden conceptos."], ["Objetivo", "Una excursión que rompa la rutina, conecte con el temario y se disfrute."]] },
        { name: "Elsa", tag: "Usuaria", role: "Estudiante de 1.º de ESO · usuaria final",
          bio: "Nunca ha viajado fuera de España y le gustaría conocer lugares nuevos.",
          rows: [["Situación", "Atenta y cumplidora, pero cada vez con menos ganas."], ["Frustración", "Tanto contenido la confunde y desconecta en clase."], ["Objetivo", "Entender el temario de forma entretenida. Sería una de sus primeras excursiones con la clase."]] },
        { name: "Iván", tag: "Usuario", role: "Estudiante de 2.º de Bachillerato · usuario final",
          bio: "Está estresado por la selectividad y necesita desconectar.",
          rows: [["Situación", "Apenas sale de casa y la rutina le ha dejado estancado."], ["Frustración", "No consigue desconectar ni rendir con su plan de estudio."], ["Objetivo", "Evadirse un rato con algo relacionado con lo que estudia y sentir que ha aprovechado el día."]] },
        { name: "Jesús", tag: "Visión a futuro", role: "22 años · cliente y usuario fuera del ámbito escolar",
          bio: "Perfil pensado para la expansión a otros públicos. Su hermana Elsa le ha hablado de la excursión.",
          rows: [["Situación", "Un grupo de seis amigos activo al que le gusta probar cosas nuevas."], ["Frustración", "Repetir siempre los mismos planes cuando por fin coinciden."], ["Objetivo", "Una tarde original que puedan recomendar y a la que quieran volver."]] },
      ],
    },

    vpc: {
      lead: "El Value Proposition Canvas se trabajó con dos segmentos primarios, alumnado y profesorado, y uno secundario, grupos de jóvenes adultos. Selecciona un elemento para ver con qué necesidad se relaciona.",
      profile: "alumnado, profesorado y grupos",
      hint: "Las relaciones entre bloques son una síntesis a partir del texto de la memoria.",
      jobs: [
        ["Profesorado: encontrar alternativas que hagan sus clases más dinámicas"],
        ["Alumnado (12–18): escapar de la rutina y conocer otras culturas"],
        ["Grupos de amigos: encontrar planes distintos en Madrid"],
      ],
      pains: [
        ["Clases monótonas y poco interactivas"],
        ["Pocas excursiones y pocas oportunidades de viajar"],
        ["Difícil organizar salidas que unan diversión y aprendizaje"],
        ["Faltan recursos didácticos interactivos"],
        ["Viajar es caro y los horarios no ayudan"],
      ],
      gains: [
        ["Aprender de forma divertida sin viajar", ["cj1"]],
        ["Desconectar del estrés de la selectividad", ["cj1"]],
        ["Alumnado más motivado y con más interés por la asignatura", ["cj0"]],
        ["Experiencias únicas que rompen la rutina de los planes sociales", ["cj2"]],
      ],
      products: [
        ["Experiencias inmersivas temáticas", ["pr2"]],
        ["Actividades para los cinco sentidos", ["gc0"]],
        ["Simulación de viajes y temáticas (arte, literatura, música)", ["pr2"]],
        ["Eventos interactivos en grupo", ["gc2"]],
        ["Sesiones con guía profesional", ["pr1"]],
        ["Catering temático", ["gc0"]],
        ["Tecnologías innovadoras", ["pr0"]],
      ],
      relievers: [
        ["Una forma emocionante de aprender que rompe la enseñanza tradicional", ["pa0", "pa3"]],
        ["Una salida a la vez divertida, didáctica e innovadora", ["pa2"]],
        ["Lugares que solo habían visto por internet, sin viajar", ["pa1", "pa4"]],
        ["Ocio original para grupos de jóvenes", ["pa4"]],
      ],
      creators: [
        ["Aprender a través de los sentidos para retener mejor", ["ga0"]],
        ["Más interés por la historia y la geografía", ["ga2"]],
        ["Interacción en grupo que compromete con la cultura del país", ["ga3", "ga0"]],
      ],
      diff: "El diferencial está en el grupo: la inmersión activa los cinco sentidos sin dejar a nadie aislado detrás de una pantalla o unas gafas de realidad virtual. Cada estudiante participa en igualdad de condiciones y comparte lo que descubre en tiempo real.",
    },

    process: {
      lead: "Un proceso de Design Thinking que va de las necesidades al modelo de negocio. En cada fase se indica si participé o si la desarrolló el resto del equipo.",
      steps: [
        { t: "Comprensión de las necesidades", d: "Perspectivas por extremos con tres lentes: motivación (curioso o apático), discapacidad física y edad.", tools: ["Perspectivas por extremos", "Observación"], who: "equipo" },
        { t: "Perfiles e insights", d: "Diagramas de persona y un insight por perfil con la fórmula «necesita… porque…».", tools: ["Diagramas de persona", "Insights"], who: "yo" },
        { t: "Divergencia de ideas", d: "Propuestas para cada perfil, agrupadas por el problema que comparten.", tools: ["Crazy Eight"], who: "yo" },
        { t: "Convergencia y priorización", d: "Cada idea, puntuada de 1 a 5 en facilidad y en valor.", tools: ["Matriz de facilidad y valor"], who: "yo" },
        { t: "Recorrido del cliente", d: "Un mapa para el profesor y otro para el alumnado.", tools: ["Customer Journey Map"], who: "yo" },
        { t: "Modelo de negocio", d: "Canvas y proyección de ingresos y gastos de 2025 a 2030.", tools: ["Business Model Canvas", "Plan financiero"], who: "yo" },
        { t: "Prototipado y evaluación", d: "Servicio mínimo viable de cinco salas, plano, maquetas 2D y 3D y una web en Canva.", tools: ["Service Blueprint", "Prototipo", "Interacción constructiva"], who: "equipo" },
      ],
      note: "La memoria describe una observación participante en una sala piloto ambientada en Japón, con 15 estudiantes de 12 a 17 años y su profesor. La documentación no permite confirmar que llegara a realizarse, así que aquí no se presenta como investigación validada.",
    },

    matrix: {
      lead: "Las ideas de la fase de divergencia se puntuaron de 1 a 5 según lo fáciles que serían de implantar y el valor que aportarían al perfil para el que se pensaron.",
      items: items,
      reading: [
        ["Lo primero: personal de apoyo y descansos interactivos", "Las dos propuestas con valor máximo que además son de las más fáciles de poner en marcha. El personal de apoyo es la única con la máxima puntuación en ambos ejes, y el recorrido del profesor se diseñó a partir de ella."],
        ["La apuesta difícil: instalaciones adaptadas", "Tiene el valor máximo, pero también una de las facilidades más bajas. No se descarta: es una inversión que hay que planificar, no una mejora rápida."],
      ],
      note: "Las puntuaciones son valoraciones del equipo durante el ejercicio académico, no resultados de una medición real con usuarios ni de un estudio de mercado.",
    },

    cjm: {
      lead: "Dos mapas para el mismo servicio. El del profesor parte de la idea de «apoyo»: siempre le acompaña personal de SENTIMIX. El del alumnado se diseñó pensando sobre todo en el estudiante apático, porque si él no conecta, empeora la experiencia del grupo.",
      note: "Contenido de los dos Customer Journey Maps originales de la memoria. Las emociones se recogen tal como se describieron, sin puntuaciones.",
      rows: [["act", "Acciones"], ["touch", "Puntos de contacto"], ["emo", "Emociones"], ["pain", "Puntos problemáticos"], ["opp", "Oportunidades de mejora"]],
      maps: [
        { tab: "Profesor", who: "Cliente: profesor que organiza la visita.", img: [IMG + "cjm-profesor.webp", "Customer Journey Map original del profesor"],
          stages: [
            { t: "Descubrir el servicio", act: "Tras el contacto, investiga el servicio y evalúa la oferta.", touch: ["Web y teléfono", "Campañas publicitarias"], emo: "Interés y curiosidad.", pain: "Le pueden faltar detalles o tener dudas sobre los objetivos educativos.", opp: "Tener claros los objetivos educativos que se ofrecen al profesorado." },
            { t: "Llegada al local", act: "Llega con los alumnos y organiza la entrada con el apoyo del personal.", touch: ["Recepción", "Guía del evento"], emo: "Nervios por la expectativa y por la gestión de la empresa.", pain: "SENTIMIX tiene que gestionar bien al grupo de alumnos.", opp: "Un protocolo de entrada fácil y adaptable a cualquier grupo." },
            { t: "Durante el servicio", act: "Observa, acompaña y participa en las actividades.", touch: ["Supervisión de actividades", "Guía del evento"], emo: "Satisfacción al ver a los estudiantes divertirse y aprender.", pain: "Si los estudiantes apáticos no conectan, perjudican a toda la clase y al profesor.", opp: "Actividades entretenidas, inclusivas y adaptadas a sus gustos y a la temática." },
            { t: "Fin de la experiencia", act: "Da feedback y piensa si repetir otro año o con otro curso.", touch: ["Encuesta", "Feedback al personal"], emo: "Tranquilidad por terminar sin inconvenientes y cumplir las expectativas.", pain: "Que sea una actividad olvidable o sustituible.", opp: "Material educativo complementario y un descuento para futuras excursiones." },
          ] },
        { tab: "Estudiantes", who: "Usuario final: alumnado del grupo.", img: [IMG + "cjm-estudiantes.webp", "Customer Journey Map original de los estudiantes"],
          stages: [
            { t: "Descubrir el servicio", act: "Investiga SENTIMIX en redes sociales o en la web.", touch: ["Web y redes sociales", "Profesores"], emo: "Curiosidad por saber adónde van de excursión.", pain: "Que la actividad no interese desde el principio, sobre todo al estudiante apático.", opp: "Una buena campaña de marketing para el público joven." },
            { t: "Llegada al local", act: "Escucha al personal, que explica la temática.", touch: ["Recepción", "Guía del evento"], emo: "Ganas de saber cómo será la experiencia.", pain: "SENTIMIX tiene que gestionar bien al grupo de alumnos.", opp: "Un protocolo de entrada fácil y adaptable a cualquier grupo." },
            { t: "Durante el servicio", act: "Interactúa y experimenta con las actividades sensoriales.", touch: ["Actividades sensoriales", "Guía del evento"], emo: "Asombro y diversión.", pain: "Actividades inmersivas repetidas que pueden saturar.", opp: "Actividades adaptadas a distintos niveles de interacción." },
            { t: "Fin de la experiencia", act: "Comparte la experiencia de boca en boca o en redes sociales.", touch: ["Encuesta", "Recuerdos o fotos de la visita"], emo: "Alegría y satisfacción.", pain: "Un final aburrido.", opp: "Un recuerdo que anime a repetir o a recomendarlo." },
          ] },
      ],
      takeaways: ["Para el profesor, lo crítico es entender el valor pedagógico antes de contratar.", "Para el alumnado, la comunicación inicial y la gamificación pueden despertar el interés de quien llega apático."],
    },

    senses: {
      lead: "El servicio mínimo viable es un local de cinco salas, una por sentido, recorridas en orden. El plano original organiza el espacio en torno a la recepción; selecciona un sentido o una zona del plano.",
      note: "Las fotografías son recreaciones visuales de la edición de Japón hechas para el portfolio a partir de la descripción de la memoria. No forman parte del material original del proyecto.",
      plan: { img: IMG + "plano.webp", alt: "Plano original del local con las zonas de oído, olfato, vista, tacto, gusto, recepción y almacén." },
      list: [
        { n: "Vista", kanji: "視", zone: [3.6, 46.9, 37.4, 27.3], img: IMG + "sala-vista.webp", alt: "Asientos de tren frente a una proyección de un lago y una montaña nevada.", t: "Japón desde la ventanilla de un tren",
          d: "Asientos que simulan los de un tren, orientados hacia una pared con un proyector. El vídeo recorre los paisajes y escenarios principales del país como si se vieran desde la ventanilla.",
          jp: "La memoria propone, por ejemplo, contemplar las vistas desde lo alto de la Tokyo Skytree." },
        { n: "Oído", kanji: "聴", zone: [3.6, 20.4, 37.4, 26.5], img: IMG + "sala-oido.webp", alt: "Sala en penumbra con altavoces, un instrumento de cuerda y bancos de madera.", t: "Música y paisaje sonoro",
          d: "Altavoces que reproducen música típica, sonidos ambientales o sonidos de animales propios del país.",
          jp: "En la edición de Japón, la música tradicional." },
        { n: "Olfato", kanji: "嗅", zone: [41, 20.4, 36, 17.7], img: IMG + "sala-olfato.webp", alt: "Mesa con recipientes tapados frente a un jardín de cerezos.", t: "Un aroma bajo cada tapa",
          d: "Una mesa con cajas tapadas; cada una esconde un olor del país para despertar recuerdos y emociones.",
          jp: "Para Japón, el aroma del cerezo." },
        { n: "Tacto", kanji: "触", zone: [41, 38.1, 36, 18.8], img: IMG + "sala-tacto.webp", alt: "Mesa con telas teñidas de índigo, cerámica y piezas de madera.", t: "Materiales y artesanía",
          d: "Artesanías, telas tradicionales y materiales como madera, cerámica o piedra que evocan la construcción de la región.",
          jp: "En la sala piloto descrita en la memoria se proponían telas de seda y algodón y la explicación del kimono." },
        { n: "Gusto", kanji: "味", zone: [41, 56.9, 36, 17.3], img: IMG + "sala-gusto.webp", alt: "Mesa baja de madera con bandejas de sushi y té verde bajo farolillos.", t: "Pequeñas degustaciones",
          d: "La última sala ofrece pequeñas degustaciones de productos típicos de la región.",
          jp: "En la edición de Japón, sushi y té verde." },
      ],
      gap: "La memoria no es del todo coherente con el espacio: el servicio mínimo describe cinco salas, mientras que la maqueta habla de una nave de unos 218 m² con cuatro salas equipadas con pantallas, recepción, tienda, baño, almacén y despacho.",
    },

    bmc: {
      lead: "El Canvas traslada la propuesta de valor a un modelo de negocio. Los centros educativos son a la vez segmento principal y socio clave, y la tecnología es un medio para la experiencia en grupo, no el producto.",
      blocks: [
        ["kp", "Socios clave", ["Centros de Secundaria y Bachillerato", "Proveedores de tecnología inmersiva", "Instituciones culturales que garanticen la autenticidad"]],
        ["ka", "Actividades clave", ["Mantenimiento del espacio multisensorial", "Diseño y actualización de las experiencias temáticas", "Marketing digital y en medios físicos", "Organización de eventos educativos y culturales"]],
        ["kr", "Recursos clave", ["Local multisensorial adaptable a cada temática", "Tecnología: proyecciones, sonido, aromas y gastronomía", "Equipo y guías especializados en cultura y educación"]],
        ["vp", "Propuesta de valor", ["Experiencias multisensoriales que acercan otras culturas sin salir de Madrid", "Innovación tecnológica y aprendizaje interactivo", "A diferencia de propuestas similares, se vive en grupo"]],
        ["cr", "Relación con clientes", ["Interacción educativa personalizada", "Encuestas posteriores", "Promociones para grupos", "Presencia en redes sociales"]],
        ["ch", "Canales", ["Marketing directo a centros", "Redes sociales", "Web con reservas, taquilla y teléfono", "Colaboraciones con instituciones"]],
        ["cs", "Segmentos de clientes", ["Primario: alumnado de 12 a 18 años a través de sus centros", "Secundario: familias y grupos de amigos", "A futuro: empresas interesadas en experiencias inmersivas"]],
        ["co", "Estructura de costes", ["Fijos: alquiler, salarios y mantenimiento", "Variables: materiales temáticos, promoción y marketing", "Inversión inicial: adecuación del local, tecnología y devolución de la financiación"]],
        ["rs", "Fuentes de ingresos", ["Entradas para grupos de centros educativos", "Paquetes semestrales para centros", "Público general, eventos privados y tienda de recuerdos", "Colaboraciones con patrocinadores culturales"]],
      ],
      img: [IMG + "canvas.webp", "Business Model Canvas original de SENTIMIX"],
    },

    /* ---------- Plan financiero: cifras de las tablas 1 a 5 de la memoria (euros) ---------- */
    fin: {
      lead: "El plan proyecta ingresos y gastos de 2025 a 2030. Aquí se reconstruye a partir de las tablas originales, se comprueban las sumas y se separa lo que es negocio de lo que es financiación. Son estimaciones académicas, no resultados.",
      years: [2025, 2026, 2027, 2028, 2029, 2030],
      income: [
        ["Entradas de centros educativos", [180000, 180000, 225000, 270000, 270000, 270000]],
        ["Entradas de público general", [90000, 90000, 90000, 120000, 120000, 240000]],
        ["Eventos privados", [12000, 12000, 15000, 15000, 15000, 15000]],
        ["Venta de recuerdos", [5000, 5000, 5000, 5000, 5000, 5000]],
      ],
      incomeTotal: [287000, 287000, 335000, 410000, 410000, 530000],
      /* [concepto, grupo, importes] ; grupo: op = operativo, inv = inversión inicial, tax = impuestos, fin = financiación */
      costs: [
        ["Alquiler del local", "op", "Infraestructura", [80000, 80000, 80000, 80000, 80000, 80000]],
        ["Decorados y materiales temáticos", "op", "Infraestructura", [25000, 25000, 25000, 25000, 25000, 25000]],
        ["Mantenimiento del local", "op", "Infraestructura", [5000, 5000, 3000, 3000, 3000, 3000]],
        ["Acondicionamiento del espacio temático", "inv", "Inversión inicial", [25000, 0, 0, 0, 0, 0]],
        ["Equipos de realidad virtual y proyectores", "inv", "Inversión inicial", [50000, 0, 0, 0, 0, 0]],
        ["Mantenimiento tecnológico", "op", "Infraestructura", [5000, 5000, 3000, 3000, 3000, 3000]],
        ["Educadores y guías (2)", "op", "Personal", [50000, 50000, 50000, 50000, 50000, 50000]],
        ["Técnico de tecnología (1)", "op", "Personal", [27000, 27000, 27000, 27000, 27000, 27000]],
        ["Atención al cliente y administración (2)", "op", "Personal", [50000, 50000, 50000, 50000, 50000, 50000]],
        ["Campañas digitales", "op", "Marketing", [15000, 8000, 8000, 10000, 10000, 10000]],
        ["Colaboraciones con influencers", "op", "Marketing", [12000, 8000, 8000, 10000, 10000, 10000]],
        ["Electricidad y agua", "op", "Suministros", [8000, 8000, 8000, 8000, 8000, 8000]],
        ["Impuestos (21 %)", "tax", "Impuestos", [0, 60270, 70350, 86100, 86100, 111300]],
        ["Devolución del préstamo", "fin", "Financiación", [30000, 30000, 30000, 30000, 0, 0]],
      ],
      costTotal: [382000, 356270, 362350, 382100, 352100, 377300],
      roi: [-24.87, -19.44, -7.55, 7.30, 16.44, 40.47],
      funding: 120000,
      issues: [
        ["Financiación contada como ingreso", "La tabla de ingresos iniciales suma 120.000 € de «subvenciones y préstamos» y llega a 407.000 €. Un préstamo no es un ingreso: es financiación que se devuelve. La propia proyección de 2025 a 2030 ya lo excluye y trabaja con 287.000 €."],
        ["La devolución del préstamo aparece como gasto", "Los 30.000 € anuales de 2025 a 2028 son devolución de principal (4 × 30.000 € = 120.000 €), un pago de financiación y no un gasto del negocio. Tampoco hay intereses, lo que sugiere que se trató como un préstamo sin coste."],
        ["El «impuesto del 21 %» se calcula sobre los ingresos", "Equivale al 21 % de los ingresos de cada año (por ejemplo, 0,21 × 287.000 € = 60.270 €). Mezcla IVA e impuesto sobre beneficios: el IVA se repercute en el precio y no depende de tener beneficio, y el impuesto sobre sociedades se calcula sobre el beneficio. Además, el texto dice que no se pagan impuestos por las pérdidas de 2025, pero en 2026 y 2027 se pagan aunque también hay pérdidas."],
        ["La inversión inicial se imputa entera al primer año", "Los equipos (50.000 €) y el acondicionamiento (25.000 €) son una inversión que se usa varios años. Cargarla toda en 2025 empeora ese año y mejora los siguientes. Por otro lado, el texto cuenta el alquiler entre los «costes iniciales», aunque es un gasto recurrente."],
        ["El «ROI» no es un retorno de la inversión", "Se calcula como (ingresos − gastos) ÷ gastos de cada año: 2025 da (287.000 − 382.000) ÷ 382.000 = −24,87 %. Mide el margen sobre los costes anuales, no cuánto devuelve lo invertido."],
        ["Eventos privados", "El texto habla de una sesión diaria de 25 personas a 15 €, lo que serían 375 € al día, pero estima 1.000 € al mes. Las cifras encajan con 12 eventos al año de unos 1.000 € (15 a partir de 2027), como dice el análisis del ROI."],
        ["Cobros y pagos sin calendario", "Las tablas de cobros y pagos repiten los ingresos y gastos del segundo año sin desfases temporales. No hay un plan de tesorería mes a mes."],
        ["Realidad virtual frente a la propuesta de valor", "La propuesta de valor se diferencia por no aislar al visitante detrás de unas gafas de realidad virtual, pero el presupuesto incluye «equipos de realidad virtual y proyectores»."],
      ],
      assumptions: "Hipótesis implícitas de la memoria: 25 personas por sesión, 100 % de ocupación y 20 días de apertura al mes (240 al año). Con ellas, 3 sesiones diarias para centros a 10 € dan 180.000 € y 1 sesión de público general a 15 € da 90.000 €. Todas las sumas de las tablas cuadran.",
    },

    sim: {
      lead: "Una herramienta añadida para el portfolio, no parte del plan original. Parte de las hipótesis de la memoria y permite ver qué pasa si cambian el precio, las sesiones, la ocupación o los costes.",
      cap: 25,
      vars: [
        { k: "pc", l: "Precio para centros educativos", u: "€", min: 5, max: 20, step: 0.5, base: 10 },
        { k: "pp", l: "Precio para público general", u: "€", min: 5, max: 25, step: 0.5, base: 15 },
        { k: "sc", l: "Sesiones diarias para centros", u: "", min: 1, max: 4, step: 1, base: 3 },
        { k: "sp", l: "Sesiones diarias para público general", u: "", min: 0, max: 2, step: 1, base: 1, hint: "La memoria prevé pasar a 2 sesiones de público general en 2030." },
        { k: "oc", l: "Ocupación media de las sesiones", u: "%", min: 20, max: 100, step: 5, base: 100, hint: "Aforo de 25 personas por sesión. La memoria supone siempre el 100 %." },
        { k: "dd", l: "Días de apertura al año", u: "", min: 150, max: 300, step: 10, base: 240, hint: "Deducido de la memoria: 20 días al mes." },
        { k: "cf", l: "Costes fijos anuales", u: "€", min: 150000, max: 400000, step: 2000, base: 266000, hint: "Gastos operativos de 2026: alquiler, decorados, mantenimiento, personal, marketing y suministros." },
        { k: "cv", l: "Coste variable por visitante", u: "€", min: 0, max: 6, step: 0.5, base: 0, hint: "La memoria no lo estima. Puede representar los materiales y las degustaciones." },
      ],
      extras: 17000,
      scenarios: [
        { n: "2026", v: { pc: 10, pp: 15, sc: 3, sp: 1, oc: 100, dd: 240, cf: 266000, cv: 0 }, ex: 17000 },
        { n: "2027", v: { pc: 12.5, pp: 15, sc: 3, sp: 1, oc: 100, dd: 240, cf: 262000, cv: 0 }, ex: 20000 },
        { n: "2028–2029", v: { pc: 15, pp: 20, sc: 3, sp: 1, oc: 100, dd: 240, cf: 266000, cv: 0 }, ex: 20000 },
        { n: "2030", v: { pc: 15, pp: 20, sc: 3, sp: 2, oc: 100, dd: 240, cf: 266000, cv: 0 }, ex: 20000 },
      ],
      insight: "Con los precios y costes de 2026, el resultado operativo solo es positivo por encima de una ocupación media del 92 %. La memoria supone el 100 % todos los días: cualquier sesión a medio llenar lleva el modelo a pérdidas antes incluso de contar la inversión y el préstamo. Es la hipótesis que más convendría validar.",
      method: "Visitantes = 25 × ocupación × días × (sesiones de centros + sesiones de público). Ingresos = visitantes de cada tipo × su precio + eventos privados y recuerdos (17.000 € en el escenario base y 20.000 € desde 2027, según la memoria). Resultado operativo = ingresos − costes fijos − coste variable × visitantes. No incluye la inversión inicial, la devolución del préstamo ni impuestos. El punto de equilibrio es la ocupación media con la que el resultado operativo es cero manteniendo las sesiones y los precios elegidos.",
      note: "Simulador desarrollado para el portfolio. Los escenarios reproducen los precios, sesiones y costes que la memoria prevé para cada año; no se añaden escenarios optimistas ni pesimistas sin una base en el documento.",
    },

    blueprint: {
      phases: ["Pre-servicio", "Durante el servicio", "Post-servicio"],
      rows: [
        ["Evidencias físicas", ["Redes sociales y web; testimonios y recomendaciones; reserva en línea y correo de confirmación", "Sala de bienvenida, guías y vídeos de introducción, dispositivos, pantallas y proyecciones sonoras, juegos en pantalla y espacio de integración en grupo", "Fotos de recuerdo, comentarios y encuestas de satisfacción"]],
        ["Acciones del cliente", ["Mira redes y web, compara actividades, pide información, coordina con el centro y confirma la reserva", "Entra y sigue las indicaciones, atiende la introducción, explora las salas, juega por equipos y comenta sus dudas al final", "Hace fotos, valora la actividad, sugiere mejoras, completa encuestas y escribe reseñas"]],
        ["Frontstage", ["Campañas en redes; soporte que responde y ofrece demostraciones virtuales; reservas con confirmación automática", "Recepción con las normas del espacio; el guía presenta la dinámica, ayuda con los dispositivos, explica los juegos y supervisa; despedida", "El guía agradece la visita e invita a compartirla; atención al cliente envía encuestas y pide reseñas"]],
        ["Backstage", ["Contenido para redes, material de apoyo y respuestas frecuentes, gestión de disponibilidad y recursos", "Configuración de la tecnología y los sensores, monitorización del sistema, supervisión de dispositivos y materiales sensoriales", "Análisis de encuestas y reseñas para la mejora continua"]],
        ["Procesos de soporte", ["Marketing y diseño, base de datos de información y FAQ, CRM de reservas y clientes", "Soporte técnico, formación de guías en interacción educativa, mantenimiento de dispositivos y diseño de actividades sensoriales", "Recopilación de feedback y fotos para redes; integración del feedback en un sistema de análisis"]],
      ],
      text: "Un único blueprint para profesorado y alumnado, porque viven el servicio juntos: el profesor se encarga del pre-servicio, los dos participan durante la visita y ambos dan feedback al final.",
      img: [IMG + "blueprint.webp", "Service Blueprint original de SENTIMIX"],
    },
    team: {
      lead: "Dos entregables colectivos que desarrollaron otras integrantes del equipo: el Service Blueprint, que ordena lo que ocurre delante y detrás del servicio, y el prototipo, una representación conceptual de las instalaciones y de la experiencia.",
    },
    prototype: {
      imgs: [[IMG + "plano.webp", "Plano original del local por zonas"], [IMG + "maqueta-2d.webp", "Maqueta 2D original vista desde arriba"], [IMG + "maqueta-3d.webp", "Maqueta 3D original del local"]],
      eval: "Para evaluarlo, el equipo enseñó la maqueta 2D, con vista 3D, a varias personas (método de interacción constructiva). La memoria recoge siete comentarios sin indicar el perfil ni el número de participantes: gustan la idea, su valor para estudiantes y la distribución de las salas, y aparecen dos objeciones, el precio («demasiado caro para lo que ofrece») y que un viaje se vive mejor en persona que a través de pantallas.",
    },
    video: {
      id: "H6wP5QQO0a8",
      poster: IMG + "maqueta-3d.webp",
      text: "El equipo desarrolló una representación conceptual de las instalaciones y de la experiencia multisensorial: un plano, maquetas 2D y 3D, un vídeo con la perspectiva del visitante y una web en Canva con entradas y precios. Sirven para comunicar la idea; no es una instalación construida ni un espacio en funcionamiento.",
    },

    close: {
      lead: "SENTIMIX es una propuesta académica, no un negocio en marcha. Lo que deja es un método: pasar de una idea a un servicio estructurado, con sus usuarios, su propuesta de valor, su modelo de negocio y sus números.",
      skills: [
        ["Entender perfiles distintos", "Necesidades de profesorado y alumnado, trabajadas con personas conceptuales."],
        ["Separar cliente y usuario", "Diseñar para quien contrata y para quien vive la experiencia a la vez."],
        ["Diseñar centrado en las personas", "Recorridos, emociones y puntos de dolor antes que soluciones."],
        ["Priorizar con criterio", "Ordenar propuestas por valor y facilidad en lugar de hacerlo todo a la vez."],
        ["Conectar servicio y negocio", "Llevar la propuesta de valor al Business Model Canvas."],
        ["Estudiar la viabilidad", "Ingresos, costes, inversión y financiación a seis años."],
        ["Coordinar un equipo", "Repartir tareas y unificar la documentación de seis personas."],
        ["De idea a propuesta", "Transformar un concepto inicial en un servicio estructurado."],
      ],
      limits: [
        "Las necesidades de partida son hipótesis: no se validaron con centros educativos reales.",
        "Las personas son perfiles conceptuales y las puntuaciones de la matriz reflejan el criterio del equipo.",
        "No consta que la observación en la sala piloto se realizara, y la evaluación del prototipo se basa en siete comentarios informales.",
        "El plan financiero mezcla financiación, impuestos e inversión con los gastos del negocio y supone siempre aforo completo.",
      ],
      next: [
        "Entrevistas con profesorado y equipos directivos para contrastar las necesidades, el valor pedagógico y el precio de 10 € por alumno.",
        "Una prueba de una sala con un grupo real para observar si el aprendizaje en grupo funciona y cómo responde el estudiante apático.",
        "Rehacer el plan con presupuestos reales de local y personal, ocupación por debajo del 100 %, amortización de la inversión y un plan de tesorería.",
      ],
    },
  };
})();
