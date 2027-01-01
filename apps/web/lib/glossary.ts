import type { Locale } from "@/locales";

type Text = Record<Locale, string>;

export interface GlossaryEntry {
  /** Explicação curta, em linguagem simples */
  text: Text;
  /** Página para saber mais. Texto único quando ela só existe em inglês. */
  url?: Text | string;
}

/** Páginas do centro de aprendizado da Cloudflare, que existem nos dois idiomas. */
const cloudflare = (path: string): Text => ({
  pt: `https://www.cloudflare.com/pt-br/learning/${path}/`,
  en: `https://www.cloudflare.com/learning/${path}/`,
});

/**
 * Termos explicados nos estudos. No corpo do estudo, escreva [[id|texto exibido]] para mostrar a
 * explicação ao passar o mouse, tocar ou usar o teclado. O build falha se o id não existir aqui.
 */
export const glossary = {
  // Criptografia
  "chave-publica": {
    text: {
      pt: "Criptografia com um par de chaves: a pública pode ser vista por todos, e a privada fica só com o dono. O que uma faz, a outra confere ou desfaz.",
      en: "Cryptography with a pair of keys: anyone can see the public one, and only the owner holds the private one. What one does, the other checks or undoes.",
    },
    url: cloudflare("ssl/how-does-public-key-encryption-work"),
  },
  "curva-eliptica": {
    text: {
      pt: "Tipo de criptografia de chave pública baseado em um problema matemático difícil sobre pontos de uma curva. Oferece boa segurança com chaves pequenas, por isso se tornou tão comum.",
      en: "A kind of public-key cryptography based on a hard mathematical problem about points on a curve. It offers good security with small keys, which is why it became so common.",
    },
    url: "https://blog.cloudflare.com/a-relatively-easy-to-understand-primer-on-elliptic-curve-cryptography/",
  },
  "p-256": {
    text: {
      pt: "Curva elíptica de 256 bits padronizada pelo NIST, também chamada de secp256r1 ou prime256v1. É muito usada em certificados de sites e em tokens.",
      en: "A 256-bit elliptic curve standardized by NIST, also called secp256r1 or prime256v1. It is widely used in website certificates and tokens.",
    },
  },
  "p-384": {
    text: {
      pt: "Curva elíptica da mesma família da P-256, com 384 bits. É mais forte, mas também não resiste a um computador quântico.",
      en: "An elliptic curve from the same family as P-256, with 384 bits. It is stronger, but it does not resist a quantum computer either.",
    },
  },
  ed25519: {
    text: {
      pt: "Algoritmo de assinatura digital que usa a curva Curve25519. É rápido, tem chaves curtas e é muito comum em chaves de SSH.",
      en: "A digital signature algorithm that uses Curve25519. It is fast, has short keys and is very common in SSH keys.",
    },
    url: "https://datatracker.ietf.org/doc/html/rfc8032",
  },
  x25519: {
    text: {
      pt: "Troca de chaves feita com a curva Curve25519. É a parente do Ed25519: uma combina chaves, a outra assina.",
      en: "A key exchange done with Curve25519. It is a relative of Ed25519: one agrees on keys, the other signs.",
    },
    url: "https://datatracker.ietf.org/doc/html/rfc7748",
  },
  rsa: {
    text: {
      pt: "Algoritmo clássico de chave pública, baseado na dificuldade de fatorar números muito grandes. Serve para assinar e para proteger chaves.",
      en: "A classical public-key algorithm, based on how hard it is to factor very large numbers. It is used to sign and to protect keys.",
    },
  },
  "assinatura-digital": {
    text: {
      pt: "Prova matemática de quem criou um dado e de que ele não foi alterado. Assina-se com a chave privada, e qualquer um confere com a pública.",
      en: "Mathematical proof of who created a piece of data and that it was not changed. You sign with the private key, and anyone checks with the public one.",
    },
  },
  "troca-de-chaves": {
    text: {
      pt: "Processo em que dois lados combinam uma chave secreta pela rede, sem que quem observa a conversa consiga descobri-la.",
      en: "The process in which two sides agree on a secret key over the network, without anyone watching the conversation being able to work it out.",
    },
  },
  "ml-kem": {
    text: {
      pt: "Padrão do NIST para combinar chaves de um jeito que se espera que resista a computadores quânticos (FIPS 203). Era conhecido como Kyber.",
      en: "NIST standard for agreeing on keys in a way that is expected to resist quantum computers (FIPS 203). It used to be known as Kyber.",
    },
    url: "https://csrc.nist.gov/pubs/fips/203/final",
  },
  "ml-dsa": {
    text: {
      pt: "Padrão do NIST para assinaturas digitais pós-quânticas (FIPS 204). Era conhecido como Dilithium. As assinaturas são bem maiores que as atuais.",
      en: "NIST standard for post-quantum digital signatures (FIPS 204). It used to be known as Dilithium. Its signatures are much larger than today's.",
    },
    url: "https://csrc.nist.gov/pubs/fips/204/final",
  },
  "slh-dsa": {
    text: {
      pt: "Outro padrão do NIST para assinaturas pós-quânticas (FIPS 205), baseado em funções de hash. Era conhecido como SPHINCS+.",
      en: "Another NIST standard for post-quantum signatures (FIPS 205), based on hash functions. It used to be known as SPHINCS+.",
    },
    url: "https://csrc.nist.gov/pubs/fips/205/final",
  },
  "pos-quantico": {
    text: {
      pt: "Algoritmos que rodam nos computadores comuns de hoje, mas foram criados para resistir a ataques de computadores quânticos.",
      en: "Algorithms that run on today's ordinary computers but were designed to resist attacks from quantum computers.",
    },
    url: cloudflare("ssl/quantum/what-is-post-quantum-cryptography"),
  },
  "computador-quantico": {
    text: {
      pt: "Computador que usa efeitos da física quântica para resolver certos problemas muito mais rápido. Um grande o bastante quebraria RSA e curvas elípticas. Até onde se sabe, ele ainda não existe.",
      en: "A computer that uses quantum physics effects to solve certain problems much faster. A large enough one would break RSA and elliptic curves. As far as is known, it does not exist yet.",
    },
  },
  hibrido: {
    text: {
      pt: "Combinação de um algoritmo clássico com um pós-quântico na mesma operação. A proteção continua enquanto pelo menos um dos dois resistir.",
      en: "A combination of a classical algorithm and a post-quantum one in the same operation. The protection holds as long as at least one of the two does.",
    },
  },
  dsa: {
    text: {
      pt: "Algoritmo antigo de assinatura digital, de antes das curvas elípticas. O NIST já não permite novas assinaturas com ele.",
      en: "An old digital signature algorithm, from before elliptic curves. NIST no longer allows new signatures with it.",
    },
  },
  "diffie-hellman": {
    text: {
      pt: "Método clássico para dois lados combinarem uma chave secreta em público. Cada \"grupo\" é um conjunto de números usado na conta, e alguns grupos antigos são fracos.",
      en: "The classic method for two sides to agree on a secret key in public. Each \"group\" is a set of numbers used in the calculation, and some old groups are weak.",
    },
  },
  ike: {
    text: {
      pt: "Protocolo que combina as chaves de uma VPN IPsec antes de o tráfego começar a passar.",
      en: "The protocol that agrees on the keys of an IPsec VPN before traffic starts to flow.",
    },
  },
  pairing: {
    text: {
      pt: "Operação especial entre pontos de certas curvas elípticas. Permite recursos avançados, como juntar várias assinaturas em uma só.",
      en: "A special operation between points of certain elliptic curves. It enables advanced features, such as merging several signatures into one.",
    },
  },
  // TLS, certificados e acesso
  tls: {
    text: {
      pt: "Protocolo que cifra a conexão entre dois sistemas e confirma a identidade do servidor. É o \"S\" do HTTPS.",
      en: "The protocol that encrypts the connection between two systems and confirms the server's identity. It is the \"S\" in HTTPS.",
    },
    url: cloudflare("ssl/transport-layer-security-tls"),
  },
  "client-hello": {
    text: {
      pt: "Primeira mensagem de uma conexão TLS. Nela o cliente se apresenta e diz quais versões e algoritmos aceita.",
      en: "The first message of a TLS connection. In it the client introduces itself and says which versions and algorithms it accepts.",
    },
    url: cloudflare("ssl/what-happens-in-a-tls-handshake"),
  },
  certificado: {
    text: {
      pt: "Documento digital que liga um nome, como o endereço de um site, a uma chave pública. É assinado por uma autoridade em que o navegador confia.",
      en: "A digital document that ties a name, such as a site's address, to a public key. It is signed by an authority the browser trusts.",
    },
    url: cloudflare("ssl/what-is-an-ssl-certificate"),
  },
  ca: {
    text: {
      pt: "Autoridade certificadora: a entidade que assina certificados. A raiz é a que o sistema já conhece, e as intermediárias assinam em nome dela. Empresas também podem ter uma CA interna.",
      en: "Certificate authority: the entity that signs certificates. The root is the one the system already knows, and intermediates sign on its behalf. Companies can also run an internal CA.",
    },
  },
  mtls: {
    text: {
      pt: "TLS mútuo: além de o servidor provar quem é, o cliente também apresenta um certificado. É comum entre serviços internos.",
      en: "Mutual TLS: besides the server proving who it is, the client also presents a certificate. It is common between internal services.",
    },
    url: cloudflare("access-management/what-is-mutual-tls"),
  },
  pinning: {
    text: {
      pt: "Prática de gravar no app qual certificado ou chave ele deve aceitar. Aumenta o controle, mas o app para de conectar se o certificado mudar e ele não for atualizado.",
      en: "The practice of recording in the app which certificate or key it should accept. It adds control, but the app stops connecting if the certificate changes and the app is not updated.",
    },
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Pinning_Cheat_Sheet.html",
  },
  ssh: {
    text: {
      pt: "Protocolo usado para acessar e administrar servidores a distância com segurança, em geral com um par de chaves no lugar da senha.",
      en: "The protocol used to access and manage servers remotely and securely, usually with a key pair instead of a password.",
    },
    url: cloudflare("access-management/what-is-ssh"),
  },
  "authorized-keys": {
    text: {
      pt: "Arquivo do servidor que lista as chaves públicas de SSH com permissão para entrar naquela conta.",
      en: "The file on the server that lists the SSH public keys allowed to log in to that account.",
    },
  },
  jwt: {
    text: {
      pt: "Token em formato JSON, assinado, que o servidor entrega depois do login. O cliente o envia a cada requisição para mostrar quem é.",
      en: "A signed token in JSON format that the server hands out after login. The client sends it with each request to show who it is.",
    },
    url: "https://jwt.io/introduction",
  },
  jwks: {
    text: {
      pt: "Lista de chaves públicas que um emissor de tokens publica em uma URL, para que os outros sistemas confiram as assinaturas.",
      en: "A list of public keys that a token issuer publishes at a URL, so other systems can check the signatures.",
    },
    url: "https://datatracker.ietf.org/doc/html/rfc7517",
  },
  oauth: {
    text: {
      pt: "Padrão que permite a um aplicativo acessar algo em nome do usuário sem receber a senha dele. É o que está por trás de muitos botões \"Entrar com...\".",
      en: "A standard that lets an application access something on the user's behalf without receiving their password. It is behind many \"Sign in with...\" buttons.",
    },
    url: cloudflare("access-management/what-is-oauth"),
  },
  // Rede e infraestrutura
  balanceador: {
    text: {
      pt: "Componente que recebe as conexões e as distribui entre vários servidores. Muitas vezes é nele que o TLS termina.",
      en: "A component that receives connections and spreads them across several servers. It is often where TLS terminates.",
    },
    url: cloudflare("performance/what-is-load-balancing"),
  },
  cdn: {
    text: {
      pt: "Rede de servidores espalhados pelo mundo que entrega o site a partir de um ponto perto do usuário.",
      en: "A network of servers spread around the world that delivers the site from a point near the user.",
    },
    url: cloudflare("cdn/what-is-a-cdn"),
  },
  waf: {
    text: {
      pt: "Firewall de aplicação web: analisa as requisições HTTP e bloqueia as que parecem ataque.",
      en: "Web application firewall: it inspects HTTP requests and blocks the ones that look like an attack.",
    },
    url: cloudflare("ddos/glossary/web-application-firewall-waf"),
  },
  "ssl-ecdh-curve": {
    text: {
      pt: "Opção do NGINX que define quais grupos de troca de chaves o servidor aceita. Se ela não aparece, vale a lista padrão do OpenSSL.",
      en: "The NGINX option that sets which key exchange groups the server accepts. If it is absent, OpenSSL's default list applies.",
    },
    url: "https://nginx.org/en/docs/http/ngx_http_ssl_module.html#ssl_ecdh_curve",
  },
  hardening: {
    text: {
      pt: "Ajustar a configuração de um sistema para reduzir as chances de ataque, desligando o que é fraco ou desnecessário.",
      en: "Adjusting a system's configuration to reduce the chances of attack, by turning off what is weak or unnecessary.",
    },
  },
  conscrypt: {
    text: {
      pt: "Módulo do Android que cuida do TLS e de boa parte da criptografia do sistema. Pode ser atualizado sem trocar a versão do Android.",
      en: "The Android module that handles TLS and much of the system's cryptography. It can be updated without changing the Android version.",
    },
    url: "https://source.android.com/docs/core/ota/modular-system/conscrypt",
  },
  // APIs e ataques
  api: {
    text: {
      pt: "Porta de entrada que um sistema oferece para outros programas conversarem com ele, sem passar pela tela.",
      en: "The way in that a system offers for other programs to talk to it, without going through the screen.",
    },
    url: cloudflare("security/api/what-is-an-api"),
  },
  endpoint: {
    text: {
      pt: "Um endereço específico de uma API, como /api/Tickets, que executa uma função.",
      en: "A specific address of an API, such as /api/Tickets, that performs one function.",
    },
  },
  openapi: {
    text: {
      pt: "Formato padrão para descrever uma API: quais rotas existem, o que recebem e o que devolvem. Serve para gerar documentação, código e testes.",
      en: "A standard format for describing an API: which routes exist, what they receive and what they return. It is used to generate documentation, code and tests.",
    },
    url: "https://learn.openapis.org/introduction.html",
  },
  "status-http": {
    text: {
      pt: "Número que resume a resposta do servidor. 200 é sucesso, 400 é pedido malformado, 401 é falta de login e 403 é acesso proibido.",
      en: "A number that sums up the server's response. 200 is success, 400 is a malformed request, 401 is missing login and 403 is forbidden access.",
    },
    url: {
      pt: "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status",
      en: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status",
    },
  },
  "agente-de-ia": {
    text: {
      pt: "Programa em que um modelo de IA decide os próximos passos e usa ferramentas para executá-los, em vez de só responder com texto.",
      en: "A program in which an AI model decides the next steps and uses tools to carry them out, instead of only answering with text.",
    },
  },
  sla: {
    text: {
      pt: "Acordo que define o prazo e a qualidade do atendimento. Um chamado fora do SLA deixa de contar para esse prazo.",
      en: "An agreement that sets the deadline and quality of the service. A ticket outside the SLA stops counting toward that deadline.",
    },
  },
  "mass-assignment": {
    text: {
      pt: "Falha em que o servidor grava todos os campos que recebe, inclusive os que o usuário não deveria poder alterar.",
      en: "A flaw in which the server stores every field it receives, including the ones the user should not be able to change.",
    },
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html",
  },
  cve: {
    text: {
      pt: "Identificador público de uma falha de segurança conhecida, para que todos falem da mesma coisa. O formato é CVE, ano e número.",
      en: "A public identifier for a known security flaw, so everyone is talking about the same thing. The format is CVE, year and number.",
    },
  },
  rce: {
    text: {
      pt: "Execução remota de código: o invasor consegue rodar comandos no servidor pela rede. É um dos tipos mais graves de falha.",
      en: "Remote code execution: the attacker manages to run commands on the server over the network. It is one of the most serious kinds of flaw.",
    },
    url: cloudflare("security/what-is-remote-code-execution"),
  },
  "rate-limit": {
    text: {
      pt: "Limite de requisições que uma mesma origem pode fazer em um período. Ajuda contra abuso, mas não vê quem vai devagar.",
      en: "A cap on how many requests one source can make in a period. It helps against abuse but misses whoever goes slowly.",
    },
    url: cloudflare("bots/what-is-rate-limiting"),
  },
  ci: {
    text: {
      pt: "Integração contínua: testes e verificações que rodam sozinhos a cada mudança no código.",
      en: "Continuous integration: tests and checks that run by themselves on every code change.",
    },
  },

  // Linguagens e memória
  ownership: {
    text: {
      pt: "Modelo em que cada valor na memória tem um único dono. Quando o dono deixa de existir, a memória é liberada, e o compilador impede o uso depois disso.",
      en: "A model in which every value in memory has a single owner. When the owner goes away, the memory is freed, and the compiler prevents any use after that.",
    },
  },
  "garbage-collector": {
    text: {
      pt: "Parte do programa que procura, enquanto ele roda, a memória que ninguém usa mais e a libera. Facilita a vida de quem programa, mas consome CPU e memória.",
      en: "The part of a program that looks, while it runs, for memory nobody uses anymore and frees it. It makes programming easier but costs CPU and memory.",
    },
  },
  "use-after-free": {
    text: {
      pt: "Falha em que o programa usa um trecho de memória depois de liberá-lo. Ele pode ler dados de outra parte do programa, e atacantes exploram isso para tomar o controle.",
      en: "A flaw where the program uses a piece of memory after freeing it. It may read data from another part of the program, and attackers exploit this to take control.",
    },
  },
  "data-race": {
    text: {
      pt: "Duas tarefas mexem no mesmo dado ao mesmo tempo, e pelo menos uma delas escreve. O resultado muda de uma execução para outra e é difícil de reproduzir.",
      en: "Two tasks touch the same data at the same time, and at least one of them writes. The result changes from run to run and is hard to reproduce.",
    },
  },
  "integer-overflow": {
    text: {
      pt: "Acontece quando uma conta passa do maior número que cabe no tipo usado. Sem checagem, o valor dá a volta e recomeça do menor, o que já causou falhas graves.",
      en: "Happens when a calculation goes past the largest number the type can hold. Without a check, the value wraps around to the smallest, which has caused serious flaws.",
    },
  },
  "supply-chain": {
    text: {
      pt: "Ataque que chega por algo em que você confia, como uma biblioteca ou ferramenta usada no projeto, em vez de atacar o seu sistema diretamente.",
      en: "An attack that arrives through something you trust, such as a library or tool used in the project, instead of targeting your system directly.",
    },
  },
  ffi: {
    text: {
      pt: "Foreign function interface: o mecanismo que permite a uma linguagem chamar código escrito em outra, geralmente C. As garantias da linguagem não valem do outro lado.",
      en: "Foreign function interface: the mechanism that lets one language call code written in another, usually C. The language's guarantees do not hold on the other side.",
    },
  },
  hashdos: {
    text: {
      pt: "Ataque de negação de serviço em que alguém envia muitas chaves escolhidas para cair na mesma posição de uma tabela. Cada busca fica lenta, e poucos dados ocupam toda a CPU.",
      en: "A denial-of-service attack in which someone sends many keys chosen to land in the same position of a table. Every lookup gets slow, and little data takes up all the CPU.",
    },
  },
} satisfies Record<string, GlossaryEntry>;

export type GlossaryId = keyof typeof glossary;

export function getGlossaryEntry(id: string): GlossaryEntry {
  if (!Object.hasOwn(glossary, id)) throw new Error(`Termo "${id}" não existe em lib/glossary.ts`);
  return glossary[id as GlossaryId];
}
