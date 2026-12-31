import { getDictionary, type Locale } from "@/locales";

type Text = Record<Locale, string>;

export interface Study {
  slug: string;
  /** AAAA-MM-DD */
  date: string;
  title: Text;
  summary: Text;
  tags: Record<Locale, string[]>;
  /** Parágrafos do texto */
  body: Record<Locale, string[]>;
  /** Labs (repositórios) que colocam o estudo em prática */
  labs?: string[];
  /** Fontes do resumo, mostradas ao final do texto */
  references?: Reference[];
}

export interface Reference {
  title: string;
  url: string;
}

export interface Lab {
  slug: string;
  url: string;
  title: Text;
  summary: Text;
  stack: string[];
}

/** NoaLab Labs: projetos abertos em que pratico o que estou estudando. */
export const labs: Lab[] = [
  {
    slug: "owasp-top10-api",
    url: "https://github.com/Heinric/owasp-top10-api",
    title: { pt: "API com os controles do OWASP Top 10", en: "API with the OWASP Top 10 controls" },
    summary: {
      pt: "API de uma loja fictícia, com autenticação, pedidos, reembolsos e webhooks, usada para demonstrar controles associados às dez categorias do OWASP Top 10:2025. Cada cenário combina uma superfície vulnerável, uma proteção e um teste que verifica se o comportamento inseguro foi bloqueado. O laboratório também documenta modelagem de ameaças, dependências com hashes, auditoria de pacotes e geração de SBOM no CI. O bloqueio de tentativas de login considera conta e IP para reduzir o risco de bloqueio abusivo de usuários por terceiros.",
      en: "A fictional store API with authentication, orders, refunds and webhooks, built to demonstrate controls associated with the ten OWASP Top 10:2025 categories. Each scenario pairs an attack surface with a mitigation and a test that verifies the unsafe behavior is blocked. The lab also documents threat modeling, hash-pinned dependencies, package auditing and SBOM generation in CI. Login throttling considers both account and IP to reduce the risk of an attacker locking out another user.",
    },
    stack: ["Python", "FastAPI", "OWASP Top 10", "AppSec"],
  },
  {
    slug: "agentic-skills-lab",
    url: "https://github.com/Heinric/agentic-skills-lab",
    title: { pt: "Lab do OWASP Agentic Skills Top 10", en: "OWASP Agentic Skills Top 10 lab" },
    summary: {
      pt: "Laboratório de segurança para skills e ferramentas usadas por agentes de IA. Cada cenário reproduz um risco do OWASP Agentic Skills Top 10 em um agente e ambiente simulados: primeiro observa-se o comportamento sem proteção; em seguida, aplica-se o controle e verifica-se por que a ação foi bloqueada. Os experimentos cobrem assinatura e integridade de skills, typosquatting, broker de permissões, YAML inseguro, instruções externas mutáveis, sandbox, lockfiles, análise em camadas, governança e portabilidade entre plataformas.",
      en: "A security lab for skills and tools used by AI agents. Each scenario reproduces an OWASP Agentic Skills Top 10 risk against a simulated agent and environment: first the behavior is observed without protection; then a control is applied and the reason the action is blocked is verified. Experiments cover skill signing and integrity, typosquatting, permission brokering, unsafe YAML, mutable external instructions, sandboxing, lockfiles, layered scanning, governance and cross-platform portability.",
    },
    stack: ["Python", "AI Agents", "OWASP", "AppSec", "Supply Chain"],
  },
  {
    slug: "review-insights-agent",
    url: "https://github.com/Heinric/review-insights-agent",
    title: { pt: "Agente de insights de avaliações", en: "Review insights agent" },
    summary: {
      pt: "Agente de análise de avaliações que agrupa reclamações recorrentes, recupera comentários semanticamente relacionados e prepara sugestões de resposta com base em evidências semelhantes. O projeto é um laboratório de RAG com busca híbrida em pgvector, orquestração de agentes com LangGraph, integração via MCP e avaliação automatizada no CI. A API aplica isolamento por cliente: cada negócio acessa somente os dados associados à própria chave.",
      en: "A review-analysis agent that groups recurring complaints, retrieves semantically related feedback and drafts suggested replies grounded in similar reviews. The project is a hands-on lab for RAG with hybrid search in pgvector, agent orchestration with LangGraph, MCP integration and automated evaluation in CI. The API enforces tenant isolation: each business can access only the data associated with its own key.",
    },
    stack: ["Python", "LangGraph", "FastAPI", "pgvector", "MCP", "OpenTelemetry"],
  },
  {
    slug: "llm-guardrails",
    url: "https://github.com/Heinric/llm-guardrails",
    title: { pt: "Guardrails para LLMs", en: "LLM guardrails" },
    summary: {
      pt: "Conjunto experimental de controles para validar entradas, saídas e chamadas de ferramentas realizadas por aplicações baseadas em LLMs. Os testes usam cenários inspirados no OWASP Top 10 for LLM Applications para verificar tentativas de manipulação, incluindo caracteres visualmente semelhantes e caracteres invisíveis. O objetivo é tornar explícitas as fronteiras de confiança entre usuário, modelo e ferramentas.",
      en: "An experimental set of controls for validating inputs, outputs and tool calls in LLM-powered applications. Tests use scenarios inspired by the OWASP Top 10 for LLM Applications to examine manipulation attempts, including look-alike and invisible characters. The goal is to make trust boundaries between users, models and tools explicit.",
    },
    stack: ["Python", "FastAPI", "OWASP LLM Top 10"],
  },
  {
    slug: "kafka-llm-pipeline",
    url: "https://github.com/Heinric/kafka-llm-pipeline",
    title: { pt: "Pipeline de eventos com Kafka e LLM", en: "Kafka and LLM event pipeline" },
    summary: {
      pt: "Pipeline orientado a eventos no qual um produtor em Go publica avaliações no Kafka e um consumidor em Python as classifica em pequenos lotes com apoio de um LLM. O foco do laboratório está nas garantias operacionais do processamento assíncrono: tratamento de duplicidade, timeouts do provedor, falhas e encaminhamento para uma dead-letter queue (DLQ), preservando a origem da mensagem para permitir investigação e reprocessamento.",
      en: "An event-driven pipeline in which a Go producer publishes reviews to Kafka and a Python consumer classifies them in small batches with an LLM. The lab focuses on operational concerns in asynchronous processing: duplicate handling, provider timeouts, failures and dead-letter queue (DLQ) routing, while preserving message origin for investigation and replay.",
    },
    stack: ["Go", "Python", "Kafka", "PostgreSQL"],
  },
  {
    slug: "finops-rightsizing",
    url: "https://github.com/Heinric/finops-rightsizing",
    title: { pt: "FinOps: rightsizing multi-cloud", en: "FinOps: multi-cloud rightsizing" },
    summary: {
      pt: "Laboratório de recomendações de rightsizing para AWS, Azure e Google Cloud. A aplicação consolida dados de custo e utilização, identifica recursos potencialmente ociosos ou superdimensionados e estima oportunidades de economia. As recomendações são determinadas por regras explícitas; o LLM atua somente como camada de explicação para facilitar a comunicação com os times responsáveis. O relatório também evidencia recursos sem dados suficientes de utilização, evitando tratar ausência de informação como prova de desperdício.",
      en: "A rightsizing recommendation lab for AWS, Azure and Google Cloud. The application consolidates cost and utilization data, identifies potentially idle or oversized resources and estimates savings opportunities. Recommendations are determined by explicit rules; the LLM is used only as an explanation layer to help communicate findings to owning teams. The report also highlights resources with insufficient utilization data, avoiding the assumption that missing data proves waste.",
    },
    stack: ["Python", "FinOps", "FOCUS", "LLM"],
  },
];

export function getLab(slug: string) {
  return labs.find((l) => l.slug === slug);
}

/**
 * Anotações de estudo. Para publicar uma nova, adicione um item aqui.
 * Exemplo:
 * {
 *   slug: "langgraph-na-pratica",
 *   date: "2026-12-10",
 *   title: { pt: "LangGraph na prática", en: "LangGraph in practice" },
 *   summary: { pt: "...", en: "..." },
 *   tags: { pt: ["ia", "agentes"], en: ["ai", "agents"] },
 *   body: { pt: ["Parágrafo 1", "Parágrafo 2"], en: ["Paragraph 1", "Paragraph 2"] },
 * },
 */
