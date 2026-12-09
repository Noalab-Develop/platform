import type { Dictionary } from "./index";

export const en: Dictionary = {
  meta: {
    title: "José Henrique de Sousa Albano — Senior Software Engineer | AI and Security",
    description:
      "José Henrique de Sousa Albano, Senior Software Engineer based in Florianópolis, Brazil: secure AI systems (LLMs, RAG, AI agents and guardrails), Python, Go, AWS and information security. Detailed projects and current studies.",
  },
  site: {
    brand: "Noalab",
    author: "José Henrique de Sousa Albano",
    tagline: "Senior Software Engineer | Building Secure AI Systems: LLMs, RAG, AI Agents & Guardrails | Python, Go | AWS | Information Security",
    intro:
      "A journal of the projects I've built and what I'm studying: the problem, how I solved it, the technologies and what I learned.",
    nav: { projects: "Projects", studies: "Studies", vulns: "Vulnerabilities", about: "About" },
    installApp: "Install app",
    labs: { title: "Noalab Labs", intro: "Projects I built to practice what I am studying. The code is on my GitHub, and all of them go through the same security pipeline and the dev → homolog → main flow.", code: "Code on GitHub", forStudy: "Lab for this study" },
    sections: {
      studies: "Studying now",
      projects: "Projects",
      tags: "Topics",
      links: "Links",
      about: "About",
      other: "Undated",
    },
    count: { one: "project", many: "projects" },
    studiesEmpty: "Coming soon: notes on what I'm studying.",
    aboutShort:
      "I'm José Henrique, a software engineer with 13+ years of experience in distributed systems, applied AI and information security. Noalab is my consultancy.",
    about: [
      "I'm José Henrique de Sousa Albano, a Senior Software Engineer with 13+ years of experience. I started with mission-critical industrial systems at T-Systems, worked in consulting at Deloitte, Grant Thornton and EY, and at Harmo grew from Back End Developer to Principal Engineer, leading the architecture of a generative-AI SaaS platform. From June to December 2026 I was a Python Developer at Zallpy Digital, working as a Platform Engineer on multi-cloud cost optimization. I'm now available for new opportunities.",
      "I work mostly on backend and distributed systems in Python, Go and Node.js, applied AI with LLMs, RAG and agents, and security by design. I hold a technologist degree in Information Security.",
      "Noalab is my consultancy. Through it I work on architecture, integrations, security and AI for companies that need technical leadership without hiring a full-time CTO.",
      "This site is my engineering journal: the projects I've worked on, how they were built and what I'm studying now.",
    ],
    facts: [
      { label: "Location", value: "Florianópolis, Brazil" },
      { label: "Focus", value: "Software engineer · backend, applied AI and security" },
      { label: "Education", value: "Technologist degree in Information Security (FATEC)" },
      { label: "Languages", value: "Portuguese (native) · English (advanced) · French (B1) · Spanish (A2)" },
    ],
    timelineTitle: "Career",
    timeline: [
      { period: "Jan 2023 – present", place: "Noalab", role: "Founder", detail: "My software engineering consultancy, through which I work as a contractor, from understanding the business problem to the solution in production. I bring experience in mission-critical industrial systems, process consulting and digital transformation, business process automation, financial services and regulated platforms, audit and data processing, SaaS products with generative AI, platform engineering and cloud cost optimization, information security and compliance, and technical leadership of teams, in sectors such as manufacturing, telecom, finance and agribusiness. It is also where I publish the Labs: open projects where I practice what I am studying, with tests, evals and the same security pipeline as a production environment." },
      { period: "Jun 2026 – Dec 2026", place: "Zallpy Digital", role: "Python Developer", detail: "Python services that integrate with AWS, Azure and GCP APIs to collect resource and cost data, flag idle resources and guide rightsizing decisions. Allocated to a global software company, in distributed squads working in English." },
      { period: "Jan 2023 – Jun 2026", place: "Harmo", role: "Back End Developer (2023–2024) → Principal Engineer (2025–2026)", detail: "Architecture and engineering of a generative-AI Feedback Intelligence SaaS platform: Airflow pipelines, Go microservices on Kubernetes, Node.js/TypeScript integrations, agents on Amazon Bedrock (Claude), RAG with pgvector, and leading a team of 6 developers." },
      { period: "Dec 2021 – Oct 2022", place: "EY", role: "Senior Consultant, FAAS Technology → TI Manager", detail: "Technology in financial services: reconciliation for banks and regulated platforms." },
      { period: "Feb 2020 – Nov 2021", place: "Grant Thornton", role: "Senior Technology Consultant", detail: "Process mapping, architecture definition, portals and business solutions, data extraction, and managing a web and API development team." },
      { period: "Sep 2018 – Feb 2020", place: "Deloitte", role: "Business Analyst → Technology and Digital Transformation Consultant", detail: "Business process automation, integration between legacy systems, proofs of concept and technical proposals." },
      { period: "Nov 2013 – Sep 2018", place: "T-Systems do Brasil", role: "Intern → System Analyst", detail: "Mission-critical .NET systems for industrial automation, with PLC integration and TCP/IP and serial communication drivers." },
    ],
    tagTitle: "Topic",
    contact: "Contact",
    rights: "All rights reserved.",
  },
  project: {
    role: "Role",
    period: "Period",
    problem: "Problem",
    solution: "Solution",
    tech: "Technologies",
    implementation: "Implementation",
    results: "Results",
    back: "Back",
  },
  projects: [
      {
        slug: "galeria-moderacao-nextjs",
        period: "2026",
        year: 2026,
        tags: [
          "nextjs",
          "typescript",
          "security",
          "vercel",
        ],
        title: "Photo gallery with upload and moderation in Next.js",
        role: "Developer",
        description: "Evolution and fixes for a photo gallery web app with media upload, an admin panel and a moderation flow, deployed on Vercel with Vercel Blob.",
        problem: "The production build failed due to typing errors and incompatibilities with the upload SDK, and every uploaded file went straight to the public gallery, with no moderation.",
        solution: "I fixed the build and the Vercel Blob integration and created a moderation flow: new files go to a pending area and only appear in the gallery after approval in the admin panel.",
        results: [
          "Stable production build on Vercel.",
          "No media reaches the public gallery without approval.",
          "Blob secrets kept on the server only.",
          "Next security step identified: a hard-to-guess public URL is not privacy, so strict protection requires a private Blob behind an authenticated route.",
        ],
        implementation: [
          "Diagnosed and fixed the typing errors that broke the production build, validating with type checking (tsc).",
          "Adjusted the Vercel Blob integration to fetch metadata with the head function instead of relying on properties missing from the list response.",
          "Fixed version incompatibilities and the callbacks required by the upload SDK.",
          "Built the moderation flow: uploads go to a pending area, the public gallery lists only approved files, and the admin panel can approve, publish or delete.",
          "Protected the public path against direct publication via upload and preserved existing media during the flow change.",
          "Standardized server-side access to the Blob environment variables, without exposing secrets to the browser.",
        ],
        stack: [
          "Next.js 14",
          "React",
          "TypeScript",
          "Vercel",
          "Vercel Blob",
          "Route Handlers",
        ],
        highlights: [
          "Fixed typing and SDK compatibility issues that broke the build",
          "Moderation flow with a pending area and admin panel",
          "Blob secrets accessed only on the server",
        ],
      },
      {
        slug: "pipeline-insights-ia",
        period: "2023 – 2026",
        year: 2026,
        tags: ["ai", "llms", "data-pipelines", "aws"],
        title: "Data Collection Pipeline and AI-Powered Insights",
        role: "Architect & Developer",
        description:
          "Distributed pipeline for large-scale market data collection, batch processing, and insight generation via LLM to support strategic decision-making.",
        problem:
          "Clients needed to make strategic decisions based on a large volume of market information spread across many sources. Analyzing it manually was not feasible, and sending everything to an LLM would be too expensive.",
        solution:
          "A distributed pipeline that collects the data at scale, processes it in batches, summarizes the content before calling the model and delivers contextualized insights to each client.",
        results: [
          "Significant reduction in token cost by summarizing before the LLM.",
          "High-volume collection with each company's data isolated.",
          "Contextualized insights delivered to support clients' strategic decisions.",
        ],
        implementation: [
          "Airflow orchestrates the pipelines per batch: it reads from S3 the list of sources to collect for each company and triggers collection.",
          "For each batch, Airflow provisions Go pods on EKS that collect in parallel, with concurrency control, and are shut down when the batch ends, so there is only cost when there is work.",
          "Collected data goes to an SQS queue, which decouples collection from writes, absorbs spikes and allows reprocessing failures; a consumer writes everything to PostgreSQL, separated per company.",
          "A Python processor applies map reduce before the LLM: it summarizes the data in batches (map) and consolidates the summaries (reduce), greatly reducing token usage.",
          "On Amazon Bedrock, per-company agents use Claude with structured output to classify sentiment and extract topics, praise and complaints.",
          "Results become insights with attention points and improvement suggestions for each client; AI-generated replies go through human review before anything is published.",
        ],
        stack: ["Apache Airflow", "Amazon SQS", "Amazon EKS", "Amazon S3", "Amazon Bedrock", "Python", "Go", "PostgreSQL"],
        highlights: [
          "Airflow orchestration with Go pods on EKS, provisioned and terminated per batch",
          "High-volume collection with concurrency control and per-company isolation",
          "Intelligent data summarization before LLM submission, significantly reducing token costs",
          "Delivery of contextualized insights to support client strategic decisions",
        ],
      },
      {
        slug: "automacao-rpa-salesforce",
        period: "2019",
        year: 2019,
        tags: ["rpa", "automation", "integrations", "security"],
        title: "Commercial Process Automation with RPA and Salesforce",
        role: "Architect & Developer",
        description:
          "Integration of the commercial process into Salesforce during a telecom company merger, using RPA to operate legacy systems without rewriting them, in full compliance with security policies.",
        problem:
          "In a telecom company merger, the commercial process had to move to Salesforce, but the data still lived in legacy systems that could not be rewritten, and any solution had to be approved by the security team.",
        solution:
          "RPA automation to operate the legacy systems without rewriting them and feed Salesforce, running transparently on the call-center agent's machine, with credentials protected in a password vault.",
        results: [
          "Average service SLA cut from about 3 hours to 15 minutes.",
          "Commercial process integrated with Salesforce without rewriting legacy systems.",
          "Credentials with controlled, auditable access, and the project approved by the security team.",
        ],
        implementation: [
          "A Salesforce trigger, fired during the customer call, sends an HTTP request that launches the robot remotely on the agent's machine.",
          "The robot logs into the legacy systems via Single Sign-On, using credentials stored in the company's own password vault, with controlled, auditable access.",
          "In the legacy systems, the robot retrieves the customer record and details such as the contracted plan and address.",
          "The collected data is sent to Salesforce and fills in the case automatically, with no manual typing.",
          "Everything runs transparently for the agent, who keeps working in Salesforce.",
          "The full solution was validated and approved by the information security team before going live.",
        ],
        stack: ["RPA", "WDG / IBM Automation", "Salesforce", "Single Sign-On", "Password Vault"],
        highlights: [
          "Transparent remote execution on call center agent machines",
          "RPA consuming legacy system data and feeding Salesforce automatically",
          "Credentials stored in a password vault with controlled, auditable access",
          "Project fully validated and approved by the information security team",
        ],
      },
      {
        slug: "ocr-consorcios",
        period: "2021",
        year: 2021,
        tags: ["ocr", "integrations", "no-code"],
        title: "Consortium Acquisition Process Digitization via OCR",
        role: "Architect & Developer",
        description:
          "Document collection and digitization solution for the consortium acquisition process, completely eliminating the need for physical document submission by mail.",
        problem:
          "The consortium acquisition process relied on documents sent by mail, which made the flow slow, costly and hard for customers to access.",
        solution:
          "A digital acquisition platform built on Sydle (no-code), with customer document collection, automatic data extraction via OCR over an API, and indexing in Elasticsearch.",
        results: [
          "Process time cut from days to hours.",
          "No more paper or mailed documents.",
          "Fully digital acquisition flow, more accessible to the end customer.",
        ],
        implementation: [
          "Customers upload their documents through the platform built on Sydle, where we built the whole acquisition flow.",
          "Python routines collect the received files and organize them for processing.",
          "Node.js integrations send each file to the OCR engine over an API. The design allowed swapping engines via API; we used a third-party provider that returned a JSON with the required fields.",
          "Extracted data is indexed in Elasticsearch and available for lookup during the acquisition process.",
          "As a result, the flow became fully digital, with no paper and no mail.",
        ],
        stack: ["Sydle (no-code)", "Node.js", "Python", "OCR via API", "Elasticsearch"],
        highlights: [
          "Digital document collection with automatic data extraction via OCR",
          "Complete elimination of physical document mailing",
          "Full digitization of the acquisition flow, making it faster and more accessible to the end customer",
        ],
      },
      {
        slug: "extracao-dados-auditoria",
        period: "2021",
        year: 2021,
        tags: ["data-extraction", "machine-learning", "nlp", "automation"],
        title: "Intelligent Audit Data Extraction — Agribusiness",
        role: "Architect & Developer",
        description:
          "Extraction and consolidation algorithm for audit data from unstructured files, applied to the soy collection process, with automated generation of comprehensive audit reports.",
        problem:
          "In the audit of soybean suppliers, data came from suppliers and auditors, mostly as Excel spreadsheets with no naming standard. Gathering and organizing all the information took months.",
        solution:
          "A Python pipeline that reads the spreadsheets, identifies each column even under different names by combining a column dictionary with text-similarity and machine learning techniques, and consolidates everything into a central base to generate the audit reports.",
        results: [
          "Data from all suppliers centralized and organized in one place.",
          "Less time to gather information, which used to take months; submissions still depended on suppliers and auditors, so the main gain was centralization.",
          "Standardized audit reports.",
        ],
        implementation: [
          "Excel spreadsheets sent by suppliers and auditors are read with pandas and openpyxl, one sheet at a time.",
          "Column names are normalized: lowercase, no accents, no punctuation and no extra spaces, so simple variations become the same text.",
          "A column dictionary maps known names to each standard field. This dictionary was the core of the project and its biggest challenge, since the files followed no standard.",
          "When a name was not in the dictionary, the algorithm looked for the most likely field using fuzzy matching (fuzzywuzzy) and cosine similarity over TF-IDF (scikit-learn).",
          "Column contents were used as a signal too: regular expressions and rules recognized patterns such as dates, tax IDs (CNPJ) and numeric values, confirming or correcting the mapping.",
          "Low-confidence matches went to human review; every confirmation was added to the dictionary, which became more complete with each run.",
          "Extracted data was consolidated into a central base and used to generate the standardized soybean supplier audit reports.",
        ],
        stack: ["Python", "pandas", "openpyxl", "scikit-learn", "fuzzywuzzy", "Node.js", "Excel"],
        highlights: [
          "Processing of unstructured files from multiple formats and sources",
          "Automatic consolidation of extracted data into standardized audit reports",
          "Significant reduction of manual analysis and data compilation work",
        ],
      },
      {
        slug: "programa-seguranca-informacao",
        period: "2023 – 2026",
        year: 2026,
        tags: ["security", "iso-27001", "owasp", "aws"],
        title: "Information Security Program — Governance, Compliance, and Technical Controls",
        role: "Security Architect",
        description:
          "End-to-end information security program design: corporate policy development aligned with ISO 27001, technical controls implementation covering the OWASP Top 10, and cloud security posture management through AWS Security Hub.",
        problem:
          "A small startup focused on feedback intelligence needed to build information security from scratch: there were no formal policies, risks were not mapped, and the application and cloud needed controls against the most common vulnerabilities.",
        solution:
          "A complete security program: corporate policies aligned with ISO 27001, a risk treatment plan, controls for the OWASP Top 10 and security posture monitoring on AWS with Security Hub.",
        results: [
          "Security policy set aligned with ISO 27001 in place.",
          "Risks mapped and prioritized, with a treatment plan per domain.",
          "Technical controls for the OWASP Top 10 in the application.",
          "Continuous compliance monitoring of the AWS infrastructure, with alerts on baseline drift.",
        ],
        implementation: [
          "I wrote the policy set based on ISO 27001: information security policy, access control, incident management and business continuity.",
          "I mapped the ISO 27001 controls and defined the risk treatment plan per domain, prioritized by impact and likelihood.",
          "I implemented controls for the 10 risks of the OWASP Top 10, such as access control, strong authentication, injection prevention, CSRF protection and protection against sensitive data exposure.",
          "I enabled AWS Security Hub with the AWS Foundational Security Best Practices and CIS AWS Foundations Benchmark standards, focusing on rules such as MFA on the root account, no public S3 buckets, CloudTrail enabled, encryption at rest, no admin ports open to the internet in security groups, and no wildcard IAM policies.",
          "I defined the vulnerability management process, with periodic scans, CVSS v3 prioritization and remediation SLAs by severity.",
        ],
        stack: ["ISO 27001", "OWASP Top 10", "AWS Security Hub", "CIS AWS Benchmark", "LGPD"],
        highlights: [
          "Developed the full corporate security policy framework: ISP, access control, incident management, and business continuity policies",
          "ISO 27001 control mapping and risk treatment plan (RTP) definition by domain, with impact-and-likelihood-based prioritization",
          "Implemented technical controls for all OWASP Top 10 vulnerabilities, including authentication hardening, injection prevention, CSRF protection, and sensitive data exposure mitigation",
          "Activated and configured AWS Security Hub with custom compliance rules and baseline deviation alerts across cloud infrastructure",
          "Defined a vulnerability management process with periodic scanning cycles, CVSSv3-based prioritization, and remediation SLAs by severity",
        ],
      },
      {
        slug: "controle-linha-producao",
        period: "2013 – 2018",
        year: 2018,
        tags: ["industry-4-0", "industrial-automation", "integrations"],
        title: "Automotive Production Line Control and Supervision System",
        role: "Architect & Developer",
        description:
          "Real-time monitoring and control system for truck and bus production lines at a major manufacturer, with automatic line stoppage upon operational non-conformity detection.",
        problem:
          "The truck and bus production lines of a large automaker needed real-time supervision, and a non-compliant operation could move forward undetected.",
        solution:
          "A supervision and control system integrated with equipment across the whole plant, tracking every operation in real time and stopping the line automatically when it detects a failure.",
        results: [
          "Real-time supervision on every line in the plant.",
          "No part moves on with an out-of-spec torque without check and correction.",
          "Traceability of operations and a foundation for the Industry 4.0 initiative.",
        ],
        implementation: [
          "A middleware talks over TCP to the PLCs, RFID antennas and equipment, centralizing data collection.",
          "C++ drivers talk directly to the nutrunners and engine block engravers, over HTTP and the OpenProtocol protocol.",
          "The main system, built in ASP.NET (.NET), is a web app with an interface to follow equipment data and operating status.",
          "When there is a failure, such as an out-of-spec torque, the system signals the PLC and the line stops. It only restarts after the torque is checked and corrected or re-tightened.",
          "The system was rolled out across the whole plant: engine, transmission, chassis, cabs, axles and the other truck and bus parts. The last line automated before I left was truck assembly, as part of the Industry 4.0 initiative.",
        ],
        stack: [".NET", "ASP.NET", "C++", "OpenProtocol", "TCP/Sockets", "MQ", "SQL Server", "RFID", "CLP"],
        highlights: [
          "Integration with PLCs, RFID antennas, and operational robots on the production line",
          "Development of C++ drivers for communication with torque tools and engine block recorders",
          "Implementation of the proprietary OpenProtocol for line-specific machines",
          "Visual interface for operators and team leaders to track operations in real time",
          "Automatic line stoppage when out-of-conformity operation is detected, ensuring full traceability",
        ],
      },
  ],
};
