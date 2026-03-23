import type { LocaleContent } from "./schema";

export const enContent: LocaleContent = {
  locale: "en",
  metaTitle: "Matias Almeida | QA Tester",
  nav: {
    home: "Home",
    about: "About",
    approach: "QA Approach",
    services: "Services",
    projects: "Projects",
    ai: "AI in QA",
    skills: "Skills",
    contact: "Contact",
    downloadCv: "Download Resume"
  },
  hero: {
    name: "Matias Almeida",
    role: "Semi Senior QA Tester",
    headline: "Real risks. Real testing.",
    subheadline: "QA focused on functional and non-functional testing.",
    supportText:
      "3 years identifying real failures in digital products. Clear analysis, solid documentation, and strategic AI usage.",
    badges: ["Functional Testing", "API Testing", "Business Awareness", "AI-assisted QA"],
    primaryCta: "View Projects",
    secondaryCta: "Download Resume"
  },
  about: {
    title: "About me",
    body:
      "I work from an analytical mindset to understand how systems behave, where they can fail, and the real business impact of each error.\n\nI do not limit myself to test execution. I focus on detecting risks, inconsistencies, and weak points before they scale into real problems.\n\nMy goal is quality with intention: thoughtful coverage, clear evidence, and effective communication with the team.\n\nI use AI as a tool to accelerate analysis, structure testing, and improve deliverable quality without losing QA judgment."
  },
  approach: {
    title: "My QA approach",
    bullets: [
      "I start by understanding business flow and module criticality.",
      "I design intentional coverage for positive, negative, and edge scenarios.",
      "I execute functional and exploratory testing beyond the happy path.",
      "I document traceability, evidence, and findings in actionable formats.",
      "I prioritize risks by user, operational, and business impact."
    ]
  },
  services: {
    title: "Services",
    intro: "QA services focused on preventing functional risks and improving product quality.",
    items: [
      { title: "Manual functional testing", description: "Coverage for flows, validations, and business rules." },
      { title: "Exploratory testing", description: "Structured discovery of unexpected behavior." },
      { title: "Test case design", description: "Clear, measurable, and traceable test scenarios." },
      { title: "Bug reporting and documentation", description: "Defects with severity, steps, and reproducible evidence." },
      { title: "API testing", description: "Endpoint validation using Swagger, Postman, and Insomnia." },
      { title: "Business flow review", description: "Detection of functional gaps and critical validations." },
      { title: "AI for faster analysis", description: "Efficient support for test structuring and documentation." },
      { title: "Functional product audits", description: "Assessment of implemented products and active risks." }
    ]
  },
  projects: {
    title: "Featured projects",
    intro: "Two real cases that show strategy, execution, and documentation quality.",
    viewCase: "View case study"
  },
  caseSectionTitle: "Case studies",
  caseLabels: {
    objective: "Objective",
    whatItShows: "What It Shows",
    scope: "Scope",
    strategy: "Strategy",
    findings: "Findings"
  },
  ai: {
    title: "AI applied to QA",
    body:
      "I use AI as a QA work accelerator: it helps me assess risks, structure test cases, improve report quality, and move faster without losing professional judgment.",
    statement:
      "AI does not replace QA judgment. I use it to think better and deliver with more clarity: prioritize scenarios, strengthen coverage, and communicate findings that are actionable for business and engineering."
  },
  skills: {
    title: "Skills and tools",
    groups: [
      { title: "Core QA", items: ["Manual QA", "Functional testing", "Exploratory testing", "API testing"] },
      { title: "Analysis", items: ["Documentation", "Critical analysis", "Business awareness", "Bug reporting"] },
      { title: "Tools", items: ["Azure DevOps", "Swagger", "Postman", "Insomnia", "DevTools", "GitHub"] },
      { title: "Growth", items: ["Playwright (learning)", "AI applied to QA work"] }
    ]
  },
  roadmap: {
    title: "Coming soon",
    text: "Playwright automation: progressive adoption of automated coverage without overclaiming current experience."
  },
  feedback: {
    title: "Professional feedback",
    text:
      "In recent processes, I was recognized for my analytical approach, strong attention to detail in identifying needs, and ability to detect system weak points."
  },
  contact: {
    title: "Contact",
    text: "If you are looking for a QA profile with business awareness, analytical thinking, and solid documentation, let us connect.",
    ctas: ["Let us talk software quality", "View Projects", "Download Resume", "Contact Me"]
  },
  metrics: {
    title: "QA metrics",
    labels: {
      totalCases: "Executed cases",
      tested: "Tested cases",
      failed: "Failed cases",
      notRun: "Not run",
      passRate: "Pass rate",
      bugs: "Reported bugs",
      evidence: "Evidence items",
      modules: "Covered modules",
      endpoints: "Validated endpoints"
    }
  },
  common: {
    viewDeliverables: "View deliverables",
    viewEvidence: "View evidence",
    placeholders: {
      linkedin: "LinkedIn pending",
      github: "GitHub pending",
      email: "Email pending",
      whatsapp: "WhatsApp pending",
      cv: "Resume pending"
    }
  },
  caseStudies: [
    {
      slug: "demoblaze",
      title: "DemoBlaze",
      type: "web",
      impactLine: "Full functional coverage across critical e-commerce flows.",
      coverImage: "/demoblaze-mockup.svg",
      liveUrl: "https://www.demoblaze.com/",
      repoUrl: "https://github.com/matioxz/Demoblaze-QA",
      summary:
        "Functional and exploratory testing on Home, Contact, About Us, Cart, Checkout, Sign Up, and Login, including console/network review in DevTools.",
      objective: "Detect behavior, validation, and navigation failures with functional and business impact.",
      scope: [
        "Coverage of key e-commerce modules.",
        "Valid, invalid, and error-path scenarios.",
        "Network and Console review for technical observations."
      ],
      strategy: [
        "Risk-oriented test plan.",
        "Test cases with traceability and controlled input data.",
        "Bug records with severity and impact.",
        "Evidence based on expected vs actual outcomes."
      ],
      keyFindings: [
        "Inconsistencies in form validations.",
        "Navigation behavior not aligned with expected flow.",
        "Console errors under invalid scenarios."
      ],
      whatItShows:
        "It demonstrates my ability to structure tests, prioritize risks, and document findings for both business and engineering audiences.",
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
        { label: "Test plan", href: "#" },
        { label: "Test cases", href: "#" },
        { label: "Bug report", href: "#" },
        { label: "Evidence", href: "#" }
      ]
    },
    {
      slug: "pokeapi",
      title: "PokeAPI",
      type: "api",
      impactLine: "Contract validation and data consistency checks across endpoints.",
      coverImage: "/pokeapi-mockup.svg",
      liveUrl: "https://pokeapi.co/",
      repoUrl: "https://github.com/matioxz/POKEAPI-QA",
      summary:
        "API testing on pokemon, pokemon-species, type, and ability, focused on consistency, pagination, and negative validations.",
      objective: "Validate endpoint behavior, JSON structure, and error handling for invalid inputs.",
      scope: [
        "Pagination navigation using limit and offset.",
        "Verification by name and ID.",
        "Consistency checks across related endpoints.",
        "Negative validations and status codes."
      ],
      strategy: [
        "Endpoint selection based on functional coverage.",
        "Positive and negative cases by resource.",
        "Schema and critical field validation.",
        "Repeatable execution in API testing tooling."
      ],
      keyFindings: [
        "Expected consistency in relations between key resources.",
        "Stable error responses for invalid requests.",
        "Coherent JSON structure for integration consumption."
      ],
      whatItShows:
        "It demonstrates QA thinking focused on data integrity, contract coverage, and API robustness.",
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
        { label: "API test plan", href: "#" },
        { label: "Postman collection", href: "#" },
        { label: "Cases and evidence", href: "#" },
        { label: "Findings", href: "#" }
      ]
    }
  ]
};