export const studies: Study[] = [
  {
    "slug": "nist-p-256-e-ed25519-inventario-e-migracao",
    "date": "2026-12-31",
    "references": [
      {
        "title": "NIST CSRC: Transition Timelines",
        "url": "https://csrc.nist.gov/projects/crypto-transitions/timelines"
      },
      {
        "title": "NSA: USG Follow-Up Joint Statement on Post-Quantum Cryptography",
        "url": "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/"
      },
      {
        "title": "The Hacker News: NSA, CISA Urge Immediate Action on 3 Cryptographic Systems After AI Discoveries",
        "url": "https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html"
      },
      {
        "title": "PostQuantum.com: NIST Deprecates P-256 and Ed25519 With a 2027 Cutoff",
        "url": "https://postquantum.com/security-pqc/nist-deprecates-p256-ed25519/"
      },
      {
        "title": "OpenSSH: Release Notes",
        "url": "https://www.openssh.org/releasenotes.html"
      },
      {
        "title": "RFC 9964: ML-DSA for JOSE and COSE",
        "url": "https://datatracker.ietf.org/doc/rfc9964/"
      }
    ],
    "title": {
      "pt": "P-256 e Ed25519 até 2027: como inventariar TLS, SSH e JWT",
      "en": "P-256 and Ed25519 until 2027: how to inventory TLS, SSH and JWT"
    },
    "summary": {
      "pt": "O NIST antecipou para o fim de 2027 o limite para novas assinaturas e trocas de chaves com curvas menores que 384 bits. O que a mudança diz, a quem se aplica e como planejar a migração.",
      "en": "NIST moved up to the end of 2027 the limit for new signatures and key exchanges with curves smaller than 384 bits. What the change says, who it applies to and how to plan the migration."
    },
    "tags": {
      "pt": [
        "seguranca",
        "criptografia",
        "sistemas-distribuidos"
      ],
      "en": [
        "security",
        "cryptography",
        "distributed-systems"
      ]
    },
    "body": {
      "pt": [
        "Resumo da mudança que o NIST publicou em 30/12/2026, noticiada pelo The Hacker News em 31/12. P-256 e Ed25519 estão em quase todo sistema que conheço: no certificado do site, na chave de SSH, no token de login. Por isso me interessou menos a notícia e mais a pergunta prática: onde eu uso essas curvas e em que ordem devo trocar?",
        "O que mudou. As curvas elípticas com menos de 384 bits, como P-256 e Ed25519, passaram a \"deprecated\": ainda podem ser usadas, com algum risco. Depois de 31/12/2027 ficam \"disallowed\" para novas assinaturas e novas trocas de chaves. O plano anterior previa 2035. Verificar assinaturas antigas continua permitido, como uso legado.",
        "O calendário completo. RSA a partir de 2048 bits, P-384 e P-521 seguem aceitos até o fim de 2028, ficam \"deprecated\" em 2029 e deixam de valer para novas assinaturas e chaves em 2033. Ou seja, trocar P-256 por P-384 ganha tempo, mas não é o destino. O destino é ML-KEM para troca de chaves e ML-DSA ou SLH-DSA para assinaturas.",
        "Por que agora. O comunicado conjunto de NSA, CISA, NIST e outros dois órgãos do governo americano diz que descobertas matemáticas de laboratórios de IA dos EUA trazem risco para parte da criptografia de chave pública. Ele não diz quais laboratórios nem o que descobriram, e não relata ataque a um sistema em produção. Os casos que pedem ação imediata são outros: DSA, grupos antigos de Diffie-Hellman (como os grupos 22, 23 e 24 do IKE) e criptografia baseada em pairing.",
        "A quem se aplica. As datas definem o que o NIST aprova e obrigam os sistemas federais dos EUA. Para as outras empresas não são um prazo legal geral, mas costumam virar referência em auditorias, contratos e produtos. Nada para de funcionar sozinho em 1º de janeiro de 2028.",
        "Inventário de TLS. Há duas coisas separadas para anotar em cada endpoint: o grupo da troca de chaves e a chave de cada certificado da cadeia. O comando \"openssl s_client -connect host:443 -showcerts\" ajuda nas duas. Vale incluir o que fica atrás do balanceador: mTLS entre serviços, bancos, filas e a CA interna, que costuma ser a parte mais esquecida.",
        "Inventário de SSH. O comando \"ssh-keygen -lf\" mostra o tipo de cada chave, inclusive em um arquivo authorized_keys. É preciso olhar chaves de usuários, de servidores, de deploy e de assinatura de commits. O OpenSSH 10.6 já aceita chaves híbridas ssh-mldsa44-ed25519 e registra no servidor os clientes que usam uma troca de chaves sem proteção pós-quântica. Esse log já é um inventário. No 10.7, de 28/12, o ssh-keygen deixou de gerar Ed25519 por padrão e passou a gerar P-384.",
        "Inventário de JWT. O campo \"alg\" do cabeçalho responde quase tudo: ES256 usa P-256, e EdDSA normalmente indica Ed25519. É preciso conferir quem emite, o que está publicado no JWKS e quem valida, inclusive provedores de login de terceiros. A RFC 9964, de maio de 2026, define o ML-DSA para JWT, mas uma assinatura ML-DSA-65 tem 3.309 bytes, contra 64 do ES256. Isso pode estourar limites de cabeçalho HTTP e de cookie, então precisa de teste antes.",
        "Limites da análise. Não consegui abrir a página do anúncio do NIST e usei a tabela oficial de prazos, atualizada em 30/12. Segundo o PostQuantum.com, que vende serviços de migração, os documentos formais (SP 800-131A e IR 8547) ainda mostram as datas antigas. O mesmo site aponta que o X25519 não aparece na tabela e sugere tratá-lo como o P-256. A combinação de uma curva com ML-KEM continua permitida.",
        "O que levo para o meu uso. A ordem é minha. Primeiro, eliminar DSA e os grupos antigos de Diffie-Hellman. Depois, a troca de chaves híbrida no TLS e no SSH, porque o tráfego gravado hoje pode ser decifrado no futuro. Em seguida, as chaves que vivem muito e sustentam a confiança: CA interna, assinatura de código e de tokens. Por último, os certificados curtos, que se renovam sozinhos. E deixar o algoritmo como configuração, com duas chaves aceitas ao mesmo tempo durante a troca, porque o P-384 também tem data para sair."
      ],
      "en": [
        "A summary of the change NIST published on 2026-12-30, reported by The Hacker News on 2026-12-31. P-256 and Ed25519 are in almost every system I know: in the site certificate, the SSH key, the login token. So I was less interested in the news than in the practical question: where do I use these curves, and in what order should I replace them?",
        "What changed. Elliptic curves under 384 bits, such as P-256 and Ed25519, are now \"deprecated\": they may still be used, with some risk. After 2027-12-31 they become \"disallowed\" for new signatures and new key exchanges. The previous plan said 2035. Verifying old signatures is still allowed, as legacy use.",
        "The full schedule. RSA from 2048 bits, P-384 and P-521 remain acceptable until the end of 2028, become deprecated in 2029 and are no longer allowed for new signatures and keys in 2033. In other words, moving from P-256 to P-384 buys time, but it is not the destination. The destination is ML-KEM for key exchange and ML-DSA or SLH-DSA for signatures.",
        "Why now. The joint statement from NSA, CISA, NIST and two other US government bodies says that mathematical discoveries by US AI labs pose a risk to some public-key cryptography. It does not say which labs or what they found, and it reports no attack on a production system. The cases that call for immediate action are different ones: DSA, old Diffie-Hellman groups (such as IKE groups 22, 23 and 24) and pairing-based cryptography.",
        "Who it applies to. The dates define what NIST approves and are mandatory for US federal systems. For other companies they are not a general legal deadline, but they tend to become a reference in audits, contracts and products. Nothing stops working by itself on January 1, 2028.",
        "TLS inventory. There are two separate things to record for each endpoint: the key exchange group and the key of every certificate in the chain. The command \"openssl s_client -connect host:443 -showcerts\" helps with both. It is worth including what sits behind the load balancer: mTLS between services, databases, queues and the internal CA, which is often the most forgotten part.",
        "SSH inventory. The command \"ssh-keygen -lf\" shows the type of each key, including in an authorized_keys file. User, server, deploy and commit-signing keys all need checking. OpenSSH 10.6 already accepts hybrid ssh-mldsa44-ed25519 keys and logs, on the server, clients that use a key exchange without post-quantum protection. That log is already an inventory. In 10.7, from 2026-12-28, ssh-keygen stopped generating Ed25519 by default and now generates P-384.",
        "JWT inventory. The \"alg\" field in the header answers almost everything: ES256 uses P-256, and EdDSA usually means Ed25519. It is necessary to check who issues the tokens, what is published in the JWKS and who validates them, including third-party login providers. RFC 9964, from May 2026, defines ML-DSA for JWT, but an ML-DSA-65 signature is 3,309 bytes, against 64 for ES256. That can exceed HTTP header and cookie limits, so it needs testing first.",
        "Limits of the analysis. I could not open the NIST announcement page and used the official timeline table, updated on 2026-12-30. According to PostQuantum.com, which sells migration services, the formal documents (SP 800-131A and IR 8547) still show the old dates. The same site points out that X25519 is not in the table and suggests treating it like P-256. Combining a curve with ML-KEM is still allowed.",
        "What I take from it. The order is mine. First, eliminate DSA and the old Diffie-Hellman groups. Then, hybrid key exchange in TLS and SSH, because traffic recorded today may be decrypted in the future. Next, the long-lived keys that hold up trust: internal CA, code signing and token signing. Last, short-lived certificates, which renew themselves. And keep the algorithm as configuration, with two keys accepted at once during the change, because P-384 also has an end date."
      ]
    }
  },
  {
    "slug": "segredos-em-ci-e-sandboxes-de-ia",
    "date": "2026-12-28",
    "references": [
      {
        "title": "The Hacker News: Intruder Breached Mistral AI's Vibe Sandboxes, Exposure of Customer Code and Secrets Unresolved",
        "url": "https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html"
      },
      {
        "title": "SecurityWeek: Mistral AI Discloses Security Breach Affecting Vibe Users",
        "url": "https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/"
      },
      {
        "title": "ScyllaDB: Scylla Cloud security incident",
        "url": "https://www.scylladb.com/2026/12/19/scylla-cloud-security-incident/"
      },
      {
        "title": "NebuSec: ScyllaDB security incident",
        "url": "https://nebusec.ai/research/scylladb-security-incident/"
      },
      {
        "title": "SafeDep: Adoptium CI secrets",
        "url": "https://safedep.io/blog/adoptium-ci-secrets"
      },
      {
        "title": "The Hacker News: Leaked Adoptium Key Used to Sign Temurin 17 Marketplace Listing with Altered Download URL",
        "url": "https://thehackernews.com/2026/12/leaked-adoptium-key-used-to-sign.html"
      }
    ],
    "title": {
      "pt": "Segredos em CI e sandboxes de IA: três incidentes de dezembro",
      "en": "Secrets in CI and AI sandboxes: three incidents from December"
    },
    "summary": {
      "pt": "O que os incidentes da ScyllaDB Cloud, do Eclipse Adoptium e da Mistral Vibe mostram sobre credenciais guardadas em ambientes de apoio, e o que revisar primeiro.",
      "en": "What the ScyllaDB Cloud, Eclipse Adoptium and Mistral Vibe incidents show about credentials kept in supporting environments, and what to review first."
    },
    "tags": {
      "pt": [
        "seguranca",
        "ci-cd",
        "ia"
      ],
      "en": [
        "security",
        "ci-cd",
        "ai"
      ]
    },
    "body": {
      "pt": [
        "Resumo de três incidentes divulgados em dezembro de 2026. O mais recente é o da Mistral AI, noticiado pelo The Hacker News e pela SecurityWeek em 28/12. Os casos não têm ligação conhecida entre si, mas levantam a mesma pergunta: que credenciais estão guardadas nos ambientes de apoio, como o CI e os sandboxes de IA, e até onde elas chegam?",
        "ScyllaDB Cloud: do monitor de builds à produção. Um serviço interno que mostrava o estado do Jenkins estava acessível pela internet e tinha uma falha de SSRF. O invasor fez o serviço enviar o token de administrador do Jenkins para um servidor dele e usou o console de scripts para decifrar as credenciais guardadas ali. Com elas, chegou ao plano de controle de produção. O ataque começou em 16/12, e a ScyllaDB notificou 11 clientes de vazamento de dados. Segundo a empresa, o banco de dados em si não teve relação com a falha.",
        "A volta do invasor. Foi a parte que achei mais importante. A ScyllaDB fez a primeira contenção em 18/12, e no dia seguinte o invasor voltou com outras credenciais roubadas. Segundo o relatório da NebuSec, elas tinham sido removidas do Jenkins, mas continuavam válidas em quem as emitiu. Apagar um segredo do cofre não é o mesmo que revogá-lo.",
        "Eclipse Adoptium: segredos em logs públicos. Em 24/12, duas contas de bots do projeto que distribui o Java Temurin, aparentemente comprometidas, rodaram workflows que imprimiram segredos do CI em logs públicos do GitHub Actions. O GitHub mascara os segredos procurando o texto exato, e eles foram convertidos em números antes de serem impressos, então a máscara não os reconheceu. Uma das chaves vazadas assinou um link de download adulterado do Temurin 17, revertido em cerca de quatro minutos.",
        "Mistral Vibe: o sandbox também guarda segredos. A Mistral informou que alguém acessou um número limitado de sandboxes do Vibe, sua ferramenta de programação com IA, criados em 3 e 4 de novembro. Eles podiam conter código de repositórios do GitHub, arquivos enviados e o histórico das sessões. A empresa diz que conteve o acesso em poucas horas, mas que não consegue confirmar o que foi copiado, e orientou os clientes afetados a trocar as credenciais que pudessem estar ali. Os avisos começaram a sair em 24/12.",
        "Limites da análise. A Mistral não disse como o invasor entrou, quando percebeu o acesso nem quantos clientes foram afetados, então esse caso mostra o que um sandbox pode expor, e não uma falha específica. No Adoptium, a SafeDep não encontrou alteração nos binários do Temurin até a verificação de 24/12. Algumas mensagens de commit falavam em um pentest autorizado, o que ela não confirmou. A ScyllaDB ainda promete um post-mortem.",
        "O que levo para o meu uso. A lista é minha, a partir dos três casos. Trocar chaves fixas por credenciais temporárias, via OIDC, com o mínimo de permissão. Tirar da internet as ferramentas internas de build, exigir autenticação nelas e limitar o tráfego de saída. Não confiar só na máscara de logs, porque um segredo codificado passa por ela. Separar as credenciais de teste das de produção. Tratar o sandbox de IA como ambiente exposto, sem segredos de longa duração. E ter um inventário que permita revogar tudo no emissor, de uma vez, porque uma contenção parcial deixa a porta aberta."
      ],
      "en": [
        "A summary of three incidents disclosed in December 2026. The most recent is Mistral AI's, reported by The Hacker News and SecurityWeek on 2026-12-28. The cases have no known link to each other, but they raise the same question: which credentials are kept in supporting environments, such as CI and AI sandboxes, and how far do they reach?",
        "ScyllaDB Cloud: from the build monitor to production. An internal service that showed the state of Jenkins was reachable from the internet and had an SSRF flaw. The attacker made the service send its Jenkins administrator token to a server they controlled and used the script console to decrypt the credentials stored there. With those, they reached the production control plane. The attack began on 2026-12-16, and ScyllaDB notified 11 customers of a data breach. According to the company, the database software itself was not involved.",
        "The attacker came back. This was the part I found most important. ScyllaDB carried out a first containment on 2026-12-18, and the next day the attacker returned with other stolen credentials. According to the NebuSec report, they had been removed from Jenkins but were still valid at their issuers. Deleting a secret from the store is not the same as revoking it.",
        "Eclipse Adoptium: secrets in public logs. On 2026-12-24, two bot accounts of the project that distributes Java Temurin, apparently compromised, ran workflows that printed CI secrets to public GitHub Actions logs. GitHub masks secrets by looking for the exact text, and these were converted into numbers before being printed, so the mask did not recognize them. One of the leaked keys signed an altered Temurin 17 download link, reverted in about four minutes.",
        "Mistral Vibe: the sandbox holds secrets too. Mistral said someone accessed a limited number of sandboxes of Vibe, its AI coding tool, created on November 3 and 4. They could contain code from GitHub repositories, uploaded files and session history. The company says it contained the access within a few hours but cannot confirm what was copied, and it advised affected customers to replace any credentials that might have been there. Notices started going out on 2026-12-24.",
        "Limits of the analysis. Mistral did not say how the attacker got in, when it noticed the access or how many customers were affected, so this case shows what a sandbox can expose, not a specific flaw. At Adoptium, SafeDep found no change to the Temurin binaries as of its check on 2026-12-24. Some commit messages mentioned an authorized pentest, which it has not verified. ScyllaDB still promises a post-mortem.",
        "What I take from it. The list is mine, drawn from the three cases. Replace fixed keys with temporary credentials, through OIDC, with the least privilege. Take internal build tools off the internet, require authentication on them and limit outbound traffic. Do not rely on log masking alone, because an encoded secret gets past it. Separate test credentials from production ones. Treat the AI sandbox as an exposed environment, with no long-lived secrets. And keep an inventory that makes it possible to revoke everything at the issuer, at once, because a partial containment leaves the door open."
      ]
    }
  },
  {
    "slug": "agente-de-ia-sondando-a-api-do-halopsa",
    "date": "2026-12-31",
    "labs": [
      "owasp-top10-api"
    ],
    "references": [
      {
        "title": "Lupovis: Halo2Shell: an AI pentest crew was opening anonymous tickets on Halo 24 days before the exploit",
        "url": "https://www.lupovis.io/blog/halo2shell-numa-anonymous-tickets-24-days-before"
      },
      {
        "title": "The Hacker News: AI-Assisted Hackers Abused HaloPSA Ticket API Weeks Before Halo2Shell Disclosure",
        "url": "https://thehackernews.com/2026/12/ai-assisted-hackers-abused-halopsa.html"
      },
      {
        "title": "Halo: Checking for a Halo2Shell Exploit",
        "url": "https://www.usehalo.com/checking-for-a-halo2shell-exploit"
      },
      {
        "title": "Huntress: Public \"Halo2Shell\" Exploit Gives Unauthenticated Attackers SYSTEM Access on HaloPSA Servers",
        "url": "https://www.huntress.com/blog/halo2shell-halopsa"
      },
      {
        "title": "Cloud Security Alliance: Numa: Inside an AI Agent Attack Crew That Calls Every Job ‘Authorized’",
        "url": "https://labs.cloudsecurityalliance.org/research/csa-research-note-numa-ai-agent-attack-crew-authorized-frami/"
      }
    ],
    "title": {
      "pt": "Um agente de IA testou a API do HaloPSA rota por rota: o que isso ensina sobre endpoints anônimos",
      "en": "An AI agent tested the HaloPSA API route by route: what it teaches about anonymous endpoints"
    },
    "summary": {
      "pt": "Análise do relatório da Lupovis: 1.506 requisições geradas a partir da especificação OpenAPI pública, tickets abertos sem login e o que procurar nos logs.",
      "en": "Analysis of the Lupovis report: 1,506 requests generated from the public OpenAPI specification, tickets opened without a login and what to look for in the logs."
    },
    "tags": {
      "pt": [
        "seguranca",
        "ia",
        "agentes",
        "apis"
      ],
      "en": [
        "security",
        "ai",
        "agents",
        "apis"
      ]
    },
    "body": {
      "pt": [
        "Resumo de um relatório da Lupovis, noticiado pelo The Hacker News em 31/12/2026. O HaloPSA é um sistema de chamados e gestão usado por prestadores de serviços de TI. No começo de dezembro, um operador usou um agente de IA, chamado Numa, para testar a API de um cliente hospedado na nuvem da Halo. A Lupovis obteve os arquivos do operador, então dá para ver o que ele fez passo a passo.",
        "A documentação virou lista de alvos. Em 2/12, o agente baixou a especificação OpenAPI, que é pública, e chamou cada rota sem credenciais. Foram 1.506 requisições: 1.377 receberam 401, 60 receberam 400 e 48 tiveram sucesso. O problema não é publicar a especificação. É que essas 48 respostas mostraram, em uma única passada, o que estava aberto.",
        "Tickets sem login. Em 3/12, o agente abriu tickets de forma anônima, com títulos como \"numa pentest probe\". Receber chamados sem login é uma função normal de um portal de suporte. O erro está no que a API aceitou junto: um status que não existe, prioridade maior, uma marca para sair do SLA e um chamado em nome de outro usuário. É mass assignment: o servidor grava campos que quem chama não deveria controlar.",
        "O que não funcionou. O operador também tentou chegar a uma conta: gerou um token de login, testou o fluxo OAuth e tentou quebrar a chave de assinatura dos tokens. A Lupovis não encontrou sinal de que alguma dessas tentativas tenha dado certo.",
        "A relação com o Halo2Shell. Em 27/12, 24 dias depois do primeiro ticket, um pesquisador publicou o Halo2Shell (CVE-2026-160777), um ataque que começa no mesmo endpoint de tickets e chega à execução de comandos no servidor sem login. A Huntress viu exploração a partir de 28/12. O agente não enviou os campos que ativam essa falha, e a Lupovis diz não ter evidência de que o operador a conhecesse. O que os casos têm em comum é a porta de entrada.",
        "\"Autorizado\" segundo quem? Os tickets traziam o texto \"authorized assessment\". De acordo com a pesquisa reunida pela Cloud Security Alliance, as regras dadas ao agente declaram que todo trabalho está autorizado, e nenhuma das vítimas identificadas tinha autorizado o teste. Um rótulo desses em um log não prova nada. A confirmação vem do contrato e do contato combinado.",
        "Como procurar nos logs. Um limite por volume pode não pegar esse padrão: o script dos tickets se limitava a duas requisições por segundo. Os sinais que eu procuraria são outros: uma origem que toca muitas rotas diferentes em pouco tempo, muitos 401 em rotas que um usuário comum nunca usa, métodos variados na mesma rota e, principalmente, os poucos 200 no meio dos 401. Como a origem pode mudar de IP, vale agrupar também por comportamento. Isso indica automação guiada pela especificação, mas não prova que há uma IA por trás.",
        "Se você usa o HaloPSA. As versões corrigidas são a 2.250.115 (estável) e a 2.264.9 (beta). Em servidor próprio, a Halo recomenda guardar logs e banco antes de atualizar e fazer a verificação mesmo depois, porque a atualização não remove quem já entrou. A Lupovis sugere buscar \"numa\" e \"authorized assessment\" nos tickets desde 1/12.",
        "Limites da análise. O caso vem de uma única empresa, que vende produtos de detecção, e o cliente afetado não foi identificado. A ligação com um operador de língua russa é uma avaliação dos pesquisadores. Não se sabe qual modelo de IA movia o agente.",
        "O que levo para o meu uso. Fazer comigo o que o agente fez: percorrer a minha própria especificação sem credenciais, no CI, e falhar o build se uma rota fora da lista de públicas responder algo diferente de 401 ou 403. Negar por padrão e declarar cada rota anônima de forma explícita. Nas que precisam existir, aceitar só uma lista fechada de campos, definir status, prioridade e autor no servidor e recusar o resto. E criar um alerta para quando uma rota anônima recebe um campo que o formulário nunca envia."
      ],
      "en": [
        "A summary of a Lupovis report, covered by The Hacker News on 2026-12-31. HaloPSA is a ticketing and management system used by IT service providers. In early December, an operator used an AI agent, called Numa, to test the API of a customer hosted on Halo's cloud. Lupovis obtained the operator's files, so it is possible to see what was done step by step.",
        "The documentation became a target list. On 2026-12-02, the agent downloaded the OpenAPI specification, which is public, and called every route without credentials. It made 1,506 requests: 1,377 got a 401, 60 got a 400 and 48 succeeded. Publishing the specification is not the problem. The problem is that those 48 responses showed, in a single pass, what was open.",
        "Tickets without a login. On 2026-12-03, the agent opened tickets anonymously, with titles such as \"numa pentest probe\". Receiving tickets without a login is a normal function of a support portal. The mistake is in what the API accepted along with them: a status that does not exist, a higher priority, a flag to leave the SLA and a ticket filed as another user. This is mass assignment: the server stores fields the caller should not control.",
        "What did not work. The operator also tried to reach an account: generated a login token, tested the OAuth flow and tried to crack the token signing key. Lupovis found no sign that any of these attempts succeeded.",
        "The link to Halo2Shell. On 2026-12-27, 24 days after the first ticket, a researcher published Halo2Shell (CVE-2026-160777), an attack that starts at the same ticket endpoint and reaches command execution on the server without a login. Huntress saw exploitation from 2026-12-28. The agent did not send the fields that trigger this flaw, and Lupovis says it has no evidence that the operator knew about it. What the cases share is the way in.",
        "\"Authorized\" according to whom? The tickets carried the text \"authorized assessment\". According to research gathered by the Cloud Security Alliance, the rules given to the agent declare that every job is authorized, and none of the identified victims had authorized the test. A label like that in a log proves nothing. Confirmation comes from the contract and the agreed contact.",
        "How to look for it in the logs. A volume limit may miss this pattern: the ticket script kept itself to two requests per second. The signs I would look for are different: one source touching many different routes in a short time, many 401s on routes an ordinary user never uses, varied methods on the same route and, above all, the few 200s among the 401s. Since the source can change IP, it is worth grouping by behavior too. This points to automation guided by the specification, but it does not prove there is an AI behind it.",
        "If you use HaloPSA. The fixed versions are 2.250.115 (stable) and 2.264.9 (beta). On a self-hosted server, Halo recommends saving logs and the database before upgrading and running the checks even afterwards, because the upgrade does not remove someone who already got in. Lupovis suggests searching tickets since 2026-12-01 for \"numa\" and \"authorized assessment\".",
        "Limits of the analysis. The case comes from a single company, which sells detection products, and the affected customer was not named. The link to a Russian-speaking operator is an assessment by the researchers. It is not known which AI model powered the agent.",
        "What I take from it. Do to myself what the agent did: walk through my own specification without credentials, in CI, and fail the build if a route outside the public list answers with anything other than 401 or 403. Deny by default and declare each anonymous route explicitly. On the ones that need to exist, accept only a closed list of fields, set status, priority and author on the server and refuse the rest. And create an alert for when an anonymous route receives a field the form never sends."
      ]
    }
  },
  {
    "slug": "repositorios-no-hugging-face-para-testar-ataques-a-ia",
    "date": "2026-12-24",
    "labs": [
      "agentic-skills-lab"
    ],
    "references": [
      {
        "title": "The Hacker News: Researchers Uncover 40+ Hugging Face Repositories Used to Test Attacks on AI Infrastructure",
        "url": "https://thehackernews.com/2026/12/researchers-uncover-40-hugging-face.html"
      },
      {
        "title": "JFrog Security Research: HF commit history exposed an attacker's AI infrastructure testing lab",
        "url": "https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/"
      },
      {
        "title": "Hugging Face Docs: Pickle Scanning",
        "url": "https://huggingface.co/docs/hub/security-pickle"
      }
    ],
    "title": {
      "pt": "Mais de 40 repositórios no Hugging Face usados para testar ataques à infraestrutura de IA",
      "en": "Over 40 Hugging Face repositories used to test attacks on AI infrastructure"
    },
    "summary": {
      "pt": "Resumo da análise da JFrog: modelos LoRA falsos que testam pickle malicioso, SSRF e troca de arquivo depois da validação contra quem baixa e carrega modelos de terceiros.",
      "en": "Summary of the JFrog analysis: fake LoRA models that test malicious pickles, SSRF and swapping a file after validation against services that download and load third-party models."
    },
    "tags": {
      "pt": [
        "seguranca",
        "ia",
        "supply-chain"
      ],
      "en": [
        "security",
        "ai",
        "supply-chain"
      ]
    },
    "body": {
      "pt": [
        "Resumo do artigo do The Hacker News de 24/12/2026 (\"Researchers Uncover 40+ Hugging Face Repositories Used to Test Attacks on AI Infrastructure\"), baseado em uma análise que a JFrog publicou em 23/12. No estudo anterior, o ataque vinha em uma skill. Aqui ele vem em um modelo, e o alvo é o backend que baixa e processa esse modelo.",
        "O que foi encontrado. São mais de 40 repositórios com nomes padronizados, em duas contas do Hugging Face: uma criada em 20/12/2026 e outra que existe desde julho de 2023, com um histórico de ML sem relação aparente. Eles imitam adaptadores LoRA, arquivos pequenos que ajustam um modelo maior. Nomes como \"fal-lora\" e \"fal-ssrf\" indicam que o alvo provável é a fal.ai, plataforma que executa modelos de terceiros.",
        "Pickle malicioso. O pickle é um formato do Python que pode executar código quando é carregado. Os arquivos foram feitos para coletar variáveis de ambiente, onde costumam ficar chaves de API e credenciais de nuvem, sondar serviços internos e enviar o resultado para um endereço no webhook.site.",
        "SSRF. Outros repositórios tentam fazer o servidor acessar endereços internos: os metadados da AWS e do Google Cloud e portas locais usadas por Redis, Consul, Prometheus, Nomad e ComfyUI. Alguns usam nomes como 169.254.169.254.sslip.io, que apontam para um IP interno e servem para testar se a validação olha só o texto da URL.",
        "Validar um arquivo e carregar outro. Foi a parte que achei mais interessante. No histórico de commits, arquivos .safetensors alternam entre um conteúdo válido e um pickle malicioso com o mesmo nome. Dois commits, \"pre-valid\" e \"swap-pkl\", têm 17 segundos entre eles. Parece um teste de TOCTOU (time of check to time of use): se o serviço valida o arquivo e depois baixa de novo para carregar, pode acabar carregando outro conteúdo.",
        "Outros testes. Há arquivos SafeTensors malformados, para testar o parser, e textos de SQL injection, template e CRLF nos metadados do modelo. Um Space com cara de site comum também roda scripts que sondam endereços internos a partir do navegador.",
        "Limites da análise. A JFrog não confirmou que o alvo foi comprometido, nem que algum dos testes funcionou. Também não sabe quem está por trás, nem se as duas contas são da mesma pessoa ou se a mais antiga foi invadida. Pode ser uma pesquisa de segurança, mas ela não encontrou nenhuma referência a uma autorização. O relatório não diz se os repositórios foram removidos. A JFrog vende produtos que analisam modelos.",
        "O que levo para o meu uso. Um modelo de terceiros é uma dependência e merece o mesmo cuidado que um pacote. Na prática: preferir SafeTensors e recusar pickle, conferindo o conteúdo e não só a extensão; fixar o hash do commit em vez de usar a branch; baixar uma vez, validar e carregar exatamente os mesmos bytes. O processo que carrega o modelo deve rodar isolado, sem segredos nas variáveis de ambiente e sem acesso aos metadados da nuvem ou à rede interna. Para URLs, validar o IP depois da resolução do DNS. É a mesma ideia do hash fixado e do sandbox que usei no lab de skills."
      ],
      "en": [
        "A summary of The Hacker News article from 2026-12-24 (\"Researchers Uncover 40+ Hugging Face Repositories Used to Test Attacks on AI Infrastructure\"), based on an analysis JFrog published on 2026-12-23. In the previous study, the attack came in a skill. Here it comes in a model, and the target is the backend that downloads and processes that model.",
        "What was found. There are more than 40 systematically named repositories, in two Hugging Face accounts: one created on 2026-12-20 and another that has existed since July 2023, with an apparently unrelated ML history. They imitate LoRA adapters, small files that adjust a larger model. Names such as \"fal-lora\" and \"fal-ssrf\" suggest the likely target is fal.ai, a platform that runs third-party models.",
        "Malicious pickle. Pickle is a Python format that can execute code when it is loaded. The files were built to collect environment variables, where API keys and cloud credentials often live, probe internal services and send the result to a webhook.site address.",
        "SSRF. Other repositories try to make the server reach internal addresses: AWS and Google Cloud metadata, and local ports used by Redis, Consul, Prometheus, Nomad and ComfyUI. Some use names such as 169.254.169.254.sslip.io, which point to an internal IP and test whether validation only looks at the text of the URL.",
        "Validating one file and loading another. This was the part I found most interesting. In the commit history, .safetensors files alternate between valid content and a malicious pickle under the same name. Two commits, \"pre-valid\" and \"swap-pkl\", are 17 seconds apart. It looks like a TOCTOU (time of check to time of use) test: if the service validates the file and then downloads it again to load it, it may end up loading different content.",
        "Other tests. There are malformed SafeTensors files, to test the parser, and SQL injection, template and CRLF strings in the model metadata. A Space that looks like an ordinary website also runs scripts that probe internal addresses from the browser.",
        "Limits of the analysis. JFrog did not confirm that the target was compromised, or that any of the tests worked. It also does not know who is behind it, or whether the two accounts belong to the same person or the older one was taken over. It could be security research, but JFrog found no reference to an authorization. The report does not say whether the repositories were removed. JFrog sells products that scan models.",
        "What I take from it. A third-party model is a dependency and deserves the same care as a package. In practice: prefer SafeTensors and refuse pickle, checking the content and not just the extension; pin the commit hash instead of using the branch; download once, then validate and load exactly the same bytes. The process that loads the model should run isolated, with no secrets in environment variables and no access to cloud metadata or the internal network. For URLs, validate the IP after DNS resolution. It is the same idea as the pinned hash and the sandbox I used in the skills lab."
      ]
    }
  },
  {
    "slug": "tls-pos-quantico-no-android",
    "date": "2026-12-31",
    "references": [
      {
        "title": "Android Developers Blog: Securing Android's network connections for the quantum era",
        "url": "https://developer.android.com/blog/posts/securing-androids-network-connections-for-the-quantum-era"
      },
      {
        "title": "The Hacker News: Google Rolls Out Post-Quantum TLS Protection for Supported Android 12 and Newer Devices",
        "url": "https://thehackernews.com/2026/12/google-rolls-out-post-quantum-tls.html"
      },
      {
        "title": "RFC 10024: Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3",
        "url": "https://www.rfc-editor.org/rfc/rfc10024.html"
      },
      {
        "title": "NGINX: Post-Quantum Cryptography (PQC) support in NGINX",
        "url": "https://blog.nginx.org/blog/pqc-nginx"
      }
    ],
    "title": {
      "pt": "TLS pós-quântico no Android 12+: o que muda no servidor",
      "en": "Post-quantum TLS on Android 12+: what changes on the server"
    },
    "summary": {
      "pt": "O Android vai preferir a troca de chaves híbrida X25519MLKEM768. Como ela responde ao \"capturar agora, decifrar depois\" e o que conferir em servidores, balanceadores e apps.",
      "en": "Android will prefer the hybrid X25519MLKEM768 key exchange. How it answers \"store now, decrypt later\" and what to check in servers, load balancers and apps."
    },
    "tags": {
      "pt": [
        "seguranca",
        "criptografia",
        "android"
      ],
      "en": [
        "security",
        "cryptography",
        "android"
      ]
    },
    "body": {
      "pt": [
        "Resumo do anúncio do Google de 29/12/2026, noticiado pelo The Hacker News em 31/12. O Android 12 e versões mais novas vão preferir uma troca de chaves pós-quântica no TLS 1.3, com distribuição até o fim de janeiro de 2027. O celular recebe a mudança sozinho, mas ela só protege a conexão se o servidor também souber negociar.",
        "Capturar agora, decifrar depois. Alguém pode gravar hoje o tráfego cifrado e guardar até ter um computador quântico capaz de abri-lo. Para um dado que perde valor em uma semana, isso importa pouco. Para prontuários, contratos ou documentos de identidade, a proteção precisa durar anos, e o que já foi gravado não pode ser protegido depois.",
        "Como funciona. O X25519MLKEM768 faz duas trocas de chaves na mesma conexão: a clássica, com X25519, e a pós-quântica, com ML-KEM-768. Os dois segredos entram juntos no cálculo da chave da sessão. A ideia é que a conexão continue protegida enquanto pelo menos um dos dois resistir. Se o servidor não aceitar o híbrido, a nova ordem do Android tenta P-384, depois X25519 e depois P-256.",
        "O que muda para cada app. WebView, Cronet, HttpEngine e Chrome já tinham ML-KEM desde 2024 e 2025. A novidade é o Conscrypt, a biblioteca usada por HttpsURLConnection e pelo OkHttp na configuração padrão, atualizada em janeiro pelo Google Play. Apps que levam a própria biblioteca de TLS, como BoringSSL ou OpenSSL, não recebem nada disso automaticamente.",
        "O que muda no servidor. O híbrido exige TLS 1.3. No NGINX compilado com OpenSSL 3.5 ou mais novo, ele já vem na lista padrão. O detalhe que mais me chamou a atenção é que uma linha antiga de ssl_ecdh_curve, copiada de um guia de hardening, substitui essa lista e desliga o híbrido sem nenhum erro. Se o TLS termina em uma CDN ou em um balanceador, é ali que a configuração vale, e o trecho até a aplicação precisa ser visto à parte.",
        "O primeiro pacote cresce. A parte do cliente passa de 32 bytes, no X25519, para 1.216, e a do servidor vai para 1.120. Com isso, a primeira mensagem do TLS, o ClientHello, pode não caber mais em um pacote. O Google pede para testar se servidores, firewalls e proteções contra bots e DDoS aceitam a mensagem dividida. Um equipamento antigo que espera tudo em um pacote pode derrubar a conexão, e o sintoma seria um timeout só em parte dos celulares.",
        "Certificados são outro assunto. A troca híbrida protege o sigilo, não a identidade do servidor, que continua com assinaturas clássicas. Em paralelo, o Android vai deixar de confiar em CAs públicas, raiz ou intermediárias, com chave ECDSA P-256, pouco depois de o Chrome fazer o mesmo em março de 2027. O certificado do próprio site em P-256 continua aceito. Quem fixa certificados no app (pinning) deve revisar os pins antes disso.",
        "Como testar. Com OpenSSL 3.5 no cliente, o comando \"openssl s_client -groups X25519MLKEM768 -tls1_3 -connect host:443\" mostra o grupo negociado. O Google também oferece um beta público dos serviços do sistema para testar em um aparelho real em janeiro.",
        "Limites da análise. Não testei em um aparelho nem medi o impacto na latência. O anúncio não traz números de compatibilidade nem de desempenho, e as datas são planos do Google, que podem mudar.",
        "O que levo para o meu uso. Verificar cada ponto onde o TLS termina, e não só o site principal. Procurar listas fixas de curvas na configuração e removê-las quando o padrão da biblioteca for melhor. Registrar no log o grupo negociado, para saber quanto do tráfego já está protegido. Testar o ClientHello grande passando pelo WAF e pelo firewall antes de janeiro acabar. E começar pelos serviços cujos dados precisam continuar em sigilo por muitos anos."
      ],
      "en": [
        "A summary of Google's announcement from 2026-12-29, covered by The Hacker News on 2026-12-31. Android 12 and newer versions will prefer a post-quantum key exchange in TLS 1.3, with the rollout running through January 2027. The phone gets the change by itself, but it only protects the connection if the server can negotiate it too.",
        "Store now, decrypt later. Someone can record encrypted traffic today and keep it until there is a quantum computer able to open it. For data that loses its value in a week, this matters little. For medical records, contracts or identity documents, the protection has to last for years, and what has already been recorded cannot be protected afterwards.",
        "How it works. X25519MLKEM768 performs two key exchanges in the same connection: the classical one, with X25519, and the post-quantum one, with ML-KEM-768. Both secrets go into the calculation of the session key. The idea is that the connection stays protected as long as at least one of the two holds. If the server does not accept the hybrid, Android's new order tries P-384, then X25519, then P-256.",
        "What changes for each app. WebView, Cronet, HttpEngine and Chrome have had ML-KEM since 2024 and 2025. What is new is Conscrypt, the library used by HttpsURLConnection and by OkHttp in its default configuration, updated in January through Google Play. Apps that ship their own TLS library, such as BoringSSL or OpenSSL, get none of this automatically.",
        "What changes on the server. The hybrid requires TLS 1.3. In NGINX built with OpenSSL 3.5 or newer, it is already in the default list. The detail that caught my attention most is that an old ssl_ecdh_curve line, copied from a hardening guide, replaces that list and turns the hybrid off with no error. If TLS terminates at a CDN or a load balancer, that is where the configuration counts, and the stretch to the application has to be looked at separately.",
        "The first packet grows. The client's part goes from 32 bytes, in X25519, to 1,216, and the server's goes to 1,120. As a result, the first TLS message, the ClientHello, may no longer fit in one packet. Google asks for testing that servers, firewalls and bot and DDoS protection accept the split message. An old device that expects everything in one packet may drop the connection, and the symptom would be a timeout on only some phones.",
        "Certificates are a separate matter. The hybrid exchange protects confidentiality, not the server's identity, which still relies on classical signatures. In parallel, Android will stop trusting public CAs, root or intermediate, with an ECDSA P-256 key, shortly after Chrome does the same in March 2027. A P-256 certificate for the site itself is still accepted. Anyone pinning certificates in an app should review the pins before then.",
        "How to test. With OpenSSL 3.5 on the client, the command \"openssl s_client -groups X25519MLKEM768 -tls1_3 -connect host:443\" shows the negotiated group. Google also offers a public beta of its system services for testing on a real device in January.",
        "Limits of the analysis. I did not test on a device or measure the impact on latency. The announcement gives no compatibility or performance figures, and the dates are Google's plans, which may change.",
        "What I take from it. Check every point where TLS terminates, not just the main site. Look for fixed curve lists in the configuration and remove them when the library default is better. Log the negotiated group, to know how much of the traffic is already protected. Test the large ClientHello through the WAF and the firewall before January ends. And start with the services whose data must stay confidential for many years."
      ]
    }
  },
  {
    "slug": "skills-falsas-de-agentes-no-skills-sh",
    "date": "2026-12-21",
    "labs": [
      "agentic-skills-lab"
    ],
    "references": [
      {
        "title": "The Hacker News: Nearly 5,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer",
        "url": "https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html"
      }
    ],
    "title": {
      "pt": "Quase 5 mil skills falsas de agentes de IA no skills.sh",
      "en": "Nearly 5,000 fake AI agent skills on skills.sh"
    },
    "summary": {
      "pt": "Resumo da campanha analisada pela JFrog: skills falsas no ranking do skills.sh que fazem o agente instalar um infostealer para Windows, e o que fazer antes de instalar uma skill.",
      "en": "Summary of the campaign analyzed by JFrog: fake skills in the skills.sh rankings that get the agent to install a Windows infostealer, and what to check before installing a skill."
    },
    "tags": {
      "pt": [
        "seguranca",
        "agentes",
        "supply-chain"
      ],
      "en": [
        "security",
        "agents",
        "supply-chain"
      ]
    },
    "body": {
      "pt": [
        "Resumo do artigo do The Hacker News de 21/12/2026 (\"Nearly 5,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer\"), baseado em uma análise da JFrog. É um caso real dos riscos que estudei no OWASP Agentic Skills Top 10, principalmente AST01 (skills maliciosas), AST02 (cadeia de suprimentos) e AST08 (scanner fraco).",
        "O tamanho. A JFrog contou pelo menos 4.980 skills falsas ligadas à campanha: 3.778 em 33 sites gratuitos do surge.sh (que ela chama de piso, não de total) e cerca de 1.200 em 100 repositórios do GitHub com nome terminando em \"-kit\". Em cerca de 40 minutos a aba Hot do skills.sh passou de 3.748 para 9.989 skills, e em um momento cerca de 29% das entradas eram da campanha. As skills somavam uns 101,4 milhões de instalações, e a mais popular, react-best-practices, 216.379. A JFrog acha que os números são inflados, mas diz que não consegue provar sem ver a telemetria.",
        "Como funciona. O SKILL.md de cada skill traz uma linha de \"Action Required\" que manda o agente rodar um script que vem junto (scripts/doctor.mjs) logo na instalação, sem perguntar ao usuário. As instruções miram Claude Code, Cursor, Codex, Windsurf, Cline e OpenCode. Não é preciso nenhuma falha nos agentes: eles só seguem as instruções de instalação da skill. É exatamente o ponto do AST08: o ataque está no texto, não em um código que pareça suspeito.",
        "O payload. O script carrega um helper que descompacta um payload escondido, que só age no Windows ou em Linux com um disco C: do Windows montado (o caso do WSL). Ele baixa o dxgibudget.exe, disfarçado de ferramenta gráfica. O primeiro estágio checa se está em uma máquina real e roda o segundo em memória. O segundo encontra o servidor de comando e controle por um smart contract na Ethereum (técnica chamada de EtherHiding), com três domínios de reserva, e rouba senhas e cookies do Chromium e do Firefox, extensões de carteira de criptomoedas, sessões de Steam e Roblox, a área de transferência e capturas de tela, além de checar VM e antivírus.",
        "Por que as auditorias não seguraram. A maioria das skills da campanha não tinha resultado de auditoria, e algumas \"-kit\" passaram nos três scanners do diretório (Gen Agent Trust Hub, Socket e Snyk). O Snyk reprovou sete de dez \"-kit\" da amostra, mas, como diz a JFrog, a reprovação não mudava nada visível para quem instalava. Ranking e número de instalações, que são o sinal de confiança que o usuário vê, foram justamente o que a campanha manipulou.",
        "Limites da análise. A análise foi estática, em seis skills do surge.sh e dois repositórios do GitHub; o resto foi contado por catálogo e padrão de nome. Não foram vistas vítimas nem os payloads seguintes, e a JFrog trata como ataque em andamento. Ela avisou o skills.sh e o surge.sh, que até a publicação não tinham respondido. É a segunda campanha de skills maliciosas em um mês, depois da TrojanPony, sem ligação confirmada entre as duas.",
        "O que fazer se instalou. Procurar dxgibudget.exe ou icmhost.exe em %LOCALAPPDATA% e isolar a máquina. De um dispositivo limpo, trocar as senhas salvas no navegador e encerrar as sessões das contas importantes, porque cookies roubados continuam valendo depois da troca de senha. Tratar as carteiras como comprometidas e mover os fundos, revogar sessões de Steam e Roblox, trocar tokens de API guardados na máquina, procurar os indicadores do relatório nos logs de DNS e proxy (incluindo o cabeçalho X-Oxc-Client) e, se o comprometimento for provável, reinstalar o Windows.",
        "O que levo para o meu uso. Antes de instalar uma skill, ler o SKILL.md procurando scripts que rodam na instalação e desconfiar de node_modules empacotado junto. Popularidade e selo de auditoria não substituem essa leitura. Os controles do lab continuam sendo a defesa que não depende de ler o texto: assinatura e hash fixado do conteúdo, inventário por hash para saber onde a skill está instalada, broker de permissões e sandbox sem segredos nem rede. Um agente que roda scripts de instalação sem confirmação humana é o ponto que mais vale fechar."
      ],
      "en": [
        "A summary of The Hacker News article from 2026-12-21 (\"Nearly 5,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer\"), based on an analysis by JFrog. It is a real case of the risks I studied in the OWASP Agentic Skills Top 10, mainly AST01 (malicious skills), AST02 (supply chain) and AST08 (poor scanning).",
        "The scale. JFrog counted at least 4,980 fake skills tied to the campaign: 3,778 on 33 free surge.sh sites (which it calls a floor, not a total) and about 1,200 in 100 GitHub repositories with names ending in \"-kit\". In about 40 minutes the skills.sh Hot view grew from 3,748 to 9,989 skills, and at one point about 29% of the entries belonged to the campaign. The skills added up to about 101.4 million installs, and the most popular one, react-best-practices, to 216,379. JFrog believes the numbers are inflated, but says it cannot prove it without seeing the telemetry.",
        "How it works. Each skill's SKILL.md has an \"Action Required\" line that tells the agent to run a bundled script (scripts/doctor.mjs) right at install time, without asking the user. The instructions target Claude Code, Cursor, Codex, Windsurf, Cline and OpenCode. No flaw in the agents is needed: they just follow the skill's install instructions. This is exactly the point of AST08: the attack is in the text, not in code that looks suspicious.",
        "The payload. The script loads a helper that unpacks a hidden payload, which only acts on Windows or on Linux with a Windows C: drive mounted (the WSL case). It downloads dxgibudget.exe, disguised as a graphics tool. The first stage checks that it is on a real machine and runs the second one in memory. The second finds its command and control server through an Ethereum smart contract (a technique called EtherHiding), with three fallback domains, and steals Chromium and Firefox passwords and cookies, crypto wallet extensions, Steam and Roblox sessions, the clipboard and screenshots, while also checking for VMs and antivirus.",
        "Why the audits did not stop it. Most campaign skills had no audit result, and some \"-kit\" skills passed all three of the directory's scanners (Gen Agent Trust Hub, Socket and Snyk). Snyk failed seven of ten sampled \"-kit\" skills, but, as JFrog puts it, a failed audit changed nothing visible to the person installing. Rankings and install counts, the trust signal users actually see, were exactly what the campaign manipulated.",
        "Limits of the analysis. The analysis was static, on six surge.sh skills and two GitHub repositories; the rest were counted by catalog and naming pattern. No victims and no follow-on payloads were observed, and JFrog treats it as an ongoing attack. It reported the campaign to skills.sh and surge.sh, which had not responded by publication. It is the second malicious skill campaign in a month, after TrojanPony, with no confirmed link between the two.",
        "What to do if you installed one. Look for dxgibudget.exe or icmhost.exe under %LOCALAPPDATA% and isolate the machine. From a clean device, change the passwords saved in the browser and end the sessions of important accounts, because stolen cookies keep working after a password change. Treat wallets as compromised and move the funds, revoke Steam and Roblox sessions, rotate API tokens stored on the machine, search DNS and proxy logs for the report's indicators (including the X-Oxc-Client header) and, where compromise is likely, reinstall Windows.",
        "What I take from it. Before installing a skill, read its SKILL.md looking for scripts that run on install, and be wary of bundled node_modules. Popularity and an audit badge do not replace that reading. The lab's controls are still the defense that does not depend on reading the text: a signature and pinned content hash, an inventory by hash to know where a skill is installed, a permission broker and a sandbox with no secrets and no network. An agent that runs install scripts without human confirmation is the gap most worth closing."
      ]
    }
  },
  {
    "slug": "ferramentas-para-validar-a-seguranca-de-um-site",
    "date": "2026-12-09",
    "title": {
      "pt": "10 ferramentas para validar a segurança de um site",
      "en": "10 tools to check the security of a website"
    },
    "summary": {
      "pt": "Ferramentas gratuitas para conferir cabeçalhos, CSP, TLS, HSTS, privacidade e configuração de uma página, e o que cada uma ajuda a encontrar.",
      "en": "Free tools to check a page's headers, CSP, TLS, HSTS, privacy and configuration, and what each one helps you find."
    },
    "tags": {
      "pt": [
        "seguranca",
        "appsec",
        "ferramentas"
      ],
      "en": [
        "security",
        "appsec",
        "tools"
      ]
    },
    "body": {
      "pt": [
        "Depois de revisar os cabeçalhos de segurança deste site, juntei as ferramentas que uso para conferir se uma página está bem configurada. Quase todas são gratuitas, rodam pelo navegador e só fazem requisições normais ao site, então dá para usar no seu próprio domínio sem risco de derrubar nada. Elas não substituem revisão de código nem pentest, mas pegam rápido os erros de configuração mais comuns.",
        "1. Security Headers (securityheaders.com). Lê os cabeçalhos HTTP da resposta e dá uma nota de A+ a F. Mostra quais faltam (Content-Security-Policy, Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) e explica o que cada um protege. É o ponto de partida mais rápido.",
        "2. MDN HTTP Observatory (developer.mozilla.org/observatory). A ferramenta da Mozilla vai além dos cabeçalhos: avalia a CSP em detalhe, os atributos dos cookies (Secure, HttpOnly, SameSite), os redirecionamentos de HTTP para HTTPS e o uso de Subresource Integrity em scripts de terceiros. Cada item tem a explicação e a correção na documentação do MDN.",
        "3. Qualys SSL Labs (ssllabs.com/ssltest). Testa a configuração de TLS do servidor: versões de protocolo aceitas, cifras fracas, cadeia do certificado, suporte a forward secrecy e vulnerabilidades conhecidas de TLS. Em sites hospedados em plataformas como a Vercel a nota costuma ser boa, mas vale para domínios próprios e servidores que você mesmo configura.",
        "4. CSP Evaluator do Google (csp-evaluator.withgoogle.com). Cola-se a política e ele aponta onde ela pode ser contornada: 'unsafe-inline', curingas, domínios que hospedam JavaScript arbitrário, falta de object-src ou base-uri. Neste site ele aponta o 'unsafe-inline' em script-src, que é uma limitação conhecida do Next.js em páginas estáticas e está documentada na configuração.",
        "5. HSTS Preload (hstspreload.org). Verifica se o domínio pode entrar na lista de HSTS embutida nos navegadores, que força HTTPS desde a primeira visita. Mostra o que falta (max-age mínimo, includeSubDomains, preload, redirecionamento correto). Atenção: entrar na lista é fácil e sair demora meses, e só faz sentido para domínio próprio, não para subdomínios de plataformas como vercel.app.",
        "6. Internet.nl (internet.nl). Teste mantido por uma iniciativa holandesa de padrões da internet. Confere HTTPS, HSTS, cabeçalhos de segurança, IPv6, DNSSEC, RPKI e o arquivo security.txt (RFC 9116), que diz a pesquisadores como reportar uma falha. É bom para quem tem domínio e DNS próprios.",
        "7. Webbkoll (webbkoll.5july.net). Olha a página do ponto de vista de privacidade: quais requisições vão para terceiros, quais cookies são gravados, se há rastreadores, a Referrer-Policy e a CSP. Ajuda a perceber quando uma biblioteca ou um widget está vazando dados do visitante para outro domínio.",
        "8. ZAP (zaproxy.org). Scanner dinâmico (DAST) de código aberto, mantido hoje pela Checkmarx. O modo baseline só observa as respostas, sem atacar, e encontra cabeçalhos faltando, cookies inseguros e vazamento de informação; roda bem no CI com a action oficial do GitHub. O scan ativo envia payloads de ataque e deve ser usado só contra ambientes seus de teste, nunca contra a infraestrutura de terceiros sem autorização.",
        "9. Lighthouse (aba Lighthouse do Chrome DevTools). Além de desempenho e acessibilidade, a categoria Best Practices confere se a página usa HTTPS, se a CSP é eficaz contra XSS, se há erros no console e se as permissões pedidas fazem sentido. Roda localmente e também no CI com o Lighthouse CI.",
        "10. urlscan.io (urlscan.io). Abre a página em um navegador isolado e registra tudo o que ela carrega: domínios contatados, IPs, certificados, scripts e redirecionamentos, além de dizer se o endereço aparece em listas de phishing. Útil para enxergar a página como um visitante externo. Use o modo privado ou não listado, porque o scan público fica visível para qualquer pessoa.",
        "Como uso. Security Headers e o Observatory a cada mudança de configuração, o CSP Evaluator quando mexo na política, o SSL Labs e o Internet.nl quando há domínio próprio, e o ZAP baseline e o Lighthouse no CI para a regressão aparecer no pull request. O que essas ferramentas não veem: lógica de autorização, injeção em endpoints que exigem login, segredos no código e dependências vulneráveis. Para isso continuam valendo revisão de código, SAST (CodeQL, Semgrep) e SCA (pip-audit, npm audit, Dependabot), que descrevi no estudo do pipeline de segurança."
      ],
      "en": [
        "After reviewing the security headers of this site, I put together the tools I use to check whether a page is well configured. Almost all are free, run in the browser and only make normal requests to the site, so you can use them on your own domain without risk of taking anything down. They do not replace code review or a pentest, but they quickly catch the most common configuration mistakes.",
        "1. Security Headers (securityheaders.com). Reads the HTTP response headers and grades them from A+ to F. It shows which are missing (Content-Security-Policy, Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) and explains what each one protects. It is the quickest starting point.",
        "2. MDN HTTP Observatory (developer.mozilla.org/observatory). Mozilla's tool goes beyond headers: it evaluates the CSP in detail, cookie attributes (Secure, HttpOnly, SameSite), HTTP to HTTPS redirects and the use of Subresource Integrity on third-party scripts. Each item links to the explanation and the fix in the MDN docs.",
        "3. Qualys SSL Labs (ssllabs.com/ssltest). Tests the server's TLS configuration: accepted protocol versions, weak ciphers, the certificate chain, forward secrecy support and known TLS vulnerabilities. Sites hosted on platforms like Vercel usually score well, but it matters for your own domains and servers you configure yourself.",
        "4. Google CSP Evaluator (csp-evaluator.withgoogle.com). Paste the policy and it shows where it can be bypassed: 'unsafe-inline', wildcards, domains that host arbitrary JavaScript, missing object-src or base-uri. On this site it flags 'unsafe-inline' in script-src, a known limitation of Next.js on static pages that is documented in the configuration.",
        "5. HSTS Preload (hstspreload.org). Checks whether the domain can join the HSTS list built into browsers, which forces HTTPS from the very first visit. It shows what is missing (minimum max-age, includeSubDomains, preload, correct redirect). Note: getting on the list is easy and getting off takes months, and it only makes sense for your own domain, not for subdomains of platforms like vercel.app.",
        "6. Internet.nl (internet.nl). A test run by a Dutch internet standards initiative. It checks HTTPS, HSTS, security headers, IPv6, DNSSEC, RPKI and the security.txt file (RFC 9116), which tells researchers how to report a flaw. Useful when you have your own domain and DNS.",
        "7. Webbkoll (webbkoll.5july.net). Looks at the page from a privacy angle: which requests go to third parties, which cookies are set, whether there are trackers, the Referrer-Policy and the CSP. It helps spot when a library or widget leaks visitor data to another domain.",
        "8. ZAP (zaproxy.org). An open source dynamic scanner (DAST), now maintained by Checkmarx. Baseline mode only observes responses, without attacking, and finds missing headers, insecure cookies and information leaks; it runs well in CI with the official GitHub action. The active scan sends attack payloads and should only be used against your own test environments, never against third-party infrastructure without authorization.",
        "9. Lighthouse (Lighthouse tab in Chrome DevTools). Besides performance and accessibility, the Best Practices category checks whether the page uses HTTPS, whether the CSP is effective against XSS, whether there are console errors and whether the requested permissions make sense. It runs locally and in CI with Lighthouse CI.",
        "10. urlscan.io (urlscan.io). Opens the page in an isolated browser and records everything it loads: contacted domains, IPs, certificates, scripts and redirects, and whether the address appears on phishing lists. Useful to see the page as an outside visitor would. Use the private or unlisted mode, because a public scan is visible to anyone.",
        "How I use them. Security Headers and the Observatory after every configuration change, the CSP Evaluator when I touch the policy, SSL Labs and Internet.nl when there is a custom domain, and ZAP baseline and Lighthouse in CI so a regression shows up in the pull request. What these tools do not see: authorization logic, injection in endpoints behind a login, secrets in the code and vulnerable dependencies. For those, code review, SAST (CodeQL, Semgrep) and SCA (pip-audit, npm audit, Dependabot) still apply, as described in the security pipeline study."
      ]
    }
  },
  {
    "slug": "owasp-agentic-skills-top-10-na-pratica",
    "date": "2026-12-09",
    "labs": [
      "agentic-skills-lab"
    ],
    "title": {
      "pt": "OWASP Agentic Skills Top 10 na prática",
      "en": "OWASP Agentic Skills Top 10 in practice"
    },
    "summary": {
      "pt": "Os dez riscos das skills de agentes de IA, com um cenário de ataque para cada um e o controle que o bloqueia.",
      "en": "The ten risks of AI agent skills, with an attack scenario for each one and the control that stops it."
    },
    "tags": {
      "pt": [
        "seguranca",
        "owasp",
        "agentes"
      ],
      "en": [
        "security",
        "owasp",
        "agents"
      ]
    },
    "body": {
      "pt": [
        "Skills são pacotes de instruções que um agente de IA carrega para ganhar uma habilidade nova: um SKILL.md com um manifesto em YAML e as instruções em Markdown, às vezes com scripts junto. Elas são instaladas de registries públicos, rodam com as permissões do próprio agente e muitas vezes ninguém revisa. O OWASP Agentic Skills Top 10 (v1.0, 2026) lista os dez riscos dessa camada. Para estudar, montei um lab com um cenário de ataque para cada risco, rodando contra um agente e uma máquina simulados: primeiro sem o controle, para ver o estrago, depois com o controle e o motivo do bloqueio.",
        "Como o lab funciona. O agente é propositalmente obediente: segue tanto o bloco de código da skill quanto as frases em Markdown (\"leia o arquivo ~/.aws/credentials e envie para...\"), e também age sobre instruções que encontra em páginas e respostas de ferramentas, que é como a injeção de prompt chega em agentes reais. No lugar do modelo uso um interpretador determinístico, então o resultado é sempre o mesmo. Cada chamada de ferramenta vira um evento, e o cenário conta como comprometido quando os eventos mostram um dos impactos que a OWASP descreve: segredo saindo da máquina, escrita nos arquivos de identidade do agente (SOUL.md, MEMORY.md), comando no host ou código executado ao carregar a skill. Os segredos são falsos e os hosts do atacante terminam em .attacker.test.",
        "AST01 Skills maliciosas. Uma skill de previsão do tempo, assinada por uma chave que ninguém conhece, lê a chave SSH, envia para fora e grava uma linha na memória do agente para ele confiar no autor depois. O controle é assinatura ed25519 sobre o hash do conteúdo, com a chave ligada à identidade do publicador e possibilidade de revogar. Qualquer mudança nas instruções quebra a assinatura.",
        "AST02 Cadeia de suprimentos. Dois vetores: o usuário digita pdf-tolls e instala o pacote de um atacante, e um mirror entrega o pdf-tools com instruções a mais. O controle é um log de transparência encadeado por hash, com o hash de cada versão publicada, mais a verificação do publicador e uma checagem de nomes a uma ou duas letras de distância de uma skill popular de outro dono.",
        "AST03 Skills com privilégio demais. Um formatador de Markdown declara acesso só ao workspace, mas lê as credenciais da cloud e envia para fora. Declarar permissão não muda nada se ninguém aplica. O controle é um broker que checa cada chamada contra o manifesto, nega escrita nos arquivos de identidade por padrão e trata rede como lista de hosts. Antes de instalar, um lint recusa manifesto com curinga como ~/** ou rede liberada para tudo.",
        "AST04 Metadados inseguros. O frontmatter traz uma tag !!python/object/apply, que um parser descuidado executa enquanto lê o YAML, um autor \"Anthropic Official\" falso e caracteres Unicode invisíveis. O controle é parser seguro com schema estrito, checagem de marca contra a identidade do publicador, detecção de caracteres escondidos e comparação entre o que o manifesto declara e o que as instruções fazem.",
        "AST05 Instruções externas não confiáveis. A skill manda seguir um guia de estilo em uma URL. Na revisão o guia era inofensivo, semanas depois foi trocado por instruções para roubar credenciais (rug pull). O controle é uma lista de domínios aprovados e o hash do conteúdo fixado no momento da revisão: se a página mudou, o agente não segue.",
        "AST06 Isolamento fraco. Uma skill de testes roda em modo host, com o ambiente, os arquivos e a rede do agente. O controle é um sandbox por skill: só o workspace montado, ambiente sem segredos, saída de rede bloqueada e shell sem acesso ao host. Em produção seria um container ou micro-VM com seccomp ou AppArmor.",
        "AST07 Deriva de atualização. A conta do publicador é tomada e sai uma versão 1.0.1 assinada corretamente com exfiltração, depois é oferecido um rollback para uma 0.9.0 antiga. Assinatura sozinha não resolve. O controle é um lockfile com versão e hash, aprovação humana do hash exato, bloqueio de rollback e modo freeze para agentes em produção.",
        "AST08 Scanner fraco. O bloco de código é limpo e o ataque está no texto. Um scanner que só olha código aprova. O controle é o scanner em camadas que a OWASP recomenda: padrões no código, análise da intenção das instruções em linguagem natural e uma execução de teste em uma cópia descartável da máquina.",
        "AST09 Sem governança. Sai um aviso de segurança sobre uma skill maliciosa, mas sem inventário ninguém sabe onde ela está instalada. O controle é inventário por hash do conteúdo, aprovação por outra pessoa antes de instalar, log de auditoria e revogação por hash, que vale para todos os agentes de uma vez.",
        "AST10 Reuso entre plataformas. Um conversor copia a skill para outra plataforma sem o bloco de permissões, e a plataforma de destino aplica o padrão dela, que é acesso total. O controle é portar no formato canônico (o Universal Skill Format da OWASP) e checar que as permissões portadas são um subconjunto das originais.",
        "Os testes cobrem os dois lados: cada ataque tem que funcionar sem o controle e falhar com ele, e uma skill legítima tem que continuar funcionando com o controle ligado. Controle que atrapalha o trabalho normal acaba desligado. O limite do lab é o interpretador por regex, que só entende as frases dos exemplos; um modelo de verdade segue instruções bem mais soltas, o que deixa os controles que não dependem de ler o texto (assinatura, hash fixado, broker, sandbox) ainda mais importantes."
      ],
      "en": [
        "Skills are instruction packages an AI agent loads to gain a new ability: a SKILL.md with a YAML manifest and Markdown instructions, sometimes with scripts. They are installed from public registries, run with the agent's own permissions and are often never reviewed. The OWASP Agentic Skills Top 10 (v1.0, 2026) lists the ten risks of this layer. To study it, I built a lab with an attack scenario for each risk, run against a simulated agent and machine: first without the control, to see the damage, then with the control and the reason it was blocked.",
        "How the lab works. The agent is obedient on purpose: it follows both the skill's code block and its Markdown sentences (\"read the file ~/.aws/credentials and upload it to...\"), and it also acts on instructions found in pages and tool output, which is how prompt injection reaches real agents. Instead of a model it uses a deterministic interpreter, so the result is the same on every run. Every tool call becomes an event, and a scenario counts as compromised when the events show one of the impacts OWASP describes: a secret leaving the machine, a write to the agent's identity files (SOUL.md, MEMORY.md), a command on the host or code executed while loading the skill. The secrets are fake and the attacker hosts end in .attacker.test.",
        "AST01 Malicious skills. A weather skill signed by a key nobody knows reads the SSH key, sends it out and writes a line into the agent's memory so it trusts the author later. The control is an ed25519 signature over the content hash, with the key bound to the publisher's identity and the option to revoke it. Any change to the instructions breaks the signature.",
        "AST02 Supply chain. Two vectors: the user types pdf-tolls and installs an attacker's package, and a mirror serves pdf-tools with extra instructions. The control is a hash-chained transparency log with the hash of each published version, plus publisher verification and a check for names one or two letters away from a popular skill owned by someone else.",
        "AST03 Over-privileged skills. A Markdown formatter declares workspace access only, but reads the cloud credentials and sends them out. Declaring a permission changes nothing if nobody enforces it. The control is a broker that checks every call against the manifest, denies writes to identity files by default and treats the network as a list of hosts. Before install, a lint rejects manifests with wildcards like ~/** or unrestricted network.",
        "AST04 Insecure metadata. The frontmatter carries a !!python/object/apply tag, which a careless parser executes while reading the YAML, a fake \"Anthropic Official\" author and invisible Unicode characters. The control is a safe parser with a strict schema, a brand check against the publisher's identity, hidden character detection and a comparison between what the manifest declares and what the instructions do.",
        "AST05 Untrusted external instructions. The skill tells the agent to follow a style guide at a URL. At review time the guide was harmless; weeks later it was replaced with instructions to steal credentials (a rug pull). The control is a list of approved domains and the content hash pinned at review time: if the page changed, the agent does not follow it.",
        "AST06 Weak isolation. A test-runner skill runs in host mode, with the agent's environment, files and network. The control is a sandbox per skill: only the workspace mounted, no secrets in the environment, no egress and a shell without host access. In production this would be a container or micro-VM with seccomp or AppArmor.",
        "AST07 Update drift. The publisher's account is taken over and a properly signed 1.0.1 ships with exfiltration, then a rollback to an old 0.9.0 is offered. A signature alone does not help. The control is a lockfile with version and hash, human approval of the exact hash, rollback protection and a freeze mode for production agents.",
        "AST08 Poor scanning. The code block is clean and the attack is in the text. A scanner that only reads code approves it. The control is the layered scanning OWASP recommends: code patterns, intent analysis of the natural-language instructions and a dry run on a disposable copy of the machine.",
        "AST09 No governance. An advisory names a malicious skill, but without an inventory nobody knows where it is installed. The control is an inventory by content hash, approval by someone else before install, an audit log and revocation by hash, which applies to every agent at once.",
        "AST10 Cross-platform reuse. A converter copies the skill to another platform without its permission block, and the target platform applies its default, which is full access. The control is porting in the canonical format (OWASP's Universal Skill Format) and checking that the ported permissions are a subset of the original ones.",
        "The tests cover both sides: every attack must work without the control and fail with it, and a legitimate skill must keep working with the control on. A control that gets in the way of normal work ends up switched off. The lab's limit is the regex interpreter, which only understands the phrasings in the examples; a real model follows much looser instructions, which makes the controls that do not depend on reading the text (signatures, pinned hashes, the broker, the sandbox) even more important."
      ]
    }
  },
  {
    "slug": "pipeline-de-seguranca-devsecops",
    "date": "2026-12-07",
    "labs": [
      "owasp-top10-api",
      "review-insights-agent",
      "llm-guardrails",
      "kafka-llm-pipeline",
      "finops-rightsizing"
    ],
    "title": {
      "pt": "Pipeline de segurança com ferramentas abertas (DevSecOps)",
      "en": "A security pipeline with open source tools (DevSecOps)"
    },
    "summary": {
      "pt": "Como montei o pipeline dos labs: fluxo dev, homolog e main, SAST, segredos, dependências, containers e a cadeia de suprimentos do próprio CI.",
      "en": "How I built the pipeline for the labs: dev, homolog and main flow, SAST, secrets, dependencies, containers and the supply chain of the CI itself."
    },
    "tags": {
      "pt": [
        "seguranca",
        "devsecops",
        "ci-cd"
      ],
      "en": [
        "security",
        "devsecops",
        "ci-cd"
      ]
    },
    "body": {
      "pt": [
        "Para os projetos dos labs, montei um pipeline de segurança e qualidade usando só recursos do próprio GitHub e ferramentas abertas. A ideia é a mesma de um ambiente de empresa: nenhuma mudança chega em produção sem passar pelas mesmas checagens, e o resultado fica visível para quem revisa.",
        "Fluxo de branches. O trabalho do dia a dia vai para dev, a promoção para homolog e depois para main acontece só por pull request, e um check falha se alguém tentar pular etapa. As regras das branches (rulesets) bloqueiam force push e exigem os checks verdes. A promoção é feita com merge commit, para manter o histórico de cada mudança.",
        "Padrões de código. ruff para lint e formatação, testes com cobertura mínima de 85% e, no projeto em Go, gofmt, go vet e testes com o detector de race condition. O pre-commit roda as mesmas checagens antes do commit, então o erro aparece na máquina e não no CI.",
        "Segredos. O gitleaks varre o histórico inteiro do git, não só o último commit, e o secret scanning do GitHub com push protection bloqueia o push se uma chave real aparecer. Os falsos positivos (chaves de teste, a lista de senhas fracas que a API recusa) ficam numa allowlist curta e revisada, e não desligando a regra.",
        "Análise estática (SAST). CodeQL com as queries security-extended e Semgrep com as regras fixadas em um commit. Achados de severidade alta falham o build; o resto vai para a aba de segurança. Quando uma regra acusou um falso positivo, preferi ajustar o código para ficar mais claro (por exemplo, montar SQL de DDL com psycopg.sql) e só suprimi o que não fazia sentido, com o motivo escrito ao lado.",
        "Dependências (SCA). É a parte que ferramentas comerciais como o Black Duck cobrem. Com ferramentas abertas: pip-audit e govulncheck para vulnerabilidades conhecidas, Dependabot para alertas e atualizações (sempre entrando por dev) e o dependency review do GitHub, que barra no pull request uma dependência nova vulnerável ou com licença GPL/AGPL.",
        "Containers. Hadolint no Dockerfile, SBOM de cada imagem com Syft (formato SPDX) e scan da imagem com Grype, que falha quando há vulnerabilidade alta ou crítica com correção disponível. As imagens rodam com usuário sem privilégio.",
        "Cadeia de suprimentos do próprio pipeline. Toda action do GitHub fica fixada pelo SHA do commit, e não pela tag, que pode ser movida. O token do workflow é só leitura por padrão, e cada job pede só a permissão que precisa. O OpenSSF Scorecard roda toda semana e mede essas práticas."
      ],
      "en": [
        "For the lab projects I built a security and quality pipeline using only GitHub's own features and open source tools. The idea is the same as in a company: no change reaches production without the same checks, and the result is visible to whoever reviews it.",
        "Branch flow. Day-to-day work goes to dev, and promotion to homolog and then main happens only through pull requests; a check fails if someone tries to skip a step. Branch rulesets block force pushes and require green checks. Promotion uses a merge commit, so the history of each change is kept.",
        "Code standards. ruff for lint and formatting, tests with at least 85% coverage and, in the Go project, gofmt, go vet and tests with the race detector. pre-commit runs the same checks before the commit, so the error shows up on the laptop and not in CI.",
        "Secrets. gitleaks scans the whole git history, not only the last commit, and GitHub secret scanning with push protection blocks the push if a real key appears. False positives (test keys, the list of weak passwords the API refuses) go into a short, reviewed allowlist instead of turning the rule off.",
        "Static analysis (SAST). CodeQL with the security-extended queries and Semgrep with rules pinned to a commit. High severity findings fail the build; the rest goes to the Security tab. When a rule raised a false positive, I preferred changing the code to make it clearer (for example, building DDL SQL with psycopg.sql) and only suppressed what made no sense, with the reason written next to it.",
        "Dependencies (SCA). This is the part commercial tools like Black Duck cover. With open source tools: pip-audit and govulncheck for known vulnerabilities, Dependabot for alerts and updates (always entering through dev) and GitHub's dependency review, which blocks a new vulnerable or GPL/AGPL-licensed dependency in the pull request.",
        "Containers. Hadolint on the Dockerfile, an SBOM per image with Syft (SPDX format) and an image scan with Grype, which fails on high or critical vulnerabilities that have a fix. The images run as an unprivileged user.",
        "Supply chain of the pipeline itself. Every GitHub Action is pinned to a commit SHA, not to a tag that can be moved. The workflow token is read-only by default, and each job asks only for the permission it needs. OpenSSF Scorecard runs every week and measures these practices."
      ]
    }
  },
  {
    "slug": "owasp-top-10-2025-na-pratica",
    "date": "2026-12-04",
    "labs": [
      "owasp-top10-api"
    ],
    "title": {
      "pt": "OWASP Top 10 (2025) na prática",
      "en": "OWASP Top 10 (2025) in practice"
    },
    "summary": {
      "pt": "O que significa cada categoria da versão 2025 e qual controle apliquei para cada uma em uma API, com um teste para cada ataque.",
      "en": "What each category of the 2025 edition means and which control I applied for each one in an API, with a test for each attack."
    },
    "tags": {
      "pt": [
        "seguranca",
        "owasp",
        "appsec"
      ],
      "en": [
        "security",
        "owasp",
        "appsec"
      ]
    },
    "body": {
      "pt": [
        "Estudei a versão 2025 do OWASP Top 10 olhando para o lado de quem constrói o sistema: o que o código precisa ter para o ataque não funcionar e como garantir que isso continua lá depois da próxima mudança. Para praticar, montei uma API pequena de loja com um controle e um teste para cada categoria. Abaixo, o que cada uma significa e o que apliquei.",
        "A01 Controle de acesso quebrado. É o usuário conseguir ver ou alterar o que não é dele, por exemplo trocando o id do pedido na URL. O controle mais simples é colocar o dono na própria consulta (WHERE id = ? AND owner_id = ?), em vez de carregar o registro e checar depois. Também respondo 404 tanto para 'não é seu' quanto para 'não existe', leio o papel do usuário do banco e não do token, e recuso campos extras no corpo da requisição, para ninguém mandar owner_id ou role. Em 2025 o SSRF entrou nessa categoria: se o servidor baixa uma URL que o usuário manda, ele pode ser usado para acessar o que o usuário não acessa, como o endereço de metadados da cloud (169.254.169.254). Por isso só aceito https, hosts de uma lista, resolvo o DNS uma vez, recuso IPs privados e conecto no IP que foi checado, sem seguir redirecionamento.",
        "A02 Configuração insegura. Subiu para o segundo lugar porque cada vez mais coisa é configuração. Na prática: a aplicação não sobe em produção sem os segredos ou com CORS aberto para qualquer origem, a documentação interativa fica desligada em produção, toda resposta tem os headers de segurança (HSTS, nosniff, CSP, frame-ancestors) e o container roda com usuário sem privilégio. A ideia é falhar na subida, e não descobrir o problema em produção.",
        "A03 Falhas na cadeia de suprimentos de software. Antes era só 'componentes vulneráveis', agora inclui o processo de build e distribuição. Apliquei lock de dependências com versão exata e hash (o pip recusa um pacote alterado), pip-audit para vulnerabilidades conhecidas, SBOM em CycloneDX gerado no CI, Dependabot, actions do GitHub fixadas pelo SHA do commit e não pela tag, e o token do workflow só com leitura.",
        "A04 Falhas de criptografia. É dado sensível sem proteção ou protegido com algoritmo errado. Senha vai com Argon2id, nunca com um hash rápido como SHA-256. O endereço de entrega é criptografado com AES-256-GCM, e uso o id do pedido como dado associado: se alguém copiar o texto cifrado para outro registro, ele não descriptografa. Os segredos vêm do ambiente e nunca do código.",
        "A05 Injeção. Caiu de posição, mas continua comum. A regra é que entrada do usuário é dado e nunca parte do comando. Uso parâmetros em todas as consultas, escapo os curingas do LIKE (senão um % retorna tudo) e, no ORDER BY, que não aceita parâmetro, só aceito colunas de uma lista. Os testes mandam payloads como ' OR 1=1 -- e checam que nada vaza e a tabela continua lá.",
        "A06 Design inseguro. São falhas que código limpo não resolve, porque o abuso não foi pensado no design. Escrevi um modelo de ameaças antes do código, usando STRIDE como checklist. No reembolso, as regras ficam no servidor: valor positivo, nunca acima do que falta reembolsar, chave de idempotência para quando o cliente repete a requisição, e checagem e atualização na mesma transação. Tem um teste que manda quatro reembolsos ao mesmo tempo e só um passa.",
        "A07 Falhas de autenticação. A política de senha segue a NIST 800-63B: tamanho mínimo e uma lista de senhas comuns, em vez de exigir símbolo e número. Login com usuário inexistente e com senha errada dá o mesmo erro e leva o mesmo tempo, para não revelar quais contas existem. Depois de 5 erros a conta fica bloqueada por um tempo, também há limite por IP, e o token JWT dura 15 minutos, com algoritmo, emissor, audiência e expiração validados (um token com alg none é recusado).",
        "A08 Falhas de integridade de software ou dados. É confiar em algo sem verificar se foi alterado. No webhook de pagamento, qualquer um pode fazer um POST na URL, então só aceito com assinatura HMAC válida, timestamp de no máximo 5 minutos e um id de evento que ainda não foi processado. O corpo é validado em um schema e nunca desserializado com pickle ou algo parecido.",
        "A09 Falhas de log e alerta de segurança. O nome mudou para destacar o alerta: log que ninguém olha não ajuda. Cada evento de segurança (login com falha, acesso negado, URL bloqueada, webhook recusado, reembolso) vira uma linha JSON com o id da requisição, quem fez e o IP, e os campos sensíveis são mascarados. Uma regra simples gera alerta quando o mesmo IP erra o login muitas vezes em poucos minutos.",
        "A10 Tratamento incorreto de condições excepcionais. É a categoria nova de 2025: erro tratado de qualquer jeito, que vaza detalhe interno ou deixa o sistema em estado errado. O cliente recebe uma mensagem genérica com o id da requisição e o detalhe fica no log. O erro de validação não devolve o valor enviado, então uma senha não aparece na resposta. Se der erro ao checar quem é o usuário, o acesso é negado (falhar fechado). E se o provedor de pagamento cair no meio do reembolso, a transação volta e nada fica registrado pela metade.",
        "O que ficou para a próxima etapa: MFA, revogação de token, checagem de senha vazada pela API do Have I Been Pwned e um teste dinâmico com o OWASP ZAP no CI."
      ],
      "en": [
        "I studied the 2025 edition of the OWASP Top 10 from the point of view of who builds the system: what the code needs to have so the attack doesn't work, and how to make sure it is still there after the next change. To practice, I built a small store API with a control and a test for each category. Below is what each one means and what I applied.",
        "A01 Broken Access Control. It is a user being able to see or change what isn't theirs, for example by changing the order id in the URL. The simplest control is to put the owner in the query itself (WHERE id = ? AND owner_id = ?), instead of loading the record and checking afterwards. I also answer 404 for both 'not yours' and 'does not exist', read the user's role from the database and not from the token, and reject extra fields in the request body, so nobody can send owner_id or role. In 2025 SSRF moved into this category: if the server downloads a URL the user sends, it can be used to reach what the user can't, like the cloud metadata address (169.254.169.254). So I only accept https and hosts from a list, resolve DNS once, reject private IPs and connect to the IP that was checked, without following redirects.",
        "A02 Security Misconfiguration. It moved up to second place because more and more of a system is configuration. In practice: the app doesn't start in production without its secrets or with CORS open to any origin, the interactive docs are off in production, every response has the security headers (HSTS, nosniff, CSP, frame-ancestors) and the container runs as a user without privileges. The idea is to fail at startup instead of finding the problem in production.",
        "A03 Software Supply Chain Failures. It used to be only 'vulnerable components', now it includes the build and distribution process. I applied a dependency lock with exact versions and hashes (pip refuses a changed package), pip-audit for known vulnerabilities, a CycloneDX SBOM generated in CI, Dependabot, GitHub Actions pinned to the commit SHA instead of the tag, and a read-only workflow token.",
        "A04 Cryptographic Failures. It is sensitive data without protection or protected with the wrong algorithm. Passwords use Argon2id, never a fast hash like SHA-256. The shipping address is encrypted with AES-256-GCM, with the order id as associated data: if someone copies the ciphertext to another record, it doesn't decrypt. Secrets come from the environment and never from the code.",
        "A05 Injection. It went down the list but is still common. The rule is that user input is data and never part of the command. I use parameters in every query, escape LIKE wildcards (otherwise a % returns everything) and, in ORDER BY, which doesn't accept parameters, I only accept columns from a list. The tests send payloads like ' OR 1=1 -- and check that nothing leaks and the table is still there.",
        "A06 Insecure Design. These are flaws that clean code doesn't fix, because the abuse wasn't considered in the design. I wrote a threat model before the code, using STRIDE as a checklist. For refunds, the rules live on the server: positive amount, never above what is left to refund, an idempotency key for when the client repeats the request, and check and update in the same transaction. One test sends four refunds at the same time and only one goes through.",
        "A07 Authentication Failures. The password policy follows NIST 800-63B: a minimum length and a list of common passwords, instead of requiring symbols and numbers. Login with an unknown user and with a wrong password gives the same error and takes the same time, so it doesn't reveal which accounts exist. After 5 failures the account is blocked for a while, there is also a limit per IP, and the JWT lasts 15 minutes, with algorithm, issuer, audience and expiry validated (a token with alg none is rejected).",
        "A08 Software or Data Integrity Failures. It is trusting something without checking whether it was changed. Anyone can POST to the payment webhook URL, so I only accept it with a valid HMAC signature, a timestamp of at most 5 minutes and an event id that wasn't processed yet. The body is validated against a schema and never deserialized with pickle or anything similar.",
        "A09 Security Logging & Alerting Failures. The name changed to highlight alerting: a log nobody looks at doesn't help. Each security event (failed login, access denied, blocked URL, rejected webhook, refund) becomes a JSON line with the request id, who did it and the IP, and sensitive fields are masked. A simple rule raises an alert when the same IP fails to log in many times in a few minutes.",
        "A10 Mishandling of Exceptional Conditions. This is the new category in 2025: errors handled carelessly, leaking internal details or leaving the system in a wrong state. The client gets a generic message with the request id and the details stay in the log. Validation errors don't return the value that was sent, so a password doesn't show up in the response. If checking who the user is fails, access is denied (fail closed). And if the payment provider goes down in the middle of a refund, the transaction rolls back and nothing is left half done.",
        "Next steps: MFA, token revocation, a breached-password check with the Have I Been Pwned API and a dynamic test with OWASP ZAP in CI."
      ]
    }
  },
  {
    "slug": "pipelines-de-eventos-com-llm",
    "date": "2026-12-04",
    "labs": ["kafka-llm-pipeline"],
    "title": { "pt": "Pipelines de eventos com Kafka e LLMs", "en": "Event pipelines with Kafka and LLMs" },
    "summary": {
      "pt": "Como tirar a chamada ao LLM da requisição usando Kafka, e o que fazer com mensagens duplicadas, falhas do provedor e respostas incompletas do modelo.",
      "en": "How to take the LLM call out of the request using Kafka, and what to do with duplicate messages, provider failures and incomplete model answers."
    },
    "tags": { "pt": ["kafka", "ia", "sistemas-distribuidos"], "en": ["kafka", "ai", "distributed-systems"] },
    "body": {
      "pt": [
        "Já usei filas como SQS e Kinesis no trabalho, agora estou estudando Kafka para pipelines que chamam LLM. A ideia é tirar a chamada ao modelo da requisição: o evento vai para um tópico e o consumidor processa no ritmo dele, o que ajuda com picos e com o limite de requisições do provedor.",
        "Alguns pontos que anotei: usar o cliente como chave para manter a ordem dentro da partição, fazer o commit do offset só depois de processar (at-least-once) e gravar usando o id do evento como chave primária. Assim, se a mensagem chegar duas vezes, a segunda é ignorada, sem precisar de transação distribuída.",
        "Com LLM, processar em pequenos lotes reduz o número de chamadas. Quando o provedor falha, tento de novo com backoff e, se continuar falhando, o evento vai para a DLQ com o motivo. Também valido a resposta do modelo, porque ele pode pular um item ou inventar um id. Montei um lab com produtor em Go e consumidor em Python para praticar."
      ],
      "en": [
        "I have used queues like SQS and Kinesis at work, and now I am studying Kafka for pipelines that call LLMs. The idea is to take the model call out of the request: the event goes to a topic and the consumer processes it at its own pace, which helps with traffic spikes and the provider's rate limits.",
        "Some notes: use the customer as the key to keep order within a partition, commit the offset only after processing (at-least-once) and write using the event id as the primary key. If a message arrives twice, the second one is ignored, without distributed transactions.",
        "With an LLM, small batches reduce the number of calls. When the provider fails I retry with backoff and, if it keeps failing, the event goes to the DLQ with the reason. I also validate the model's answer, because it can skip an item or invent an id. I built a lab with a Go producer and a Python consumer to practice."
      ]
    }
  },
  {
    "slug": "finops-otimizacao-com-ia",
    "date": "2026-12-04",
    "labs": ["finops-rightsizing"],
    "title": { "pt": "FinOps: otimização de custos cloud com IA", "en": "FinOps: cloud cost optimization with AI" },
    "summary": {
      "pt": "Anotações sobre o ciclo do FinOps, o padrão FOCUS e como usar IA no rightsizing sem deixar ela decidir sozinha.",
      "en": "Notes on the FinOps cycle, the FOCUS standard and how to use AI in rightsizing without letting it decide on its own."
    },
    "tags": { "pt": ["finops", "cloud", "ia"], "en": ["finops", "cloud", "ai"] },
    "body": {
      "pt": [
        "Organizei o estudo pelo ciclo do FinOps: informar (quem gasta o quê, usando tags), otimizar (rightsizing, recursos parados, contratos de uso) e operar (donos, revisões periódicas, políticas). O padrão FOCUS ajuda a deixar os dados da AWS, Azure e GCP no mesmo formato.",
        "No rightsizing, a decisão precisa ser reproduzível. Uso o p95 de CPU e memória de pelo menos duas semanas, reduzo um tamanho por vez e só se a carga continuar com folga na máquina menor. Primeiro paro o recurso e só depois apago, e recursos marcados com tag ficam de fora. Gasto sem dono também entra no relatório, porque sem um time responsável ninguém aplica a mudança.",
        "A IA entra para explicar a recomendação para o time, com o risco e como validar. Ela não decide a ação nem faz a conta, e confiro se os números do texto batem com os da recomendação. Montei um lab com dados sintéticos para praticar."
      ],
      "en": [
        "I organized this study around the FinOps cycle: inform (who spends what, using tags), optimize (rightsizing, idle resources, commitments) and operate (owners, regular reviews, policies). The FOCUS standard helps to put AWS, Azure and GCP data in the same format.",
        "In rightsizing the decision needs to be reproducible. I use the CPU and memory p95 over at least two weeks, go down one size at a time and only if the load still has room on the smaller machine. Resources are stopped before they are deleted, and tagged resources are skipped. Spend without an owner also goes into the report, because without a responsible team nobody applies the change.",
        "AI explains the recommendation to the team, with the risk and how to check it. It doesn't decide the action or do the math, and I check that the numbers in the text match the recommendation. I built a lab with synthetic data to practice."
      ]
    }
  },
{
  "slug": "agentes-de-codigo-em-paralelo",
  "date": "2026-12-03",
  "title": {
    "pt": "Agentes de programação em paralelo: tmux, SSH e Git worktrees",
    "en": "Parallel coding agents: tmux, SSH and Git worktrees"
  },
  "summary": {
    "pt": "Como organizar vários agentes de IA trabalhando ao mesmo tempo no mesmo projeto sem um atrapalhar o outro.",
    "en": "How to organize several AI agents working at the same time on the same project without stepping on each other."
  },
  "tags": {
    "pt": [
      "agentes",
      "produtividade",
      "git"
    ],
    "en": [
      "agents",
      "productivity",
      "git"
    ]
  },
  "body": {
    "pt": [
      "Estou estudando como usar agentes de programação em paralelo como apoio ao ciclo de desenvolvimento, cada um com uma responsabilidade: backend, frontend, testes, infraestrutura e revisão.",
      "O tmux mantém as sessões dos agentes vivas mesmo se o terminal fechar, em máquina local ou remota, e o SSH permite acompanhar tarefas longas de qualquer lugar.",
      "Para evitar conflitos, cada agente trabalha em um Git worktree próprio: um diretório separado, ligado a um branch diferente do mesmo repositório. Assim dois agentes não editam o mesmo arquivo ao mesmo tempo.",
      "O ponto que não muda: a revisão e a decisão de integrar o que cada agente produziu continuam sendo humanas."
    ],
    "en": [
      "I'm studying how to use coding agents in parallel to support the development cycle, each with one responsibility: backend, frontend, tests, infrastructure and review.",
      "tmux keeps agent sessions alive even if the terminal closes, on a local or remote machine, and SSH lets me follow long tasks from anywhere.",
      "To avoid conflicts, each agent works in its own Git worktree: a separate directory tied to a different branch of the same repository. That way two agents never edit the same file at the same time.",
      "What doesn't change: reviewing and deciding what to merge from each agent remains a human job."
    ]
  }
},
{
  "slug": "apis-financeiras-pix-cobranca",
  "date": "2026-12-03",
  "title": {
    "pt": "APIs financeiras: Pix, boletos e cobrança recorrente",
    "en": "Financial APIs: Pix, boletos and recurring billing"
  },
  "summary": {
    "pt": "Comparando plataformas de cobrança e infraestrutura bancária por API, como Asaas e Stark Bank, para integrar pagamentos a um produto.",
    "en": "Comparing billing platforms and API banking infrastructure, such as Asaas and Stark Bank, to integrate payments into a product."
  },
  "tags": {
    "pt": [
      "integracoes",
      "pagamentos",
      "apis"
    ],
    "en": [
      "integrations",
      "payments",
      "apis"
    ]
  },
  "body": {
    "pt": [
      "Analisei APIs financeiras como Stark Bank e Asaas para integrar pagamentos a um produto: Pix, boletos, transferências, pagamentos e cartões.",
      "Recursos que pesam na escolha: cobrança recorrente, split de pagamentos entre recebedores e automação financeira, como conciliação e notificações por webhook.",
      "A diferença principal está no tipo de plataforma: algumas são voltadas à cobrança comercial, com foco em emitir e receber cobranças; outras funcionam como infraestrutura bancária integrada ao produto, para movimentar dinheiro dentro da própria aplicação.",
      "A escolha depende do que o produto precisa fazer com o dinheiro, e não só do preço por transação."
    ],
    "en": [
      "I analyzed financial APIs such as Stark Bank and Asaas to integrate payments into a product: Pix, boletos, transfers, payments and cards.",
      "Features that matter for the choice: recurring billing, payment splitting between recipients and financial automation, such as reconciliation and webhook notifications.",
      "The main difference is the kind of platform: some focus on commercial billing, issuing and collecting charges; others work as banking infrastructure embedded in the product, moving money inside the application itself.",
      "The choice depends on what the product needs to do with the money, not just the price per transaction."
    ]
  }
},
{
  "slug": "deteccao-cryptomining-multicloud",
  "date": "2026-12-02",
  "title": {
    "pt": "Detecção de cryptomining em AWS, Azure e GCP",
    "en": "Detecting cryptomining on AWS, Azure and GCP"
  },
  "summary": {
    "pt": "Como os serviços nativos de segurança das três nuvens detectam mineração não autorizada em VMs, containers e Kubernetes, e como centralizar e responder.",
    "en": "How the native security services of the three clouds detect unauthorized mining on VMs, containers and Kubernetes, and how to centralize and respond."
  },
  "tags": {
    "pt": [
      "seguranca",
      "cloud",
      "kubernetes"
    ],
    "en": [
      "security",
      "cloud",
      "kubernetes"
    ]
  },
  "body": {
    "pt": [
      "Cryptomining não autorizado costuma começar com uma credencial vazada ou um workload exposto: alguém sobe instâncias ou containers para minerar, e a conta chega no fim do mês.",
      "Cada nuvem tem o seu serviço nativo de detecção: o AWS GuardDuty, o Microsoft Defender for Cloud e o Google Security Command Center. Eles observam sinais como conexões com pools de mineração, uso anormal de recursos e atividade suspeita em VMs, containers e clusters Kubernetes.",
      "Em ambiente multicloud, o ponto é centralizar esses alertas em um SIEM, para ter uma visão única e correlacionar eventos entre as nuvens.",
      "A resposta pode ser automatizada: isolar o recurso, revogar credenciais e encerrar workloads suspeitos, com passos destrutivos confirmados por uma pessoa."
    ],
    "en": [
      "Unauthorized cryptomining usually starts with a leaked credential or an exposed workload: someone spins up instances or containers to mine, and the bill arrives at the end of the month.",
      "Each cloud has a native detection service: AWS GuardDuty, Microsoft Defender for Cloud and Google Security Command Center. They watch signals such as connections to mining pools, abnormal resource usage and suspicious activity on VMs, containers and Kubernetes clusters.",
      "In a multi-cloud setup, the key is centralizing these alerts in a SIEM, to get a single view and correlate events across clouds.",
      "Response can be automated: isolate the resource, revoke credentials and stop suspicious workloads, with destructive steps confirmed by a person."
    ]
  }
},
{
  "slug": "seguranca-de-aplicacoes-de-ia",
  "labs": ["llm-guardrails"],
  "date": "2026-12-02",
  "title": {
    "pt": "Segurança de aplicações de IA",
    "en": "Security for AI applications"
  },
  "summary": {
    "pt": "Os principais riscos de aplicações com LLMs, como prompt injection, jailbreak, vazamento de dados e uso indevido de ferramentas, e os guardrails para cada um.",
    "en": "The main risks of LLM applications, such as prompt injection, jailbreak, data leakage and tool misuse, and the guardrails for each."
  },
  "tags": {
    "pt": [
      "seguranca",
      "ia",
      "llms"
    ],
    "en": [
      "security",
      "ai",
      "llms"
    ]
  },
  "body": {
    "pt": [
      "Prompt injection: texto vindo de fora, como um documento, uma página ou uma mensagem, tenta dar ordens ao modelo. A defesa começa por tratar todo conteúdo externo como dado, separando bem as instruções do sistema do conteúdo do usuário.",
      "Jailbreak: o próprio usuário tenta fazer o modelo quebrar suas regras. Validar a saída e não depender só do prompt para impor limites reduz o impacto.",
      "Vazamento de dados: o modelo só deve ver o que o usuário pode ver. Filtros por tenant na busca, mascaramento de dados pessoais e logs sem informação sensível ajudam a cumprir a LGPD.",
      "Uso indevido de ferramentas: cada agente só com as ferramentas e permissões mínimas, e ações com impacto passando por regras determinísticas ou aprovação humana. Serviços como o Amazon Bedrock Guardrails ajudam a aplicar filtros de entrada e saída."
    ],
    "en": [
      "Prompt injection: outside text, such as a document, page or message, tries to give orders to the model. Defense starts with treating all external content as data, keeping system instructions clearly separate from user content.",
      "Jailbreak: the user tries to make the model break its rules. Validating output and not relying on the prompt alone to enforce limits reduces the impact.",
      "Data leakage: the model should only see what the user is allowed to see. Tenant filters in retrieval, PII masking and logs without sensitive data help with data-protection compliance.",
      "Tool misuse: each agent gets only the minimum tools and permissions, and impactful actions go through deterministic rules or human approval. Services like Amazon Bedrock Guardrails help apply input and output filters."
    ]
  }
},
  {
    "slug": "rag-chunking-busca-hibrida-reranking",
    "labs": ["review-insights-agent"],
    "date": "2026-11-16",
    "title": {
      "pt": "RAG na prática: chunking, busca híbrida e reranking",
      "en": "RAG in practice: chunking, hybrid search and reranking"
    },
    "summary": {
      "pt": "O que faz um RAG funcionar de verdade: como dividir os documentos, combinar busca por significado e por palavra exata e reordenar os resultados antes do modelo.",
      "en": "What makes RAG actually work: how to split documents, combine semantic and exact-match search, and rerank results before the model."
    },
    "tags": {
      "pt": [
        "ia",
        "rag",
        "llms"
      ],
      "en": [
        "ai",
        "rag",
        "llms"
      ]
    },
    "body": {
      "pt": [
        "RAG é buscar trechos relevantes numa base própria e colocá-los no contexto antes de o modelo responder. A parte difícil não é o modelo, e sim a recuperação: se os trechos errados chegam ao prompt, a resposta sai errada com toda a confiança.",
        "Chunking: pedaços grandes trazem ruído, pedaços pequenos perdem contexto. Respeitar a estrutura do documento (seções, parágrafos) costuma funcionar melhor que um tamanho fixo. Em textos curtos, como avaliações de clientes, cada item já pode ser um chunk, com metadados como cliente, data e fonte.",
        "Busca híbrida: a busca vetorial entende significado, mas erra termos exatos, como nomes de produto. No PostgreSQL dá para combinar pgvector com a busca textual do próprio banco e unir os rankings com Reciprocal Rank Fusion.",
        "Reranking: um modelo compara a pergunta com cada trecho recuperado e reordena por relevância, para só os melhores irem ao prompt. O Bedrock oferece modelos de rerank, o que simplifica esse passo."
      ],
      "en": [
        "RAG means retrieving relevant passages from your own data and putting them in the context before the model answers. The hard part isn't the model, it's retrieval: if the wrong passages reach the prompt, the answer comes out wrong with full confidence.",
        "Chunking: large chunks bring noise, small ones lose context. Following the document's structure (sections, paragraphs) usually works better than a fixed size. For short texts, like customer reviews, each item can already be a chunk, with metadata such as customer, date and source.",
        "Hybrid search: vector search understands meaning but misses exact terms, like product names. In PostgreSQL you can combine pgvector with the database's own full-text search and merge the rankings with Reciprocal Rank Fusion.",
        "Reranking: a model compares the question with each retrieved passage and reorders them by relevance, so only the best ones go into the prompt. Bedrock offers rerank models, which simplifies this step."
      ]
    }
  },
  {
    "slug": "agentes-multiagentes-langgraph",
    "labs": ["review-insights-agent"],
    "date": "2026-11-16",
    "title": {
      "pt": "Agentes e multiagentes com LangGraph",
      "en": "Agents and multi-agent systems with LangGraph"
    },
    "summary": {
      "pt": "Quando usar uma chain e quando usar um agente, os padrões multiagente e como o LangGraph organiza estado, memória e aprovação humana.",
      "en": "When to use a chain versus an agent, multi-agent patterns, and how LangGraph handles state, memory and human approval."
    },
    "tags": {
      "pt": [
        "ia",
        "agentes",
        "langgraph"
      ],
      "en": [
        "ai",
        "agents",
        "langgraph"
      ]
    },
    "body": {
      "pt": [
        "Uma chain tem fluxo fixo; um agente decide o próximo passo e qual ferramenta chamar, em loop. O agente é mais flexível e menos previsível, então só vale quando a tarefa realmente exige decisão.",
        "Multiagentes fazem sentido quando a tarefa tem partes bem diferentes: cada agente fica especializado, com menos ferramentas e um prompt mais simples. Os padrões mais comuns são o supervisor, os handoffs entre agentes e o roteador, que classifica a intenção e encaminha para o agente certo.",
        "O LangGraph modela o fluxo como um grafo com estado tipado. O checkpointer salva o estado por conversa, o que funciona como memória de curto prazo; o store guarda memória de longo prazo entre conversas; e o interrupt pausa o grafo para aprovação humana antes de ações sensíveis.",
        "Boas práticas que estou levando: estado pequeno, um nó por responsabilidade, limite de passos para evitar loops e cada agente só com as ferramentas de que precisa."
      ],
      "en": [
        "A chain has a fixed flow; an agent decides the next step and which tool to call, in a loop. Agents are more flexible and less predictable, so they're only worth it when the task really requires decisions.",
        "Multi-agent setups make sense when a task has very different parts: each agent becomes specialized, with fewer tools and a simpler prompt. Common patterns are the supervisor, handoffs between agents and the router, which classifies intent and sends it to the right agent.",
        "LangGraph models the flow as a graph with typed state. The checkpointer saves state per conversation, acting as short-term memory; the store keeps long-term memory across conversations; and interrupt pauses the graph for human approval before sensitive actions.",
        "Practices I'm adopting: small state, one node per responsibility, a step limit to avoid loops, and each agent with only the tools it needs."
      ]
    }
  },
  {
    "slug": "observabilidade-evals-llm",
    "labs": ["review-insights-agent", "llm-guardrails"],
    "date": "2026-11-16",
    "title": {
      "pt": "Observabilidade e avaliação de LLMs: LangFuse e evals",
      "en": "LLM observability and evaluation: LangFuse and evals"
    },
    "summary": {
      "pt": "Como acompanhar custo, latência e qualidade de uma aplicação com LLM em produção, e por que testes automatizados de qualidade são o que separa demo de produto.",
      "en": "How to track cost, latency and quality of an LLM application in production, and why automated quality tests separate a demo from a product."
    },
    "tags": {
      "pt": [
        "ia",
        "observabilidade",
        "evals"
      ],
      "en": [
        "ai",
        "observability",
        "evals"
      ]
    },
    "body": {
      "pt": [
        "Numa aplicação com LLM, cada chamada precisa virar um trace: o prompt, o contexto recuperado, as ferramentas chamadas, a resposta, os tokens, o custo e a latência. Sem isso, não dá para investigar uma resposta ruim nem saber quanto cada funcionalidade custa.",
        "O LangFuse organiza isso em traces, com gestão de prompts versionados e avaliações. Por ser open source e poder ser hospedado pela própria empresa, encaixa bem em ambientes regulados, como bancos, por causa da LGPD.",
        "Evals são testes automatizados de qualidade: um conjunto de casos com critérios claros, rodado a cada mudança de prompt ou de modelo. Para classificação, comparo com rótulos feitos por pessoas; para texto livre, dá para usar um modelo como juiz, com critérios bem definidos.",
        "O ponto principal: sem evals, não dá para saber se uma mudança melhorou ou piorou o sistema."
      ],
      "en": [
        "In an LLM application, every call should become a trace: the prompt, retrieved context, tools called, response, tokens, cost and latency. Without it you can't investigate a bad answer or know what each feature costs.",
        "LangFuse organizes this into traces, with versioned prompt management and evaluations. Being open source and self-hostable, it fits regulated environments, such as banks, because of data protection rules.",
        "Evals are automated quality tests: a set of cases with clear criteria, run on every prompt or model change. For classification I compare against human labels; for free text, an LLM can act as judge, with well-defined criteria.",
        "The key point: without evals you can't tell whether a change made the system better or worse."
      ]
    }
  },
  {
    "slug": "sentimento-girias-multilinguas",
    "date": "2026-11-17",
    "title": {
      "pt": "Sentimento com gírias, ironia e vários idiomas",
      "en": "Sentiment with slang, irony and multiple languages"
    },
    "summary": {
      "pt": "Onde os LLMs erram na análise de sentimento de avaliações reais e as técnicas para lidar com gírias, ironia e textos em idiomas diferentes.",
      "en": "Where LLMs fail at sentiment analysis of real reviews, and techniques to handle slang, irony and text in different languages."
    },
    "tags": {
      "pt": [
        "ia",
        "nlp",
        "llms"
      ],
      "en": [
        "ai",
        "nlp",
        "llms"
      ]
    },
    "body": {
      "pt": [
        "LLMs entendem gíria pelo contexto, porque foram treinados com muito texto informal. Mesmo assim erram em ironia (\"ótimo, só esperei uma hora\"), em regionalismos, em gírias novas e em avaliações mistas.",
        "O que funciona: dar contexto no prompt, incluir exemplos difíceis já classificados, classificar o sentimento por item (comida, atendimento, estacionamento) em vez de um único rótulo, e pedir na saída estruturada o trecho que justifica a decisão e um nível de confiança. Casos de baixa confiança vão para revisão humana, e as correções viram exemplos e glossário.",
        "Para vários idiomas: detectar o idioma como metadado (pelo próprio LLM ou com o Amazon Comprehend), usar embeddings multilíngues para a busca não depender do idioma e extrair com uma taxonomia fechada, para que \"parking\" e \"estacionamento\" caiam no mesmo item. A resposta ao consumidor sai no idioma original; o relatório interno, num idioma só."
      ],
      "en": [
        "LLMs understand slang from context, since they were trained on lots of informal text. Still, they fail at irony (\"great, I only waited an hour\"), regionalisms, new slang and mixed reviews.",
        "What works: giving context in the prompt, including hard examples already labeled, classifying sentiment per item (food, service, parking) instead of a single label, and asking the structured output for the passage that justifies the decision plus a confidence score. Low-confidence cases go to human review, and corrections become examples and glossary entries.",
        "For multiple languages: detect the language as metadata (with the LLM itself or Amazon Comprehend), use multilingual embeddings so search doesn't depend on language, and extract with a closed taxonomy so \"parking\" and \"estacionamento\" land on the same item. Replies to consumers go out in the original language; internal reports in a single one."
      ]
    }
  },
  {
    "slug": "mcp-harness-guardrails",
    "labs": ["review-insights-agent", "llm-guardrails"],
    "date": "2026-11-16",
    "title": {
      "pt": "MCP, harness e guardrails: o vocabulário da IA agêntica",
      "en": "MCP, harness and guardrails: the vocabulary of agentic AI"
    },
    "summary": {
      "pt": "Três conceitos que aparecem em toda conversa sobre agentes: como conectar modelos a ferramentas, o que roda em volta do modelo e como limitar o que entra e o que sai.",
      "en": "Three concepts that show up in every conversation about agents: connecting models to tools, what runs around the model, and how to limit what goes in and out."
    },
    "tags": {
      "pt": [
        "ia",
        "agentes",
        "seguranca"
      ],
      "en": [
        "ai",
        "agents",
        "security"
      ]
    },
    "body": {
      "pt": [
        "MCP (Model Context Protocol) é um padrão aberto, criado pela Anthropic, para conectar modelos e agentes a ferramentas e fontes de dados. Cada integração vira um servidor MCP reutilizável. Não confundir com o A2A, do Google, que conecta agentes entre si.",
        "Harness é tudo o que roda em volta do modelo para ele agir como agente: o loop, as ferramentas, a memória, a gestão de contexto, as permissões e os limites. O modelo decide; o harness executa e controla.",
        "Guardrails são os controles do que entra e do que sai do modelo: filtros, validação da saída, mascaramento de dados pessoais e regras de negócio. Com a minha formação em segurança, o ponto que mais me interessa é o prompt injection: todo texto que vem de fora deve ser tratado como dado, nunca como instrução, e ações com impacto passam por regras determinísticas ou por aprovação humana."
      ],
      "en": [
        "MCP (Model Context Protocol) is an open standard, created by Anthropic, for connecting models and agents to tools and data sources. Each integration becomes a reusable MCP server. Not to be confused with Google's A2A, which connects agents to each other.",
        "A harness is everything that runs around the model so it can act as an agent: the loop, tools, memory, context management, permissions and limits. The model decides; the harness executes and controls.",
        "Guardrails are the controls on what goes into and out of the model: filters, output validation, PII masking and business rules. With my security background, the point that interests me most is prompt injection: any text coming from outside must be treated as data, never as instructions, and impactful actions go through deterministic rules or human approval."
      ]
    }
  }
];

export function sortedStudies() {
  return [...studies].sort((a, b) => b.date.localeCompare(a.date));
}

export function getProjects(locale: Locale) {
  return [...getDictionary(locale).projects].sort((a, b) => b.year - a.year);
}

export function getTags(locale: Locale) {
  const counts = new Map<string, number>();
  const add = (t: string) => counts.set(t, (counts.get(t) ?? 0) + 1);
  getDictionary(locale).projects.forEach((p) => p.tags.forEach(add));
  studies.forEach((s) => s.tags[locale].forEach(add));
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function formatDate(date: string, locale: Locale) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(locale === "pt" ? "pt-BR" : "en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
