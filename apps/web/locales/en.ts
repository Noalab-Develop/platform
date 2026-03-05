export const en = {
  meta: {
    title: "Noalab | CTO as a Service – Engineering, Security, Integrations",
    description:
      "CTO as a Service to accelerate your technology with software engineering, architecture, integrations, and information security.",
  },
  brand: {
    tagline: "CTO as a Service",
  },
  nav: {
    services: "Services",
    benefits: "Benefits",
    projects: "Projects",
    contact: "Contact",
    cta: "Get in touch",
  },
  hero: {
    title: "Technical leadership for critical technology decisions",
    subtitle:
      "Strategic support to accelerate your business, reduce risks, and drive results.",
  },
  pillars: [
    {
      label: "Senior technical expertise",
      detail:
        "Leadership with real experience in scalable products and high-performance engineering teams.",
    },
    {
      label: "On-demand flexibility",
      detail:
        "Available when you need it, with no hiring overhead or employment obligations.",
    },
    {
      label: "Result-driven strategy",
      detail:
        "Technical decisions aligned directly with your company's growth and business goals.",
    },
  ],
  services: {
    heading: "How I work",
    description:
      "I act as an external CTO, embedding into your team to make critical technical decisions with speed and precision.",
    items: [
      {
        title: "Software Engineering",
        description:
          "Defining standards, reviewing architecture, and providing technical direction for product teams that need to evolve with quality and velocity.",
      },
      {
        title: "Software Architecture",
        description:
          "Scalable, resilient, and low-cost systems — designed from the ground up to support growth without rewrites.",
      },
      {
        title: "Integrations",
        description:
          "Reliable connections between APIs, webhooks, queues, and data pipelines with security, traceability, and fault tolerance.",
      },
      {
        title: "Information Security",
        description:
          "Authentication, authorization, encryption, and compliance — protection applied at the right layer, not as an afterthought.",
      },
    ],
  },
  benefits: {
    tag: "Why Noalab",
    heading: "Technical leadership that drives results",
    intro:
      "I combine strategic vision with technical execution, delivering clarity where teams need it most: architecture, security, and product velocity.",
    items: [
      "Technical leadership without the cost of a full-time CTO",
      "Reduction of technical debt and rework",
      "Architecture built for scale",
      "Security applied from the conception of the product",
      "Faster and more assertive technical decision-making",
      "Vendor-independent strategic vision",
    ],
  },
  cta: {
    tag: "Let's talk",
    heading: "Ready to structure your technology?",
    description:
      "Start with a free technical assessment. I identify the main risks and opportunities in your product.",
    button: "Request a free assessment",
    trust: "Response within 24h · No commitment",
    emailSubject: "Technical%20Assessment%20-%20Noalab",
    emailBody:
      "Hello%20Noalab,%0A%0AI%20would%20like%20to%20request%20a%20technical%20assessment%20for%20my%20project.%0A%0ACompany:%0AProduct%20type:%20(SaaS,%20API,%20Marketplace,%20etc)%0AMain%20current%20challenges:%0A%0ALooking%20forward%20to%20hearing%20from%20you.%0A%0AThank%20you!",
  },
  projects: {
    tag: "Featured Projects",
    heading: "Work that speaks for itself",
    description:
      "A selection of complex technical projects where I acted as architect and developer, across different industries and contexts.",
    items: [
      {
        title: "Data Collection Pipeline and AI-Powered Insights",
        role: "Architect & Developer",
        description:
          "Distributed pipeline for large-scale market data collection, batch processing, and insight generation via LLM to support strategic decision-making.",
        stack: ["Apache Airflow", "Amazon SQS", "Amazon EKS", "Amazon S3", "Amazon Bedrock", "Python", "Go"],
        highlights: [
          "Airflow orchestration with Go pods on EKS, provisioned and terminated per batch",
          "High-volume collection with concurrency control and per-company isolation",
          "Intelligent data summarization before LLM submission, significantly reducing token costs",
          "Delivery of contextualized insights to support client strategic decisions",
        ],
      },
      {
        title: "Commercial Process Automation with RPA and Salesforce",
        role: "Architect & Developer",
        description:
          "Integration of the commercial process into Salesforce during a telecom company merger, using RPA to operate legacy systems without rewriting them, in full compliance with security policies.",
        stack: ["RPA", "IBM Automation", "Salesforce", "OCR", "Single Sign-On", "Password Vault"],
        highlights: [
          "Transparent remote execution on call center agent machines",
          "RPA consuming legacy system data and feeding Salesforce automatically",
          "Credentials stored in a password vault with controlled, auditable access",
          "Project fully validated and approved by the information security team",
        ],
      },
      {
        title: "Consortium Acquisition Process Digitization via OCR",
        role: "Architect & Developer",
        description:
          "Document collection and digitization solution for the consortium acquisition process, completely eliminating the need for physical document submission by mail.",
        stack: ["Node.js", "Python", "OCR"],
        highlights: [
          "Digital document collection with automatic data extraction via OCR",
          "Complete elimination of physical document mailing",
          "Full digitization of the acquisition flow, making it faster and more accessible to the end customer",
        ],
      },
      {
        title: "Intelligent Audit Data Extraction — Agribusiness",
        role: "Architect & Developer",
        description:
          "Extraction and consolidation algorithm for audit data from unstructured files, applied to the soy collection process, with automated generation of comprehensive audit reports.",
        stack: ["Node.js", "Python"],
        highlights: [
          "Processing of unstructured files from multiple formats and sources",
          "Automatic consolidation of extracted data into standardized audit reports",
          "Significant reduction of manual analysis and data compilation work",
        ],
      },
      {
        title: "Information Security Program — Governance, Compliance, and Technical Controls",
        role: "Security Architect",
        description:
          "End-to-end information security program design: corporate policy development aligned with ISO 27001, technical controls implementation covering the OWASP Top 10, and cloud security posture management through AWS Security Hub.",
        stack: ["ISO 27001", "OWASP Top 10", "AWS Security Hub", "LGPD/GDPR"],
        highlights: [
          "Developed the full corporate security policy framework: ISP, access control, incident management, and business continuity policies",
          "ISO 27001 control mapping and risk treatment plan (RTP) definition by domain, with impact-and-likelihood-based prioritization",
          "Implemented technical controls for all OWASP Top 10 vulnerabilities, including authentication hardening, injection prevention, CSRF protection, and sensitive data exposure mitigation",
          "Activated and configured AWS Security Hub with custom compliance rules and baseline deviation alerts across cloud infrastructure",
          "Defined a vulnerability management process with periodic scanning cycles, CVSSv3-based prioritization, and remediation SLAs by severity",
        ],
      },
      {
        title: "Automotive Production Line Control and Supervision System",
        role: "Architect & Developer",
        description:
          "Real-time monitoring and control system for truck and bus production lines at a major manufacturer, with automatic line stoppage upon operational non-conformity detection.",
        stack: [".NET", "ASP.NET Web API", "TCP/Sockets", "MQ", "SQL Server", "C++", "OpenProtocol", "RFID", "PLC"],
        highlights: [
          "Integration with PLCs, RFID antennas, and operational robots on the production line",
          "Development of C++ drivers for communication with torque tools and engine block recorders",
          "Implementation of the proprietary OpenProtocol for line-specific machines",
          "Visual interface for operators and team leaders to track operations in real time",
          "Automatic line stoppage when out-of-conformity operation is detected, ensuring full traceability",
        ],
      },
    ],
  },
  footer: {
    rights: "All rights reserved.",
  },
  imageAlt: {
    benefits: "Strategic technical decisions",
  },
};
