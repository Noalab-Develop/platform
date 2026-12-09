/**
 * Descrição e mitigação montadas só com os dados da própria CVE: CWE, vetor CVSS, produtos e
 * versões afetadas (CPE), referências marcadas como correção ou aviso do fornecedor e, quando a
 * CVE está no catálogo KEV, a ação exigida pela CISA. Nada é inventado: se o NVD não informa a
 * versão corrigida, o texto diz isso.
 */

import type { Locale } from "@/locales";
import type { Advisory } from "./nvd";

type Text = Record<Locale, string>;

interface Weakness {
  name: Text;
  fix: Text;
}

/** CWEs mais comuns nas listas Top 25 do MITRE, com a mitigação recomendada para a classe. */
export const CWE: Record<string, Weakness> = {
  "CWE-79": {
    name: { pt: "Cross-site scripting (XSS)", en: "Cross-site scripting (XSS)" },
    fix: {
      pt: "Escape a saída conforme o contexto (HTML, atributo, JavaScript), use templates que escapam por padrão e uma Content-Security-Policy restritiva.",
      en: "Encode output for its context (HTML, attribute, JavaScript), use templates that escape by default and a restrictive Content-Security-Policy.",
    },
  },
  "CWE-89": {
    name: { pt: "Injeção de SQL", en: "SQL injection" },
    fix: {
      pt: "Use consultas parametrizadas em todo acesso ao banco e uma conta de banco com o mínimo de privilégio.",
      en: "Use parameterized queries for every database call and a database account with least privilege.",
    },
  },
  "CWE-78": {
    name: { pt: "Injeção de comando no sistema operacional", en: "OS command injection" },
    fix: {
      pt: "Não monte comandos de shell com entrada externa; chame o programa com lista de argumentos e valide a entrada contra uma lista do que é permitido.",
      en: "Do not build shell commands from external input; call the program with an argument list and validate input against an allowlist.",
    },
  },
  "CWE-77": {
    name: { pt: "Injeção de comando", en: "Command injection" },
    fix: {
      pt: "Separe dado de comando: argumentos em lista, sem interpretar a entrada, e validação por lista do que é permitido.",
      en: "Keep data apart from commands: argument lists, no interpretation of input, and allowlist validation.",
    },
  },
  "CWE-94": {
    name: { pt: "Injeção de código", en: "Code injection" },
    fix: {
      pt: "Nunca avalie entrada externa como código (eval, templates dinâmicos); restrinja o que pode ser executado e rode o processo com o mínimo de privilégio.",
      en: "Never evaluate external input as code (eval, dynamic templates); restrict what can run and run the process with least privilege.",
    },
  },
  "CWE-22": {
    name: { pt: "Path traversal", en: "Path traversal" },
    fix: {
      pt: "Normalize o caminho e confirme que ele fica dentro do diretório permitido; prefira identificadores a nomes de arquivo vindos do usuário.",
      en: "Canonicalize the path and check it stays inside the allowed directory; prefer identifiers over user-supplied file names.",
    },
  },
  "CWE-434": {
    name: { pt: "Upload de arquivo perigoso", en: "Unrestricted file upload" },
    fix: {
      pt: "Valide tipo e conteúdo do arquivo, gere o nome no servidor e guarde fora da raiz web, sem permissão de execução.",
      en: "Validate file type and content, generate the name server-side and store it outside the web root, without execute permission.",
    },
  },
  "CWE-502": {
    name: { pt: "Desserialização de dados não confiáveis", en: "Deserialization of untrusted data" },
    fix: {
      pt: "Não desserialize dados externos com formatos que instanciam objetos; use JSON com schema ou uma lista de classes permitidas, e assine o que precisa voltar intacto.",
      en: "Do not deserialize external data with object-instantiating formats; use JSON with a schema or a class allowlist, and sign what must come back intact.",
    },
  },
  "CWE-918": {
    name: { pt: "Server-side request forgery (SSRF)", en: "Server-side request forgery (SSRF)" },
    fix: {
      pt: "Permita só hosts de uma lista, bloqueie IPs internos e o endereço de metadados da cloud, e não siga redirecionamentos.",
      en: "Allow only listed hosts, block internal IPs and the cloud metadata address, and do not follow redirects.",
    },
  },
  "CWE-352": {
    name: { pt: "Cross-site request forgery (CSRF)", en: "Cross-site request forgery (CSRF)" },
    fix: {
      pt: "Exija token anti-CSRF nas operações que mudam estado e use cookies SameSite.",
      en: "Require an anti-CSRF token on state-changing operations and use SameSite cookies.",
    },
  },
  "CWE-287": {
    name: { pt: "Autenticação inadequada", en: "Improper authentication" },
    fix: {
      pt: "Centralize a autenticação, exija MFA nos acessos administrativos e não exponha a interface de gestão à internet.",
      en: "Centralize authentication, require MFA for administrative access and keep management interfaces off the internet.",
    },
  },
  "CWE-306": {
    name: { pt: "Função crítica sem autenticação", en: "Missing authentication for critical function" },
    fix: {
      pt: "Exija autenticação em toda função sensível no servidor e restrinja a interface por rede até corrigir.",
      en: "Require server-side authentication on every sensitive function and restrict the interface by network until fixed.",
    },
  },
  "CWE-862": {
    name: { pt: "Falta de autorização", en: "Missing authorization" },
    fix: {
      pt: "Cheque no servidor, em cada requisição, se o usuário pode acessar aquele recurso, negando por padrão.",
      en: "Check on the server, on every request, that the user may access that resource, denying by default.",
    },
  },
  "CWE-863": {
    name: { pt: "Autorização incorreta", en: "Incorrect authorization" },
    fix: {
      pt: "Revise as regras de acesso no servidor e teste o acesso com papéis e donos diferentes.",
      en: "Review server-side access rules and test access with different roles and owners.",
    },
  },
  "CWE-269": {
    name: { pt: "Gestão de privilégios inadequada", en: "Improper privilege management" },
    fix: {
      pt: "Rode o serviço com o mínimo de privilégio e separe as operações administrativas.",
      en: "Run the service with least privilege and separate administrative operations.",
    },
  },
  "CWE-798": {
    name: { pt: "Credenciais fixas no código", en: "Hard-coded credentials" },
    fix: {
      pt: "Troque as credenciais afetadas e passe a ler segredos de um cofre ou do ambiente.",
      en: "Rotate the affected credentials and read secrets from a vault or the environment.",
    },
  },
  "CWE-200": {
    name: { pt: "Exposição de informação sensível", en: "Exposure of sensitive information" },
    fix: {
      pt: "Retorne só o necessário, com mensagens de erro genéricas, e restrinja quem acessa os endpoints afetados.",
      en: "Return only what is needed, with generic error messages, and restrict who reaches the affected endpoints.",
    },
  },
  "CWE-611": {
    name: { pt: "XML External Entity (XXE)", en: "XML external entity (XXE)" },
    fix: {
      pt: "Desative DTD e entidades externas no parser XML.",
      en: "Disable DTDs and external entities in the XML parser.",
    },
  },
  "CWE-400": {
    name: { pt: "Consumo descontrolado de recursos (DoS)", en: "Uncontrolled resource consumption (DoS)" },
    fix: {
      pt: "Aplique limites de tamanho, tempo e taxa de requisições.",
      en: "Apply size, time and rate limits.",
    },
  },
  "CWE-787": {
    name: { pt: "Escrita fora dos limites da memória", en: "Out-of-bounds write" },
    fix: {
      pt: "Aplique a correção do fornecedor; mantenha ASLR, DEP e as proteções do compilador ativas.",
      en: "Apply the vendor fix; keep ASLR, DEP and compiler hardening enabled.",
    },
  },
  "CWE-125": {
    name: { pt: "Leitura fora dos limites da memória", en: "Out-of-bounds read" },
    fix: {
      pt: "Aplique a correção do fornecedor; a falha pode vazar memória do processo.",
      en: "Apply the vendor fix; the flaw can leak process memory.",
    },
  },
  "CWE-416": {
    name: { pt: "Uso de memória após liberação", en: "Use after free" },
    fix: {
      pt: "Aplique a correção do fornecedor; mantenha as proteções de memória do sistema ativas.",
      en: "Apply the vendor fix; keep the system's memory protections enabled.",
    },
  },
  "CWE-119": {
    name: { pt: "Estouro de buffer", en: "Buffer overflow" },
    fix: {
      pt: "Aplique a correção do fornecedor; mantenha ASLR, DEP e as proteções do compilador ativas.",
      en: "Apply the vendor fix; keep ASLR, DEP and compiler hardening enabled.",
    },
  },
  "CWE-120": {
    name: { pt: "Estouro de buffer", en: "Buffer overflow" },
    fix: {
      pt: "Aplique a correção do fornecedor; mantenha ASLR, DEP e as proteções do compilador ativas.",
      en: "Apply the vendor fix; keep ASLR, DEP and compiler hardening enabled.",
    },
  },
  "CWE-190": {
    name: { pt: "Estouro de inteiro", en: "Integer overflow" },
    fix: {
      pt: "Aplique a correção do fornecedor e valide limites numéricos na entrada.",
      en: "Apply the vendor fix and validate numeric bounds on input.",
    },
  },
  "CWE-476": {
    name: { pt: "Desreferência de ponteiro nulo", en: "NULL pointer dereference" },
    fix: {
      pt: "Aplique a correção do fornecedor; o impacto mais comum é a queda do serviço.",
      en: "Apply the vendor fix; the most common impact is a crash of the service.",
    },
  },
  "CWE-20": {
    name: { pt: "Validação de entrada inadequada", en: "Improper input validation" },
    fix: {
      pt: "Valide toda entrada no servidor contra um formato esperado e recuse o resto.",
      en: "Validate all input on the server against an expected format and reject the rest.",
    },
  },
  "CWE-1321": {
    name: { pt: "Prototype pollution", en: "Prototype pollution" },
    fix: {
      pt: "Não faça merge recursivo de objetos vindos do usuário; bloqueie as chaves __proto__, constructor e prototype.",
      en: "Do not recursively merge user objects; block the __proto__, constructor and prototype keys.",
    },
  },
};

