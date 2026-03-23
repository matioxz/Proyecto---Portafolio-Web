import type { LocaleContent } from "./schema";

export const esContent: LocaleContent = {
  locale: "es",
  metaTitle: "Matias Almeida | QA Tester",
  nav: {
    home: "Inicio",
    about: "Sobre mi",
    approach: "Enfoque QA",
    services: "Servicios",
    projects: "Proyectos",
    ai: "IA en QA",
    skills: "Skills",
    contact: "Contacto",
    downloadCv: "Descargar CV"
  },
  hero: {
    name: "Matias Almeida",
    role: "QA Tester Semi Senior",
    headline: "Riesgos reales. Testing real.",
    subheadline: "QA enfocado en testing funcional y no funcional.",
    supportText:
      "3 años detectando fallas reales en productos digitales. Análisis claro, documentación sólida y uso estratégico de IA.",
    badges: ["Testing Funcional", "API Testing", "Criterio de Negocio", "IA aplicada a QA"],
    primaryCta: "Ver proyectos",
    secondaryCta: "Descargar CV"
  },
  about: {
    title: "Sobre mi",
    body:
      "Trabajo desde un enfoque analitico para entender como se comporta un sistema, donde puede fallar y que impacto real tiene cada error en el negocio.\n\nNo me limito a ejecutar pruebas. Busco detectar riesgos, inconsistencias y puntos debiles antes de que escalen a problemas reales.\n\nMi objetivo es producir calidad con intencion: cobertura bien pensada, evidencia clara y comunicacion efectiva con el equipo.\n\nUtilizo IA como herramienta para acelerar el analisis, estructurar el testing y mejorar la calidad de los entregables sin perder criterio."
  },
  approach: {
    title: "Mi enfoque como QA",
    bullets: [
      "Entiendo primero el flujo de negocio y la criticidad de cada modulo.",
      "Defino cobertura con intencion para escenarios positivos, negativos y bordes.",
      "Ejecuto testing funcional y exploratorio mas alla del happy path.",
      "Documento trazabilidad, evidencia y hallazgos en formato accionable.",
      "Priorizo riesgos por impacto en usuario, operacion y negocio."
    ]
  },
  services: {
    title: "Servicios",
    intro: "Servicios QA orientados a prevenir riesgos funcionales y mejorar la calidad del producto.",
    items: [
      { title: "Testing funcional manual", description: "Cobertura por flujo, validaciones y reglas de negocio." },
      { title: "Testing exploratorio", description: "Busqueda estructurada de comportamientos no previstos." },
      { title: "Diseno de casos de prueba", description: "Casos claros, medibles y trazables a requerimientos." },
      { title: "Reporte y documentacion de bugs", description: "Defectos con severidad, pasos y evidencia reproducible." },
      { title: "API testing", description: "Validacion de endpoints con Swagger, Postman e Insomnia." },
      { title: "Revision de flujos de negocio", description: "Deteccion de brechas funcionales y validaciones criticas." },
      { title: "IA para acelerar analisis", description: "Estructuracion de testing y documentacion mas eficiente." },
      { title: "Auditoria funcional", description: "Evaluacion de productos implementados y riesgos activos." }
    ]
  },
  projects: {
    title: "Proyectos destacados",
    intro: "Dos casos reales que muestran estrategia, ejecucion y calidad documental.",
    viewCase: "Ver case study"
  },
  caseSectionTitle: "Case studies",
  caseLabels: {
    objective: "Objetivo",
    whatItShows: "Que demuestra",
    scope: "Alcance",
    strategy: "Estrategia",
    findings: "Hallazgos"
  },
  ai: {
    title: "IA aplicada a QA",
    body:
      "Uso IA como acelerador de trabajo QA: me ayuda a analizar riesgos, estructurar casos, elevar la calidad de reportes y ganar velocidad sin perder criterio profesional.",
    statement:
      "La IA no reemplaza el criterio QA. La uso para pensar mejor y entregar con mas claridad: priorizar escenarios, reforzar cobertura y comunicar hallazgos accionables para negocio y desarrollo."
  },
  skills: {
    title: "Skills y tools",
    groups: [
      { title: "Core QA", items: ["QA manual", "Testing funcional", "Exploratory testing", "API testing"] },
      { title: "Analisis", items: ["Documentacion", "Analisis critico", "Criterio de negocio", "Bug reporting"] },
      { title: "Herramientas", items: ["Azure DevOps", "Swagger", "Postman", "Insomnia", "DevTools", "GitHub"] },
      { title: "Evolucion", items: ["Playwright (en aprendizaje)", "IA aplicada al trabajo QA"] }
    ]
  },
  roadmap: {
    title: "Proximamente",
    text: "Automatizacion con Playwright: incorporacion progresiva de cobertura automatizada, sin sobredimensionar experiencia actual."
  },
  feedback: {
    title: "Feedback profesional",
    text:
      "En procesos recientes fui destacado por mi enfoque analitico, el nivel de detalle en la deteccion de necesidades y la identificacion de puntos debiles del sistema."
  },
  contact: {
    title: "Contacto",
    text: "Si buscas un QA con criterio de negocio, enfoque analitico y documentacion solida, conversemos.",
    ctas: ["Hablemos sobre calidad de software", "Ver proyectos", "Descargar CV", "Contactarme"]
  },
  metrics: {
    title: "Metricas QA",
    labels: {
      totalCases: "Casos ejecutados",
      tested: "Casos testeados",
      failed: "Casos fallidos",
      notRun: "No corridos",
      passRate: "Tasa de aprobacion",
      bugs: "Bugs reportados",
      evidence: "Evidencias",
      modules: "Modulos cubiertos",
      endpoints: "Endpoints validados"
    }
  },
  common: {
    viewDeliverables: "Ver entregables",
    viewEvidence: "Ver evidencias",
    placeholders: {
      linkedin: "LinkedIn pendiente",
      github: "GitHub pendiente",
      email: "Email pendiente",
      whatsapp: "WhatsApp pendiente",
      cv: "CV pendiente"
    }
  },
  caseStudies: [
    {
      slug: "demoblaze",
      title: "DemoBlaze",
      type: "web",
      impactLine: "Cobertura funcional completa sobre flujo e-commerce critico.",
      coverImage: "/demoblaze-mockup.svg",
      liveUrl: "https://www.demoblaze.com/",
      repoUrl: "https://github.com/matioxz/Demoblaze-QA",
      summary:
        "Testing funcional y exploratorio sobre Home, Contact, About Us, Cart, Checkout, Sign Up y Login, incluyendo revision de console/network con DevTools.",
      objective: "Detectar fallas de comportamiento, validaciones y navegacion con impacto funcional y de negocio.",
      scope: [
        "Cobertura de modulos clave de e-commerce.",
        "Escenarios validos, invalidos y rutas de error.",
        "Revision de eventos en Network y Console para observaciones tecnicas."
      ],
      strategy: [
        "Plan de pruebas orientado por riesgo.",
        "Casos de prueba con trazabilidad y datos de entrada controlados.",
        "Registro de bugs con severidad e impacto.",
        "Evidencia por captura y resultado esperado vs obtenido."
      ],
      keyFindings: [
        "Inconsistencias en validaciones de formularios.",
        "Comportamientos de navegacion no alineados al flujo esperado.",
        "Errores visibles en consola bajo escenarios invalidos."
      ],
      whatItShows:
        "Demuestra capacidad para estructurar pruebas, priorizar riesgo y documentar hallazgos de forma util para negocio y desarrollo.",
      tools: ["DevTools", "Azure DevOps", "Excel", "PDF"],
      metrics: {
        testCasesTotal: 42,
        testCasesPassed: 34,
        testCasesFailed: 8,
        bugsTotal: 11,
        bugsBySeverity: { critical: 1, high: 3, medium: 5, low: 2 },
        modulesCovered: 7,
        evidenceCount: 29
      },
      deliverables: [
        { label: "Plan de pruebas", href: "#" },
        { label: "Casos de prueba", href: "#" },
        { label: "Reporte de bugs", href: "#" },
        { label: "Evidencias", href: "#" }
      ]
    },
    {
      slug: "pokeapi",
      title: "PokeAPI",
      type: "api",
      impactLine: "Validacion de contratos y consistencia de datos entre endpoints.",
      coverImage: "/pokeapi-mockup.svg",
      liveUrl: "https://pokeapi.co/",
      repoUrl: "https://github.com/matioxz/POKEAPI-QA",
      summary:
        "API testing sobre pokemon, pokemon-species, type y ability, con foco en consistencia, paginacion y validaciones negativas.",
      objective: "Validar comportamiento de endpoints, estructura JSON y manejo de errores frente a entradas invalidas.",
      scope: [
        "Navegacion por paginacion usando limit y offset.",
        "Verificacion por nombre e ID.",
        "Consistencia entre endpoints relacionados.",
        "Validaciones negativas y codigos de estado."
      ],
      strategy: [
        "Seleccion de endpoints por cobertura funcional.",
        "Casos positivos y negativos por recurso.",
        "Validacion de schema y campos criticos.",
        "Ejecucion repetible en herramienta de API testing."
      ],
      keyFindings: [
        "Consistencia esperada en relaciones entre recursos principales.",
        "Respuestas de error estables para requests invalidos.",
        "Estructura JSON coherente para consumo en integraciones."
      ],
      whatItShows:
        "Demuestra pensamiento QA orientado a integridad de datos, cobertura de contratos y robustez de APIs.",
      tools: ["Postman", "Swagger", "Insomnia", "JSON"],
      metrics: {
        testCasesTotal: 38,
        testCasesPassed: 36,
        testCasesFailed: 2,
        bugsTotal: 4,
        bugsBySeverity: { critical: 0, high: 1, medium: 2, low: 1 },
        endpointsTested: 4,
        evidenceCount: 22
      },
      deliverables: [
        { label: "Plan de pruebas API", href: "#" },
        { label: "Coleccion Postman", href: "#" },
        { label: "Casos y evidencias", href: "#" },
        { label: "Hallazgos", href: "#" }
      ]
    }
  ]
};


