export const pt = {
  meta: {
    title: "Noalab | CTO as a Service – Engenharia, Segurança, Integrações",
    description:
      "CTO as a Service para acelerar sua tecnologia com engenharia de software, arquitetura, integrações e segurança da informação.",
  },
  brand: {
    tagline: "CTO as a Service",
  },
  nav: {
    services: "Serviços",
    benefits: "Benefícios",
    projects: "Projetos",
    contact: "Contato",
    cta: "Fale comigo",
  },
  hero: {
    title: "Liderança técnica para decisões críticas em tecnologia",
    subtitle:
      "Apoio estratégico para acelerar seu negócio, reduzir riscos e aumentar resultados.",
  },
  pillars: [
    {
      label: "Expertise técnica sênior",
      detail:
        "Liderança com experiência real em produtos escaláveis e times de engenharia de alta performance.",
    },
    {
      label: "Flexibilidade sob demanda",
      detail:
        "Disponível quando você precisa, sem overhead de contratação ou vínculo empregatício.",
    },
    {
      label: "Estratégia orientada a resultado",
      detail:
        "Decisões técnicas alinhadas diretamente ao crescimento e aos objetivos do negócio.",
    },
  ],
  services: {
    heading: "Como atuo",
    description:
      "Atuo como CTO externo, integrando-me à sua equipe para tomar decisões técnicas críticas com velocidade e precisão.",
    items: [
      {
        title: "Engenharia de Software",
        description:
          "Definição de padrões, revisão de arquitetura e direcionamento técnico para times de produto que precisam evoluir com qualidade e velocidade.",
      },
      {
        title: "Arquitetura de Software",
        description:
          "Sistemas escaláveis, resilientes e de baixo custo operacional — projetados desde o início para suportar crescimento sem reescritas.",
      },
      {
        title: "Integrações",
        description:
          "Conexão confiável entre APIs, webhooks, filas e pipelines de dados com segurança, rastreabilidade e tolerância a falhas.",
      },
      {
        title: "Segurança da Informação",
        description:
          "Autenticação, autorização, criptografia e conformidade com LGPD — proteção aplicada na camada certa, não como afterthought.",
      },
    ],
  },
  benefits: {
    tag: "Por que a Noalab?",
    heading: "Liderança técnica que impulsiona resultados",
    intro:
      "Combino visão estratégica com execução técnica, entregando clareza onde os times precisam mais: arquitetura, segurança e velocidade de produto.",
    items: [
      "Liderança técnica sem custo de CTO full-time",
      "Redução de dívida técnica e retrabalho",
      "Arquitetura preparada para escala",
      "Segurança aplicada desde a concepção do produto",
      "Tomada de decisão técnica mais rápida e assertiva",
      "Visão estratégica independente de fornecedores",
    ],
  },
  cta: {
    tag: "Vamos conversar",
    heading: "Pronto para estruturar sua tecnologia?",
    description:
      "Comece com uma avaliação técnica gratuita. Identifico os principais riscos e oportunidades do seu produto.",
    button: "Solicitar avaliação gratuita",
    trust: "Resposta em até 24h · Sem compromisso",
    emailSubject: "Avaliação%20Técnica%20-%20Noalab",
    emailBody:
      "Olá%20Noalab,%0A%0AGostaria%20de%20solicitar%20uma%20avaliação%20técnica%20para%20meu%20projeto.%0A%0AEmpresa:%0ATipo%20de%20produto:%20(SaaS,%20API,%20Marketplace,%20etc)%0APrincipais%20desafios%20atuais:%0A%0AFico%20no%20aguardo.%0A%0AObrigado!",
  },
  projects: {
    tag: "Projetos Relevantes",
    heading: "Trabalhos que falam por si",
    description:
      "Uma seleção de projetos técnicos complexos em que atuei como arquiteto e desenvolvedor, em diferentes setores e contextos.",
    items: [
      {
        title: "Pipeline de Coleta de Dados e Geração de Insights com IA",
        role: "Arquiteto e Desenvolvedor",
        description:
          "Pipeline distribuído para coleta em larga escala de informações de mercado, processamento em lotes e geração de insights via LLM para apoio à decisão estratégica de clientes.",
        stack: ["Apache Airflow", "Amazon SQS", "Amazon EKS", "Amazon S3", "Amazon Bedrock", "Python", "Go"],
        highlights: [
          "Orquestração via Airflow com execução em pods Go no EKS, provisionados e encerrados por lote",
          "Coleta de alto volume com controle de concorrência e isolamento por empresa",
          "Resumo inteligente dos dados antes do envio à LLM, reduzindo significativamente o custo em tokens",
          "Entrega de insights contextualizados para apoio às decisões estratégicas do cliente",
        ],
      },
      {
        title: "Automação de Processo Comercial com RPA e Salesforce",
        role: "Arquiteto e Desenvolvedor",
        description:
          "Integração do processo comercial ao Salesforce em contexto de fusão de empresa de telefonia, com automação via RPA para operar sistemas legados sem reescrita e em total conformidade com segurança.",
        stack: ["RPA", "IBM Automation", "Salesforce", "OCR", "Single Sign-On", "Cofre de Senhas"],
        highlights: [
          "Execução remota transparente na máquina do atendente do call center",
          "RPA consumindo dados de sistemas legados e alimentando o Salesforce de forma automatizada",
          "Credenciais armazenadas em cofre de senhas com acesso controlado e auditável",
          "Projeto integralmente validado e aprovado pelo time de segurança da informação",
        ],
      },
      {
        title: "Digitalização do Processo de Aquisição de Consórcios via OCR",
        role: "Arquiteto e Desenvolvedor",
        description:
          "Solução de coleta e digitalização de documentos para o processo de aquisição de consórcios, eliminando completamente a necessidade de envio físico de documentos pelos correios.",
        stack: ["Node.js", "Python", "OCR"],
        highlights: [
          "Coleta digital dos documentos do cliente com extração automática de dados via OCR",
          "Eliminação total do processo físico de envio de documentos",
          "Digitalização completa do fluxo de aquisição, tornando-o mais rápido e acessível ao cliente final",
        ],
      },
      {
        title: "Extração Inteligente de Dados de Auditoria — Agronegócio",
        role: "Arquiteto e Desenvolvedor",
        description:
          "Algoritmo de extração e consolidação de dados de auditoria a partir de arquivos não estruturados, aplicado ao processo de coleta de soja, com geração automatizada de relatórios completos.",
        stack: ["Node.js", "Python"],
        highlights: [
          "Processamento de arquivos não estruturados de múltiplos formatos e origens",
          "Consolidação automática dos dados extraídos em relatórios de auditoria padronizados",
          "Redução significativa do trabalho manual de análise e compilação de informações",
        ],
      },
      {
        title: "Programa de Segurança da Informação — Governança, Conformidade e Controles Técnicos",
        role: "Arquiteto de Segurança",
        description:
          "Estruturação de um programa de segurança da informação end-to-end: desde a elaboração de políticas corporativas alinhadas à ISO 27001 até a implementação de controles técnicos para mitigação das principais vulnerabilidades de aplicação e postura de segurança em nuvem via AWS Security Hub.",
        stack: ["ISO 27001", "OWASP Top 10", "AWS Security Hub", "LGPD"],
        highlights: [
          "Elaboração do conjunto de políticas de segurança corporativa: PSI, controle de acesso, gestão de incidentes e continuidade de negócios",
          "Mapeamento dos controles da ISO 27001 e definição do plano de tratamento de riscos (RTP) por domínio, com priorização baseada em impacto e probabilidade",
          "Implementação de controles técnicos para as 10 principais vulnerabilidades da OWASP, incluindo autenticação robusta, prevenção a injeção, proteção contra CSRF e mitigação de exposição de dados sensíveis",
          "Ativação e configuração do AWS Security Hub com regras customizadas de conformidade e alertas para desvios de baseline de segurança na infraestrutura cloud",
          "Definição de processo de gestão de vulnerabilidades com ciclos de varredura periódica, priorização por CVSSv3 e SLAs de remediação por criticidade",
        ],
      },
      {
        title: "Sistema de Controle e Supervisão de Linha de Produção Automotiva",
        role: "Arquiteto e Desenvolvedor",
        description:
          "Sistema de monitoramento e controle em tempo real das linhas de produção de caminhões e ônibus em grande montadora, com parada automática da linha em caso de não conformidade operacional.",
        stack: [".NET", "ASP.NET Web API", "TCP/Sockets", "MQ", "SQL Server", "C++", "OpenProtocol", "RFID", "CLP"],
        highlights: [
          "Integração com CLPs, antenas RFID e robôs operacionais da linha de produção",
          "Desenvolvimento de drivers em C++ para comunicação com apertadeiras e gravadoras de blocos de motor",
          "Implementação do protocolo proprietário OpenProtocol para máquinas específicas de linha",
          "Interface visual para operadores e líderes acompanharem o status das operações em tempo real",
          "Parada automática da linha ao detectar operação fora de conformidade, garantindo rastreabilidade",
        ],
      },
    ],
  },
  footer: {
    rights: "Todos os direitos reservados.",
  },
  imageAlt: {
    benefits: "Decisões técnicas estratégicas",
  },
};