export interface Explanation {
  title: string;
  /** Título sem o identificador da CVE, para listas curtas. */
  headline: string;
  summary: string;
  mitigation: { text: string; links?: string[] }[];
}

const SEVERITY: Record<string, Text> = {
  CRITICAL: { pt: "crítica", en: "critical" },
  HIGH: { pt: "alta", en: "high" },
  MEDIUM: { pt: "média", en: "medium" },
  LOW: { pt: "baixa", en: "low" },
};

function vectorParts(vector?: string): Record<string, string> {
  return Object.fromEntries((vector ?? "").split("/").map((p) => p.split(":") as [string, string]));
}

const list = (xs: string[], l: Locale) =>
  xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ${l === "pt" ? "e" : "and"} ${xs.at(-1)}`;

const productName = (p: Advisory["affected"][number]) =>
  p.product.toLowerCase().startsWith(p.vendor.toLowerCase()) ? p.product : `${p.vendor} ${p.product}`;

export function productLabel(a: Advisory): string {
  return a.affected.slice(0, 2).map(productName).join(", ");
}

const firstSentence = (s: string) => {
  const sentence = s.split(/(?<=\.)\s/)[0] ?? s;
  return sentence.length > 110 ? `${sentence.slice(0, 107).trimEnd()}...` : sentence;
};

export function explain(a: Advisory, l: Locale): Explanation {
  const known = a.cwes.map((c) => CWE[c]).filter(Boolean);
  const weakness = known[0]?.name[l] ?? a.cwes[0] ?? (l === "pt" ? "Vulnerabilidade" : "Vulnerability");
  const product = productLabel(a);
  const v = vectorParts(a.vector);

  // Resumo
  const parts: string[] = [];
  const where = a.affected.length ? ` ${l === "pt" ? "em" : "in"} ${product}` : "";
  parts.push(`${weakness}${where}.`);
  const how: string[] = [];
  if (v.AV === "N") how.push(l === "pt" ? "explorável pela rede" : "exploitable over the network");
  if (v.AV === "A") how.push(l === "pt" ? "explorável a partir da rede local" : "exploitable from the adjacent network");
  if (v.AV === "L" || v.AV === "P") how.push(l === "pt" ? "exige acesso local ao sistema" : "requires local access");
  if (v.PR === "N") how.push(l === "pt" ? "sem autenticação" : "without authentication");
  if (v.PR === "L" || v.PR === "H") how.push(l === "pt" ? "por um usuário autenticado" : "by an authenticated user");
  if (v.UI === "R" || v.UI === "P" || v.UI === "A") how.push(l === "pt" ? "com interação da vítima" : "with user interaction");
  if (how.length) parts.push(`${how.join(", ").replace(/^./, (c) => c.toUpperCase())}.`);
  if (a.score !== undefined) {
    const sev = SEVERITY[a.severity ?? ""]?.[l] ?? a.severity?.toLowerCase() ?? "";
    parts.push(`CVSS ${a.score} (${sev}).`);
  }
  if (a.kev?.added) {
    parts.push(
      l === "pt"
        ? `Explorada ativamente: entrou no catálogo KEV da CISA em ${a.kev.added}.`
        : `Actively exploited: added to the CISA KEV catalog on ${a.kev.added}.`,
    );
  } else if (a.refs.exploit.length) {
    parts.push(l === "pt" ? "Há código de exploração público referenciado." : "Public exploit code is referenced.");
  }

  // Mitigação
  const steps: Explanation["mitigation"] = [];
  if (a.kev?.action) {
    steps.push({
      text:
        l === "pt"
          ? `Ação exigida pela CISA${a.kev.due ? ` até ${a.kev.due}` : ""} (texto original): "${a.kev.action}"`
          : `CISA required action${a.kev.due ? ` by ${a.kev.due}` : ""}: "${a.kev.action}"`,
    });
  }
  for (const p of a.affected) {
    const name = productName(p);
    if (p.fixedIn.length === 1) {
      steps.push({
        text: l === "pt" ? `Atualize ${name} para a versão ${p.fixedIn[0]} ou posterior.` : `Update ${name} to ${p.fixedIn[0]} or later.`,
      });
    } else if (p.fixedIn.length > 1) {
      steps.push({
        text:
          l === "pt"
            ? `Atualize ${name} para a versão corrigida da linha que você usa (${p.fixedIn.join(", ")}) ou posterior.`
            : `Update ${name} to the fixed version of the release line you use (${p.fixedIn.join(", ")}) or later.`,
      });
    } else if (p.upTo.length) {
      steps.push({
        text:
          l === "pt"
            ? `${name}: versões até ${list(p.upTo, l)} estão afetadas e o NVD não informa a versão corrigida; confira no aviso do fornecedor.`
            : `${name}: versions up to ${list(p.upTo, l)} are affected and the NVD lists no fixed version; check the vendor advisory.`,
      });
    }
  }
  if (a.refs.patch.length) steps.push({ text: l === "pt" ? "Correção publicada:" : "Published fix:", links: a.refs.patch });
  if (a.refs.advisory.length) steps.push({ text: l === "pt" ? "Aviso do fornecedor:" : "Vendor advisory:", links: a.refs.advisory });
  if (a.refs.mitigation.length) {
    steps.push({ text: l === "pt" ? "Mitigação indicada nas referências:" : "Mitigation in the references:", links: a.refs.mitigation });
  }
  if (v.AV === "N" && v.PR === "N") {
    steps.push({
      text:
        l === "pt"
          ? "Até aplicar a correção, tire o serviço afetado da internet ou restrinja o acesso (firewall, VPN, WAF) e monitore tentativas de exploração nos logs."
          : "Until the fix is applied, take the affected service off the internet or restrict access (firewall, VPN, WAF) and watch the logs for exploitation attempts.",
    });
  } else if (v.UI === "R" || v.UI === "P" || v.UI === "A") {
    steps.push({
      text:
        l === "pt"
          ? "Como depende de interação, oriente os usuários sobre links e arquivos suspeitos até a correção ser aplicada."
          : "Since it needs user interaction, warn users about suspicious links and files until the fix is applied.",
    });
  }
  for (const w of known) steps.push({ text: `${w.name[l]}: ${w.fix[l]}` });
  const hasGuidance =
    a.refs.patch.length || a.refs.advisory.length || a.refs.mitigation.length || a.kev?.action || a.affected.some((p) => p.fixedIn.length);
  if (!hasGuidance) {
    steps.push({
      text:
        l === "pt"
          ? "O NVD ainda não lista correção para esta CVE. Acompanhe a página da CVE, que é atualizada quando o fornecedor publica o patch."
          : "The NVD does not list a fix for this CVE yet. Follow the CVE page, which is updated when the vendor publishes a patch.",
    });
  }

  if (!known.length && !a.cwes.length && !a.affected.length && a.score === undefined) {
    parts.unshift(
      l === "pt"
        ? `O NVD ainda não analisou esta CVE (status: ${a.status}); veja a descrição original abaixo.`
        : `The NVD has not analyzed this CVE yet (status: ${a.status}); see the original description below.`,
    );
    parts.splice(1, 1);
  }
  const headline =
    a.kev?.name ?? (known.length || a.cwes.length || a.affected.length ? `${weakness}${where}` : firstSentence(a.description));
  // Quando o título já é "falha em produto", o resumo não repete essa frase.
  if (headline === `${weakness}${where}` && parts[0] === `${weakness}${where}.`) parts.shift();
  return { title: `${a.id}: ${headline}`, headline, summary: parts.join(" "), mitigation: steps };
}
